import fs from "node:fs";
import path from "node:path";
import { pathToFileURL } from "node:url";
import { parse } from "yaml";

// YAML 1.2 tag used by DSH preset compositions. Keep the expression as data;
// this code never evaluates it.
const JS_EXPR_TAG = {
  tag: "tag:yaml.org,2002:js",
  resolve: (source) => ({ __jsExpr: String(source).trim() }),
};

function fileReference(value, dir) {
  if (typeof value !== "string") return value;
  if (!value.startsWith("./") && !value.startsWith("../")) return value;
  return pathToFileURL(path.resolve(dir, value)).href;
}

function normalizeRow(row, dir) {
  if (!row || typeof row !== "object" || Array.isArray(row)) {
    throw new TypeError("preset composition rows must be mappings");
  }
  const next = { ...row, name: fileReference(row.name, dir) };
  if (row.group === true && Array.isArray(row.config)) {
    next.config = row.config.map((child) => normalizeRow(child, dir));
  }
  if (next.name === "@deepseek-ai/dsh-tool-subagent" && next.group !== true) {
    const config = row.config && typeof row.config === "object" && !Array.isArray(row.config)
      ? row.config
      : null;
    if (config && Object.hasOwn(config, "modelSelectionSettings") &&
        !Object.hasOwn(config, "modelSelection")) {
      next.config = { ...config, modelSelection: config.modelSelectionSettings };
    }
  }
  return next;
}

/**
 * Read a bundled preset directory into the plain definition consumed by the
 * host's agent preset registry. Relative plugin names become file URLs.
 */
export function readPresetDefinition(id, dir) {
  const root = path.resolve(dir);
  const meta = parse(fs.readFileSync(path.join(root, "preset.yml"), "utf8")) || {};
  if (!meta || typeof meta !== "object" || Array.isArray(meta)) {
    throw new TypeError(`${id}: preset.yml must be a mapping`);
  }
  const rows = parse(fs.readFileSync(path.join(root, "agent.cordis.yml"), "utf8"), {
    customTags: [JS_EXPR_TAG],
  });
  if (!Array.isArray(rows)) throw new TypeError(`${id}: agent.cordis.yml must be a sequence`);
  return {
    id,
    ...meta,
    plugins: rows.map((row) => normalizeRow(row, root)),
  };
}
