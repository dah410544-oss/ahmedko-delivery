import { mkdir, copyFile, rm } from "node:fs/promises";

// Build the native app from its private source folder. The public root index.html
// is deliberately a download-only website and must never be packaged as the app.
const files = [
  "download.html",
  "account.html",
  "wallet.html",
  "money-transfer.html",
  "admin.html",
  "driver.html",
  "restaurant.html",
  "customer.html",
  "privacy.html",
  "taj-menu.html",
  "auto-o2-menu.js",
  "manifest.webmanifest",
  "service-worker.js",
  "live-app.js",
  "icon.svg"
];

await rm("www", { recursive: true, force: true });
await mkdir("www", { recursive: true });
await copyFile("_app/index.html", "www/index.html");
for (const file of files) {
  await copyFile(file, `www/${file}`);
}
console.log("Prepared standalone AHMEDKO app bundle from _app/index.html; public website is download-only.");
