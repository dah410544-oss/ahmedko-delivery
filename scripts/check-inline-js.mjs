import { readFile } from "node:fs/promises";
import vm from "node:vm";

const htmlFiles = [
  "index.html",
  "_app/index.html",
  "account.html",
  "wallet.html",
  "download.html",
  "money-transfer.html",
  "admin.html",
  "driver.html",
  "customer.html",
  "restaurant.html",
  "privacy.html",
  "taj-menu.html"
];
const standaloneScripts = ["auto-o2-menu.js", "service-worker.js", "live-app.js"];
let checked = 0;

for (const file of htmlFiles) {
  const source = await readFile(file, "utf8");
  const scripts = source.matchAll(/<script\b([^>]*)>([\s\S]*?)<\/script\s*>/gi);
  let index = 0;
  for (const match of scripts) {
    if (/\bsrc\s*=/.test(match[1])) continue;
    const typeMatch = match[1].match(/\btype\s*=\s*["']([^"']+)["']/i);
    const scriptType = (typeMatch?.[1] || "text/javascript").toLowerCase();
    const executableType = scriptType === "module" ||
      scriptType === "text/javascript" ||
      scriptType === "application/javascript" ||
      scriptType === "text/ecmascript" ||
      scriptType === "application/ecmascript";
    if (!executableType) continue;
    const code = match[2].trim();
    if (!code) continue;
    new vm.Script(code, { filename: file + "#inline-script-" + (++index) });
    checked++;
  }
}
for (const file of standaloneScripts) {
  const source = await readFile(file, "utf8");
  new vm.Script(source, { filename: file });
  checked++;
}
console.log("JavaScript syntax check passed for " + checked + " inline/standalone scripts.");
