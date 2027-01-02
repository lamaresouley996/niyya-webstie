const fs = require("node:fs");
const path = require("node:path");

const outputDirectory = path.join(__dirname, "dist");
fs.mkdirSync(outputDirectory, { recursive: true });

for (const filename of ["index.html", "script.js", "styles.css", "favicon.svg"]) {
  fs.copyFileSync(path.join(__dirname, filename), path.join(outputDirectory, filename));
}
