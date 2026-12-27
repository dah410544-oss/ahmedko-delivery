import { mkdir, copyFile, rm, readFile, writeFile } from "node:fs/promises";

// Build the native app from its private source folder. The public root index.html
// is deliberately a download-only website and must never be packaged as the app.
const files = [
  "download.html",
  "account.html",
  "account-deletion.html",
  "wallet.html",
  "money-transfer.html",
  "admin.html",
  "driver.html",
  "restaurant.html",
  "customer.html",
  "privacy.html",
  "terms.html",
  "partners.html",
  "shipping.html",
  "taj-menu.html",
  "auto-o2-menu.js",
  "manifest.webmanifest",
  "service-worker.js",
  "live-app.js",
  "icon.svg"
];

await rm("www", { recursive: true, force: true });
await mkdir("www", { recursive: true });
const appHtml = await readFile("_app/index.html", "utf8");
const polishedHtml = appHtml.replace("</head>", '<link rel="stylesheet" href="app-polish.css?v=3"></head>');
await writeFile("www/index.html", polishedHtml, "utf8");
await copyFile("app-polish.css", "www/app-polish.css");
for (const file of files) {
  const source = file === "partners.html" ? "_app/partners.html" : file;
  await copyFile(source, `www/${file}`);
}
console.log("Prepared standalone AHMEDKO app bundle from _app/index.html; public website is download-only.");
