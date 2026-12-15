import { readFileSync } from "node:fs";
import vm from "node:vm";

const source = readFileSync("foundation-course.html", "utf8");

function capture(pattern, label) {
  const match = source.match(pattern);
  if (!match) throw new Error(`Could not locate ${label} in foundation-course.html`);
  return match[1];
}

const unitsSource = capture(/const units=(\[[\s\S]*?\]);\s*const courseText=/, "English unit data");
const uiTranslationsSource = capture(/const courseTranslations=(\{[\s\S]*?\});\s*const courseLessonTranslations=/, "course UI translations");
const lessonTranslationsSource = capture(/const courseLessonTranslations=(\{[\s\S]*?\});\s*function ct\(/, "lesson translations");

const data = vm.runInNewContext(
  `({ units: ${unitsSource}, courseTranslations: ${uiTranslationsSource}, courseLessonTranslations: ${lessonTranslationsSource} })`,
  Object.create(null)
);

if (!Array.isArray(data.units) || data.units.length !== 10) {
  throw new Error(`Expected 10 English units; found ${data.units?.length ?? "none"}`);
}

for (const language of ["fa", "ps"]) {
  for (let index = 0; index < data.units.length; index += 1) {
    const unitNumber = index + 1;
    const key = `u${unitNumber}`;
    // Match the course renderer: complete lesson translations take precedence,
    // with the older UI translation object retained as a fallback.
    const localized =
      data.courseLessonTranslations?.[language]?.[key] ??
      data.courseTranslations?.[language]?.[key];

    if (!localized || !Array.isArray(localized.tasks)) {
      throw new Error(`Missing ${language} assessment for Unit ${unitNumber}`);
    }

    const expected = data.units[index].tasks?.length ?? 0;
    if (localized.tasks.length !== expected) {
      throw new Error(
        `Assessment mismatch in ${language} Unit ${unitNumber}: expected ${expected} questions, found ${localized.tasks.length}`
      );
    }

    localized.tasks.forEach((task, questionIndex) => {
      if (
        !Array.isArray(task) ||
        !Array.isArray(task[1]) ||
        !Number.isInteger(task[2]) ||
        task[2] < 0 ||
        task[2] >= task[1].length
      ) {
        throw new Error(
          `Invalid answer structure in ${language} Unit ${unitNumber}, question ${questionIndex + 1}`
        );
      }
    });
  }
}

console.log("English, Dari and Pashto assessment counts and answer keys match across all ten units.");
