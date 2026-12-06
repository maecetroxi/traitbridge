import { spawn } from "node:child_process";
import { readFileSync } from "node:fs";
import { createRequire } from "node:module";
import { fileURLToPath } from "node:url";
import { parseEnv } from "node:util";

const root = fileURLToPath(new URL("../", import.meta.url));
const origin = "http://localhost:3000";

function stop(message) {
  console.error(`TraitBridge: ${message}`);
  process.exit(1);
}

let settings;
try {
  settings = parseEnv(
    readFileSync(new URL("../.env.local", import.meta.url), "utf8"),
  );
} catch {
  stop(".env.local fehlt oder ist nicht lesbar. Siehe docs/LOCAL_START.md.");
}

const project = settings.NEXT_PUBLIC_SUPABASE_URL?.trim().replace(/\/$/, "");
if (!project || !/^https:\/\/[a-z0-9]+\.supabase\.co$/.test(project)) {
  stop(
    "NEXT_PUBLIC_SUPABASE_URL muss auf ein gehostetes Supabase-Projekt zeigen.",
  );
}
const publishableKey = settings.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY;
if (
  !/^sb_publishable_[\w-]+$/.test(publishableKey ?? "") ||
  publishableKey === "sb_publishable_replace_me"
) {
  stop(
    "Setze NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY auf den Publishable Key des Projekts.",
  );
}
const captchaSiteKey = settings.NEXT_PUBLIC_TURNSTILE_SITE_KEY;
if (!captchaSiteKey || /^(?:replace_|[123]x0)/.test(captchaSiteKey)) {
  stop(
    "Setze NEXT_PUBLIC_TURNSTILE_SITE_KEY auf den echten öffentlichen Sitekey des Projekts.",
  );
}
const edge = `${project}/functions/v1/traitbridge-v2`;
if (
  settings.SUPABASE_V2_FUNCTION_URL &&
  settings.SUPABASE_V2_FUNCTION_URL !== edge
) {
  stop(
    "SUPABASE_V2_FUNCTION_URL und NEXT_PUBLIC_SUPABASE_URL müssen zum selben Projekt gehören.",
  );
}

let next;
try {
  next = createRequire(import.meta.url).resolve("next/dist/bin/next");
} catch {
  stop("Installiere die Projektabhängigkeiten einmalig mit npm ci.");
}

console.log(`TraitBridge startet auf ${origin}. Beenden mit Strg+C.`);
const server = spawn(
  process.execPath,
  [next, "dev", "--webpack", "--hostname", "127.0.0.1", "--port", "3000"],
  {
    cwd: root,
    stdio: "inherit",
    env: {
      ...process.env,
      NODE_ENV: "development",
      NEXT_PUBLIC_SITE_URL: origin,
      NEXT_PUBLIC_SUPABASE_URL: project,
      NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY: publishableKey,
      NEXT_PUBLIC_TURNSTILE_SITE_KEY: captchaSiteKey,
      NEXT_PUBLIC_AUTH_GOOGLE_ENABLED:
        settings.NEXT_PUBLIC_AUTH_GOOGLE_ENABLED === "true" ? "true" : "false",
      NEXT_PUBLIC_AUTH_APPLE_ENABLED: "false",
      NEXT_PUBLIC_AUTH_MAGIC_LINK_ENABLED:
        settings.NEXT_PUBLIC_AUTH_MAGIC_LINK_ENABLED === "false"
          ? "false"
          : "true",
      TRAITBRIDGE_LOCAL_QA: "false",
      TRAITBRIDGE_V2_ENABLED: "true",
      SUPABASE_V2_FUNCTION_URL: edge,
      SUPABASE_SERVICE_ROLE_KEY: "",
      SUPABASE_SECRET_KEYS: "",
    },
  },
);
server.on("error", () =>
  stop("Der lokale Next.js-Prozess konnte nicht gestartet werden."),
);
server.on("exit", (code) => {
  process.exitCode = code ?? 0;
});
