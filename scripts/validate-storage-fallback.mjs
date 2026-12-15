import { readFileSync } from "node:fs";
import vm from "node:vm";

const course = readFileSync("foundation-course.html", "utf8");
const hub = readFileSync("learning-hub.html", "utf8");
const home = readFileSync("script.js", "utf8");

function assert(condition, message) {
  if (!condition) throw new Error(message);
}

function count(source, expression) {
  return (source.match(expression) || []).length;
}

assert(count(course, /localStorage\.getItem/g) === 1, "Course must centralize localStorage reads.");
assert(count(course, /localStorage\.setItem/g) === 1, "Course must centralize localStorage writes.");
assert(/function courseStorageGet\([^)]*\)\s*\{\s*try\s*\{[^}]*localStorage\.getItem/.test(course), "Course reads must be guarded.");
assert(/function courseStorageSet\([^)]*\)\s*\{\s*try\s*\{[^}]*localStorage\.setItem/.test(course), "Course writes must be guarded.");
assert(course.includes("Browser storage is unavailable") && course.includes("ذخیره‌سازی مرورگر در دسترس نیست") && course.includes("د براوزر زېرمه‌ځای شتون نه لري"), "Course needs an unavailable-storage notice in all three languages.");

assert(count(hub, /localStorage\.getItem/g) === 1, "Learning Hub must centralize localStorage reads.");
assert(count(hub, /localStorage\.setItem/g) === 1, "Learning Hub must centralize localStorage writes.");
assert(/function hubStorageGet\([^)]*\)\s*\{\s*try\s*\{[^}]*localStorage\.getItem/.test(hub), "Learning Hub reads must be guarded.");
assert(/function hubStorageSet\([^)]*\)\s*\{\s*try\s*\{[^}]*localStorage\.setItem/.test(hub), "Learning Hub writes must be guarded.");
assert(hub.includes("This browser is blocking local storage") && hub.includes("ذخیره‌سازی مرورگر در دسترس نیست") && hub.includes("د براوزر زېرمه‌ځای شتون نه لري"), "Learning Hub needs an unavailable-storage notice in all three languages.");

assert(/function readSavedLanguage\(\)\s*\{\s*try\s*\{[^}]*localStorage\.getItem/.test(home), "Homepage language reads must be guarded.");
assert(/function saveLanguagePreference\(language\)\s*\{\s*try\s*\{[^}]*localStorage\.setItem/.test(home), "Homepage language writes must be guarded.");

new vm.Script(home, { filename: "script.js" });
for (const [name, html] of [["learning-hub.html", hub], ["foundation-course.html", course]]) {
  const scripts = [...html.matchAll(/<script>([\s\S]*?)<\/script>/g)];
  assert(scripts.length > 0, name + " must contain an inline script.");
  scripts.forEach((match, index) => new vm.Script(match[1], { filename: name + " inline script " + index }));
}

console.log("Browser-storage fallback and public-page JavaScript checks passed.");
