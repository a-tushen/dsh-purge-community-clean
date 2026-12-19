import { accessSync, constants, statSync } from "node:fs";
import { createRequire } from "node:module";
import { delimiter, isAbsolute, join } from "node:path";

// Generic local prerequisites only. Neither the browser nor a saved platform
// override supplies executable paths, package names, flags or environment.
const dependencies = [
  { id: "git", label: "Git", brew: "git", apt: "git", winget: "Git.Git" },
  { id: "python3", label: "Python 3", brew: "python", apt: "python3", winget: "Python.Python.3.13" },
  { id: "curl", label: "curl", brew: "curl", apt: "curl", winget: "cURL.cURL" },
  { id: "tar", label: "tar", brew: "gnu-tar", apt: "tar" },
  { id: "unzip", label: "unzip", brew: "unzip", apt: "unzip" },
];

const win = process.platform === "win32";
const mac = process.platform === "darwin";
const local = process.env.LOCALAPPDATA;
const aliases = win && local && isAbsolute(local) ? join(local, "Microsoft", "WindowsApps") : "";
const brewPrefixes = mac ? ["/opt/homebrew", "/usr/local"] : ["/home/linuxbrew/.linuxbrew"];

function locate(paths) {
  let error;
  for (const file of paths) {
    try {
      const stat = statSync(file);
      if (!stat.isFile()) { error = "不是普通文件"; continue; }
      accessSync(file, constants.X_OK);
      return { present: true };
    } catch (e) {
      if (e.code !== "ENOENT" && e.code !== "ENOTDIR") error = e.code || "不可读";
    }
  }
  return { present: false, error };
}

function manager() {
  if (win) {
    const file = aliases && join(aliases, "winget.exe");
    if (file && locate([file]).present) return { id: "winget", label: "WinGet", file };
  }
  if (mac || process.platform === "linux") {
    for (const prefix of brewPrefixes) {
      const file = join(prefix, "bin/brew");
      if (locate([file]).present) return { id: "brew", label: "Homebrew", file };
    }
    if (!mac && locate(["/usr/bin/apt-get"]).present) {
      return { id: "apt", label: "APT", file: "/usr/bin/apt-get",
        blocked: process.getuid?.() !== 0 ? "当前用户无系统安装权限，请由管理员安装。插件不请求提权。" : "" };
    }
  }
  return { blocked: "未找到受支持的包管理器。请用系统提供的软件管理器安装缺失项。" };
}

function executable(dep, binDirs) {
  const dirs = (process.env.PATH || "").split(delimiter).filter(isAbsolute);
  dirs.push(...binDirs.filter(isAbsolute));
  if (win) {
    if (process.env.SystemRoot) dirs.push(join(process.env.SystemRoot, "System32"));
    if (aliases) {
      dirs.push(join(local, "Programs", "Git", "cmd"), join(local, "Microsoft", "WinGet", "Links"));
      if (dep.id === "python3") {
        const base = join(local, "Programs", "Python");
        try {
          for (const name of readdirSync(base)) if (/^Python3\d+$/i.test(name)) dirs.push(join(base, name));
        } catch (e) {
          if (e.code !== "ENOENT") return { present: false, error: e.code || "不可读" };
        }
      }
    }
    if (process.env.ProgramFiles) dirs.push(join(process.env.ProgramFiles, "Git", "cmd"));
  } else {
    dirs.push("/usr/bin", "/bin", "/usr/local/bin");
    for (const prefix of brewPrefixes) dirs.push(join(prefix, "bin"), join(prefix, "opt", dep.brew, "bin"));
  }
  const names = win && dep.id === "python3" ? ["python3.exe", "python.exe"] : [dep.id + (win ? ".exe" : "")];
  const files = [];
  for (const dir of new Set(dirs)) {
    // Windows Store aliases alone do not establish that Python is installed.
    if (win && dep.id === "python3" && /[\\/]WindowsApps[\\/]*$/i.test(dir)) continue;
    for (const name of names) files.push(join(dir, name));
  }
  return locate(files);
}

function runtimeChecks() {
  const rows = [];
  const report = (label, detail, issue = false) => rows.push({label, detail, issue});
  report("Node.js", process.version, Number(process.versions.node.split(".")[0]) < 18);
  try {
    createRequire(import.meta.url).resolve("yaml");
    report("YAML", "已找到模块");
  } catch (e) { report("YAML", "插件依赖不可用 · " + e.code, true); }
  return rows;
}

function inspect(manager, binDirs) {
  return dependencies.filter(dep => !win || dep.id !== "unzip").map(dep => {
    const {present, error} = executable(dep, binDirs);
    const installable = !present && !error && !manager.blocked && Boolean(dep[manager.id]);
    const detail = present ? "已找到" : error ? "无法核实 · " + error :
      win && !dep.winget ? "系统组件缺失，请检查 Windows" : "未找到";
    return { id: dep.id, label: dep.label, present, installable, detail };
  });
}

function failure(result) {
  if (result.timedOut) return "安装超时，结果未确认";
  if (result.oversize) return "安装输出过长，结果未确认";
  const text = result.stderr + "\n" + result.stdout;
  if (/permission denied|access is denied|not writable|requires elevation/i.test(text)) return "权限不足";
  if (/lock|another installation/i.test(text)) return "包管理器正忙";
  if (/timed out|network|resolve host|connection failed/i.test(text)) return "网络或下载失败";
  if (/agreement|license/i.test(text)) return "需在系统包管理器中确认许可";
  if (/signature|checksum|hash mismatch/i.test(text)) return "完整性校验失败";
  return "包管理器退出码 " + result.code;
}

async function install(tool, dep, run, binDirs) {
  const pkg = dep[tool.id];
  const options = { timeoutMs: 300000, cwd: win ? process.env.SystemRoot : "/" };
  let args;
  if (tool.id === "brew") {
    options.env = { ...process.env, HOMEBREW_NO_AUTO_UPDATE: "1", HOMEBREW_NO_INSTALL_CLEANUP: "1",
      HOMEBREW_NO_INSTALL_UPGRADE: "1", HOMEBREW_NO_INSTALLED_DEPENDENTS_CHECK: "1" };
    args = ["install", "--formula", pkg];
  } else if (tool.id === "winget") {
    args = ["install", "--id", pkg, "--exact", "--source", "winget", "--scope", "user",
      "--no-upgrade", "--disable-interactivity"];
  } else {
    options.env = { ...process.env, LC_ALL: "C", DEBIAN_FRONTEND: "noninteractive" };
    args = ["--no-upgrade", "--no-remove", "--no-install-recommends", "-y", "install", pkg];
    const plan = await run(tool.file, ["--simulate", ...args], options);
    if (plan.code !== 0) return failure(plan);
    if (!/^0 upgraded, \d+ newly installed, 0 to remove,/m.test(plan.stdout) ||
        /^(Remv |Inst \S+ \[)|not fully installed or removed/m.test(plan.stdout)) return "会更改现有软件，已停止";
  }
  const result = await run(tool.file, args, options);
  if (result.code !== 0) return failure(result);
  if (!executable(dep, binDirs).present) return "安装后仍未找到，请核对宿主搜索路径";
  return "";
}

const jobKey = Symbol.for("dsh-purge.ordinary-dependencies");

export function environmentRequest(_root, request, run) {
  const tool = manager();
  const binDirs = [];
  const items = inspect(tool, binDirs);
  if (request.op === "ordinaryInstall") {
    const ids = request.ids;
    if (request.confirmed !== true || Object.keys(request).some(key => !["op", "confirmed", "ids"].includes(key)) ||
        !Array.isArray(ids) || !ids.length ||
        ids.length > dependencies.length || new Set(ids).size !== ids.length ||
        ids.some(id => !items.some(item => item.id === id && item.installable))) {
      throw Error("安装项未确认、已存在或环境已变化，请重新自检。");
    }
    if (globalThis[jobKey]?.running) throw Error("已有安装正在进行，请稍后查看结果。");
    const job = globalThis[jobKey] = { running: true, results: [], current: "" };
    const execute = async () => {
      for (const dep of dependencies.filter(dep => ids.includes(dep.id))) {
        job.current = dep.label;
        const check = executable(dep, binDirs);
        if (check.present) {
          job.results.push({ label: dep.label, status: "已存在，跳过" });
          continue;
        }
        const error = check.error || await install(tool, dep, run, binDirs);
        job.results.push({ label: dep.label, error, status: error ? "" : "已安装并复查" });
        if (error) break;
      }
    };
    execute().catch(() => { job.error = job.current + " 安装进程异常结束，请重新自检。" })
      .finally(() => {
        for (const dep of dependencies) {
          if (ids.includes(dep.id) && !job.results.some(item => item.label === dep.label)) {
            job.results.push({ label: dep.label, status: "安装已中断，未完成" });
          }
        }
        job.running = false;
        job.current = "";
      });
  }
  return { ok: true, platform: process.platform, checks: runtimeChecks(), items,
    manager: tool.label, blocked: tool.blocked, job: globalThis[jobKey] || null };
}
