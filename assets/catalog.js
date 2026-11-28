import { course } from "./courses.js";

const list = document.querySelector("#course-lessons");

if (list) {
  for (const lesson of course.lessons) {
    const item = document.createElement("li");
    const row = document.createElement(lesson.path ? "a" : "div");
    row.className = "catalog-link";
    if (lesson.path) row.href = lesson.path;

    const number = document.createElement("span");
    number.className = "level";
    number.textContent = lesson.number;
    number.setAttribute("aria-label", `Урок ${lesson.number}`);

    const text = document.createElement("div");
    const title = document.createElement("h3");
    title.textContent = lesson.title;
    const description = document.createElement("p");
    description.textContent = lesson.description ?? "Готовится";
    text.append(title, description);
    row.append(number, text);
    item.append(row);
    list.append(item);
  }
}
