// API key resolution for the compatibility shim.
//
// Every historical Magic form is still accepted, because the old install
// command is baked into existing client configs. That includes positional
// `API_KEY="..."`, which puts the secret on the process command line - see
// `redactArgvSecret` for how the shim removes it from the process table again.

export type ApiKeySource = "argv" | "env" | "none";

export interface ApiKeyResolution {
  key?: string;
  source: ApiKeySource;
}

const ARGV_PATTERNS = [
  /^([A-Z_0-9]+)=(.+)$/, // API_KEY=value
  /^--([A-Z_0-9]+)=(.+)$/, // --API_KEY=value
  /^\/([A-Z_0-9]+):(.+)$/, // /API_KEY:value (Windows style)
  /^-([A-Z_0-9]+)=(.+)$/, // -API_KEY=value
];

const KEY_NAMES = ["API_KEY", "TWENTY_FIRST_API_KEY", "API_KEY_21ST"] as const;

export function stripQuotes(value: string): string {
  const trimmed = value.trim();
  if (
    (trimmed.startsWith('"') && trimmed.endsWith('"')) ||
    (trimmed.startsWith("'") && trimmed.endsWith("'"))
  ) {
    return trimmed.slice(1, -1);
  }
  return trimmed;
}

/**
 * Read the key out of argv. Returns undefined when no argv form carries one.
 */
export function readArgvKey(argv: readonly string[]): string | undefined {
  const fromArgs: Record<string, string> = {};
  for (let i = 0; i < argv.length; i++) {
    const arg = argv[i];
    let matched = false;
    for (const re of ARGV_PATTERNS) {
      const m = arg.match(re);
      if (m) {
        fromArgs[m[1]] = stripQuotes(m[2]);
        matched = true;
        break;
      }
    }
    // `-API_KEY value` (separate argv entries)
    if (!matched && /^-[A-Z_0-9]+$/.test(arg) && argv[i + 1]) {
      fromArgs[arg.slice(1)] = stripQuotes(argv[++i]);
    }
  }
  for (const name of KEY_NAMES) {
    if (fromArgs[name] !== undefined) return fromArgs[name];
  }
  return undefined;
}

/**
 * Resolve the key and record where it came from, so the caller can tell a
 * command-line secret (world-readable on Linux) from an environment one.
 */
export function resolveApiKey(
  argv: readonly string[] = process.argv.slice(2),
  env: NodeJS.ProcessEnv = process.env,
): ApiKeyResolution {
  const argvKey = readArgvKey(argv);
  if (argvKey !== undefined) return { key: argvKey, source: "argv" };
  for (const name of ["TWENTY_FIRST_API_KEY", "API_KEY_21ST", "API_KEY"] as const) {
    const value = env[name];
    if (value) return { key: value, source: "env" };
  }
  return { source: "none" };
}

/**
 * Copy of `args` with `secret` replaced by `redacted`.
 */
export function redactSecret(
  args: readonly string[],
  secret: string,
  redacted = "***",
): string[] {
  if (!secret) return [...args];
  return args.map((arg) => arg.split(secret).join(redacted));
}

/**
 * Remove a command-line secret from the process table.
 *
 * `process.argv` is the JavaScript copy: replacing values there stops logs,
 * crash handlers and child processes from reading the key. On Linux the key is
 * still visible in `/proc/<pid>/cmdline`, because that file exposes the kernel's
 * original argv block, which `process.argv` does not touch. Assigning
 * `process.title` rewrites that block (libuv `uv_set_process_title`), so the
 * key disappears from `ps` and `/proc` as well.
 */
export function redactArgvSecret(secret: string): void {
  if (!secret) return;
  for (let i = 0; i < process.argv.length; i++) {
    process.argv[i] = redactSecret([process.argv[i]], secret)[0];
  }
  if (process.platform === "linux") {
    process.title = "21st-magic-shim (api key redacted)";
  }
}