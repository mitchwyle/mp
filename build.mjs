// Usage: read -rs OPENROUTER_API_KEY; read -rs MP_PASSWORD; export OPENROUTER_API_KEY MP_PASSWORD; node build.mjs
import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { deflateSync } from "node:zlib";

const { OPENROUTER_API_KEY: apiKey, MP_PASSWORD: pw } = process.env;
if (!apiKey || !pw) { console.error("set OPENROUTER_API_KEY and MP_PASSWORD"); process.exit(1); }

const { subtle } = crypto, te = new TextEncoder();
const salt = crypto.getRandomValues(new Uint8Array(16)), iv = crypto.getRandomValues(new Uint8Array(12));
const base = await subtle.importKey("raw", te.encode(pw), "PBKDF2", false, ["deriveKey"]);
const key = await subtle.deriveKey({ name: "PBKDF2", salt, iterations: 3e5, hash: "SHA-256" }, base, { name: "AES-GCM", length: 256 }, false, ["encrypt"]);
const ct = new Uint8Array(await subtle.encrypt({ name: "AES-GCM", iv }, key, te.encode(apiKey)));

const html = readFileSync("app.html", "utf8").replace("__ENC__", Buffer.concat([salt, iv, ct]).toString("base64"));
const link = "https://itty.bitty.site/#PromptBooster/" + deflateSync(html, { level: 9 }).toString("base64").replace(/=+$/, "");

mkdirSync("dist", { recursive: true });
writeFileSync("dist/index.html", html);
writeFileSync("dist/link.txt", link + "\n");
console.log(`html ${html.length} bytes, link ${link.length} chars -> dist/link.txt`);
