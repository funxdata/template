#!/usr/bin/env -S deno run --allow-read --allow-env
/**
 * 校验模板输出的静态 class 是否登记在 `docs/dev/class-contract.md`。
 *
 * 扫描 `comps/` 与 `template/` 下的 TypeScript 模板字符串，提取
 * `class="..."` 中的静态 token，动态片段（`<% ... %>`）会被剔除。
 *
 * 用法：
 *   deno run -A src/check-class-contract.ts
 *   CLASS_CONTRACT_CSS=path/to/funxui.css deno run -A src/check-class-contract.ts
 *
 * 存在未登记类或 CSS 缺失类时以非 0 退出，供 CI 使用。
 *
 * @module
 */
import { fromFileUrl, join, relative } from "@std/path";

const ROOT = fromFileUrl(new URL("..", import.meta.url));
const CONTRACT_FILE = join(ROOT, "docs/dev/class-contract.md");
const SCAN_DIRS = ["comps", "template"];
const SKIP_FILES = new Set(["comps/registry.ts"]);

export type ClassContractResult = {
  /** 类名 → 输出该类的模板文件（相对仓库根） */
  classes: Map<string, Set<string>>;
  /** 动态片段中的 class token（`<%= ... %>` / `<% ... %>` 内的字符串字面量） */
  dynamicClasses: Set<string>;
  /** 已登记但未在模板中出现过的类 */
  stale: Set<string>;
  /** 模板输出但未登记的类 */
  unregistered: Map<string, Set<string>>;
  /** 传入 CSS 时，CSS 中缺失的类 */
  missingInCss: string[];
};

const TAG_RE = /<%[\s\S]*?%>/g;
const STRING_RE = /'([^'\\]*(?:\\.[^'\\]*)*)'|"([^"\\]*(?:\\.[^"\\]*)*)"/g;
const CLASS_RE = /class\s*=\s*(?:"([^"]*)"|'([^']*)')/g;
const TOKEN_RE = /^[A-Za-z_][\w-]*$/;

async function collectFiles(dir: string): Promise<string[]> {
  const files: string[] = [];
  for await (const entry of Deno.readDir(dir)) {
    if (entry.name.startsWith(".") || entry.name === "node_modules") continue;
    const full = join(dir, entry.name);
    if (entry.isDirectory) {
      files.push(...await collectFiles(full));
    } else if (entry.name.endsWith(".ts") && !entry.name.endsWith("_test.ts")) {
      const rel = relative(ROOT, full).replaceAll("\\", "/");
      if (!SKIP_FILES.has(rel)) files.push(full);
    }
  }
  return files;
}

function isClassToken(token: string): boolean {
  // 以 `-` 结尾的 token 是动态拼接的前缀（如 `btn-size-<%= ... %>`），不算完整类名。
  return TOKEN_RE.test(token) && !token.endsWith("-");
}

/** 从 class 属性值中提取静态 class（丢弃 `<% ... %>` 动态片段）。 */
export function staticClasses(value: string): string[] {
  const result: string[] = [];
  for (const part of value.split(TAG_RE)) {
    for (const raw of part.split(/\s+/)) {
      const token = raw.trim();
      if (!token) continue;
      if (!isClassToken(token)) continue;
      result.push(token);
    }
  }
  return result;
}

/**
 * 从模板的 `<% ... %>` 动态片段中提取字符串字面量里的 class token。
 *
 * 例如 `class="tpl-card-tools<%= inline ? ' tpl-card-tools-inline' : '' %>"`
 * 与 `<% var cls = 'tpl-card-action' + ... %>` 中的动态类都会被识别。
 * 仅用于判断已登记类是否有动态输出，不参与“未登记类”检查。
 */
export function dynamicClasses(source: string): Set<string> {
  const result = new Set<string>();
  for (const tag of source.matchAll(TAG_RE)) {
    for (const match of tag[0].matchAll(STRING_RE)) {
      const literal = match[1] ?? match[2] ?? "";
      for (const raw of literal.split(/\s+/)) {
        const token = raw.trim();
        if (token && isClassToken(token)) result.add(token);
      }
    }
  }
  return result;
}

/** 读取 class 契约文档中登记的类名（表格首列的反引号内容）。 */
async function readRegistered(): Promise<Set<string>> {
  const registered = new Set<string>();
  const text = await Deno.readTextFile(CONTRACT_FILE).catch(() => "");
  for (const line of text.split("\n")) {
    const match = line.match(/^\|\s*`([^`]+)`\s*\|/);
    if (match) registered.add(match[1]);
  }
  return registered;
}

/** 扫描模板并比对 class 契约。 */
export async function scanClassContract(): Promise<ClassContractResult> {
  const classes = new Map<string, Set<string>>();
  const dynamic = new Set<string>();

  for (const dirName of SCAN_DIRS) {
    const files = await collectFiles(join(ROOT, dirName));
    for (const file of files) {
      const source = await Deno.readTextFile(file);
      const rel = relative(ROOT, file).replaceAll("\\", "/");
      for (const className of dynamicClasses(source)) dynamic.add(className);
      for (const match of source.matchAll(CLASS_RE)) {
        const value = match[1] ?? match[2] ?? "";
        for (const className of staticClasses(value)) {
          if (!classes.has(className)) classes.set(className, new Set());
          classes.get(className)!.add(rel);
        }
      }
    }
  }

  const registered = await readRegistered();
  const unregistered = new Map<string, Set<string>>();
  for (const [className, sources] of classes) {
    if (!registered.has(className)) unregistered.set(className, sources);
  }

  const stale = new Set<string>();
  for (const className of registered) {
    if (!classes.has(className) && !dynamic.has(className)) {
      stale.add(className);
    }
  }

  const missingInCss: string[] = [];
  const cssPath = Deno.env.get("CLASS_CONTRACT_CSS");
  if (cssPath) {
    const css = await Deno.readTextFile(cssPath);
    for (const className of classes.keys()) {
      if (!css.includes(`.${className}`)) missingInCss.push(className);
    }
  }

  return { classes, dynamicClasses: dynamic, stale, unregistered, missingInCss };
}

function formatSources(sources: Set<string>): string {
  return [...sources].sort().join(", ");
}

/** 运行校验并返回是否通过。 */
export async function runCheck(): Promise<boolean> {
  const { classes, stale, unregistered, missingInCss } = await scanClassContract();

  console.log(`扫描到 ${classes.size} 个静态 class。`);

  if (unregistered.size) {
    console.error(`\n未登记类（${unregistered.size}）：`);
    for (const [className, sources] of [...unregistered].sort()) {
      console.error(`  ${className}  (${formatSources(sources)})`);
    }
  }

  if (missingInCss.length) {
    console.error(`\nCSS 中缺失（${missingInCss.length}）：`);
    for (const className of missingInCss.sort()) {
      console.error(`  .${className}`);
    }
  }

  if (stale.size) {
    console.warn(`\n文档中登记但模板未输出的类（${stale.size}）：`);
    for (const className of [...stale].sort()) {
      console.warn(`  ${className}`);
    }
  }

  const passed = unregistered.size === 0 && missingInCss.length === 0;
  if (passed) {
    console.log("所有静态 class 均已登记。");
  }
  return passed;
}

if (import.meta.main) {
  const passed = await runCheck();
  if (!passed) Deno.exit(1);
}
