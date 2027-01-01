// GitHub Pages only serves files that exist, so every page gets its own copy of
// index.html. Without it, opening or refreshing e.g. /about gives a 404.
// Add new routes from src/App.js here too.
const fs = require("fs");
const path = require("path");

const build = process.env.BUILD_PATH || "build";
const index = path.join(build, "index.html");

["about", "project", "talks", "resume"].forEach((page) => {
  fs.mkdirSync(path.join(build, page), { recursive: true });
  fs.copyFileSync(index, path.join(build, page, "index.html"));
});
fs.copyFileSync(index, path.join(build, "404.html"));
