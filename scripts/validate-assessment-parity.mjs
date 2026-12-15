import { readFileSync } from "node:fs";
import vm from "node:vm";

const source = readFileSync("foundation-course.html", "utf8");

function extractLiteral(marker, open, close) {
  const markerIndex = source.indexOf(marker);
  if (markerIndex < 0) throw new Error("Could not locate " + marker);
  const start = source.indexOf(open, markerIndex + marker.length);
  if (start < 0) throw new Error("Could not locate literal after " + marker);

  let depth = 0;
  let quote = null;
  let escaped = false;

  for (let index = start; index < source.length; index += 1) {
    const character = source[index];

    if (quote !== null) {
      if (escaped) escaped = false;
      else if (character === "\\") escaped = true;
      else if (character === quote) quote = null;
      continue;
    }

    if (character === '"' || character === "'" || character === String.fromCharCode(96)) {
      quote = character;
      continue;
    }

    if (character === open) depth += 1;
    else if (character === close) {
      depth -= 1;
      if (depth === 0) return source.slice(start, index + 1);
    }
  }

  throw new Error("Unclosed literal after " + marker);
}

const unitsSource = extractLiteral("const units", "[", "]");
const uiTranslationsSource = extractLiteral("const courseTranslations", "{", "}");
const lessonTranslationsSource = extractLiteral("const courseLessonTranslations", "{", "}");

const expression =
  "({ units: " + unitsSource +
  ", courseTranslations: " + uiTranslationsSource +
  ", courseLessonTranslations: " + lessonTranslationsSource + " })";

const data = vm.runInNewContext(expression, Object.create(null));

if (!Array.isArray(data.units) || data.units.length !== 10) {
  throw new Error("Expected 10 English units; found " + (data.units?.length ?? "none"));
}

if (data.units[9].tasks?.length !== 10 || data.units[9].passMark !== 7) {
  throw new Error("Unit 10 must contain ten review questions with a seven-answer pass mark.");
}

for (const language of ["fa", "ps"]) {
  for (let index = 0; index < data.units.length; index += 1) {
    const unitNumber = index + 1;
    const key = "u" + unitNumber;
    // Match the course renderer: complete lesson translations take precedence,
    // with the older UI translation object retained as a fallback.
    const localized =
      data.courseLessonTranslations?.[language]?.[key] ??
      data.courseTranslations?.[language]?.[key];

    if (!localized || !Array.isArray(localized.tasks)) {
      throw new Error("Missing " + language + " assessment for Unit " + unitNumber);
    }

    const expected = data.units[index].tasks?.length ?? 0;
    if (localized.tasks.length !== expected) {
      throw new Error(
        "Assessment mismatch in " + language + " Unit " + unitNumber +
        ": expected " + expected + " questions, found " + localized.tasks.length
      );
    }

    const passMark = data.units[index].passMark ?? Math.ceil(expected * 2 / 3);
    if (!Number.isInteger(passMark) || passMark < 1 || passMark > expected) {
      throw new Error("Invalid pass mark in English Unit " + unitNumber);
    }

    localized.tasks.forEach((task, questionIndex) => {
      const englishTask = data.units[index].tasks[questionIndex];
      const validQuestion =
        Array.isArray(task) &&
        typeof task[0] === "string" &&
        task[0].trim().length > 0;
      const validOptions =
        Array.isArray(task?.[1]) &&
        Array.isArray(englishTask?.[1]) &&
        task[1].length === englishTask[1].length &&
        task[1].length >= 2 &&
        task[1].every(option => typeof option === "string" && option.trim().length > 0);
      const validAnswer =
        Number.isInteger(task?.[2]) &&
        task[2] >= 0 &&
        Array.isArray(task?.[1]) &&
        task[2] < task[1].length;

      if (!validQuestion || !validOptions || !validAnswer) {
        throw new Error(
          "Invalid translated question/options/answer structure in " + language +
          " Unit " + unitNumber + ", question " + (questionIndex + 1)
        );
      }
    });
  }
}

console.log("English, Dari and Pashto assessment counts, option structures and answer-key bounds are valid across all ten units.");
