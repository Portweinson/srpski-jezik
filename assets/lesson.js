import { course } from "./courses.js";
import { createExerciseHelp, initLessonNavigation } from "./lesson-navigation.js";
import { makeAttempt, reportHeader, reportItem, reportName, reportText } from "./assessment.js";

const form = document.querySelector("#exercises");
const summary = document.querySelector("#attempt-summary");
const printReport = document.querySelector("#print-report");
const lessonIndex = course.lessons.findIndex((lesson) => lesson.id === form.dataset.lesson);
const lesson = course.lessons[lessonIndex];
const { exercises } = await import(`${lesson.path}exercises.js`);
const storageKey = `serbian-study:${new URL(lesson.path, import.meta.url).pathname}`;
let checkedAttempt = null;

function element(tag, attributes = {}, ...children) {
  const node = document.createElement(tag);
  for (const [name, value] of Object.entries(attributes)) node.setAttribute(name, value);
  node.append(...children);
  return node;
}

function button(label, action, style = "") {
  const node = element("button", { type: "button", class: `button ${style}` }, label);
  node.addEventListener("click", action);
  return node;
}

function textAnswer(group, item, promptId) {
  const input = element(group.type === "story" ? "textarea" : "input", {
    id: `${item.id}-answer`, lang: "sr-Latn", "aria-labelledby": promptId,
    spellcheck: "false", autocapitalize: "off", autocorrect: "off", autocomplete: "off",
  });
  if (group.type === "story") input.rows = 5;
  const letters = element("div", { class: "letters", role: "group", "aria-label": "Сербские буквы" });
  for (const letter of ["č", "ć", "š", "ž", "đ"]) {
    const key = button(letter, (event) => {
      input.setRangeText(letter, input.selectionStart, input.selectionEnd, "end");
      if (event.detail) input.focus();
    }, "letter");
    key.lang = "sr-Latn";
    key.addEventListener("mousedown", (event) => event.preventDefault());
    letters.append(key);
  }
  return {
    node: element("div", { class: "text-answer" }, input, letters),
    read: () => input.value,
    restore: (value) => { input.value = value ?? ""; },
    focusTarget: () => input,
  };
}

function choiceAnswer(item, promptId) {
  const choices = element("div", { class: "choices", role: "group", "aria-labelledby": promptId });
  for (const option of item.options) {
    const input = element("input", { type: "radio", name: item.id, value: option });
    choices.append(element("label", {}, input, option));
  }
  return {
    node: choices,
    read: () => choices.querySelector(":checked")?.value ?? "",
    restore: (value) => {
      for (const input of choices.querySelectorAll("input")) input.checked = input.value === value;
    },
    focusTarget: () => choices.querySelector(":checked") ?? choices.querySelector("input"),
  };
}

function orderAnswer(item, promptId) {
  const words = element("div", { class: "word-bank", lang: "sr-Latn", role: "group", "aria-label": "Слова для выбора" });
  const selected = element("div", { class: "selected-words", lang: "sr-Latn", role: "group", "aria-label": "Составленный ответ" });
  const placeholder = element("span", { class: "word-placeholder", lang: "ru" }, "Здесь появится ответ");
  const order = [];
  const bankButtons = item.words.map((word, index) => button(word, () => change(index), "word"));
  const selectedButtons = item.words.map((word, index) => button(word, () => change(index), "word chosen"));
  selectedButtons.forEach((key, index) => key.setAttribute("aria-label", `Убрать ${item.words[index]}`));

  function render() {
    bankButtons.forEach((key, index) => { key.hidden = order.includes(index); });
    selected.replaceChildren(...order.map((index) => selectedButtons[index]));
    if (!order.length) selected.append(placeholder);
  }

  function change(index) {
    const position = order.indexOf(index);
    if (position === -1) {
      order.push(index);
      render();
      (bankButtons.find((key) => !key.hidden) ?? selectedButtons[index]).focus();
    } else {
      order.splice(position, 1);
      render();
      bankButtons[index].focus();
    }
  }

  words.append(...bankButtons);
  render();
  return {
    node: element("div", { role: "group", "aria-labelledby": promptId }, selected, words),
    read: () => order.map((index) => item.words[index]).join(" "),
    draft: () => [...order],
    restore: (value) => {
      order.splice(0, order.length, ...(value ?? []));
      render();
    },
    focusTarget: () => bankButtons.find((key) => !key.hidden) ?? selected.querySelector("button"),
  };
}

const controls = [];
exercises.forEach((group, groupIndex) => {
  const section = element("section", { class: "exercise-group", id: group.id },
    element("h3", {}, `Задание ${group.number ?? groupIndex + 1}. ${group.title}`));
  if (group.instruction) section.append(element("p", {}, group.instruction));
  let lastFocused;
  if (group.help) {
    section.append(createExerciseHelp(group.help, () => lastFocused
      ?? controls.find((control) => control.group === group && !control.read().trim())?.item.id
      ?? group.items[0].id));
  }
  const list = element("ol", { class: "exercise-list" });
  for (const item of group.items) {
    const promptId = `${item.id}-prompt`;
    const control = group.type === "order" ? orderAnswer(item, promptId)
      : group.type === "choice" ? choiceAnswer(item, promptId) : textAnswer(group, item, promptId);
    const promptTag = control.node.classList.contains("text-answer") ? "label" : "span";
    const prompt = element(promptTag, { id: promptId, class: "question-prompt" }, item.prompt);
    if (promptTag === "label") prompt.htmlFor = `${item.id}-answer`;
    if (item.lang || ["input", "order"].includes(group.type)) prompt.lang = item.lang ?? "sr-Latn";
    const feedback = element("div", { class: "feedback", hidden: "" });
    control.node.addEventListener("focusin", () => { lastFocused = item.id; });
    const question = element("li", { class: "question", id: item.id, tabindex: "-1" }, prompt, control.node);
    if (item.number) question.value = item.number;
    for (const rule of [item.help ?? []].flat()) {
      question.append(createExerciseHelp(rule, () => item.id));
    }
    question.append(feedback);
    list.append(question);
    controls.push({ group, item, ...control, feedback });
  }
  section.append(list);
  form.append(section);
});

const check = button("Проверить урок", checkLesson, "primary");
const firstQuestion = document.getElementById(controls[0].item.id);
const reset = button("Сбросить ответы", () => {
  if (window.confirm("Очистить все введённые ответы?")) {
    controls.forEach((control) => control.restore());
    clearResult();
    saveDraft();
    firstQuestion.focus();
  }
});
form.append(element("div", { class: "actions" }, check, reset));

const mark = element("p", { hidden: "", class: "editing-notice", role: "status" },
  "Показан результат последней проверки. Нажмите «Проверить урок», чтобы оценить текущие ответы.");

function markEditing() {
  mark.hidden = false;
  saveDraft();
}

function saveDraft() {
  const openDetails = [...form.closest("main").querySelectorAll("details[id][open]")].map((node) => node.id);
  try {
    sessionStorage.setItem(storageKey, JSON.stringify({
      answers: Object.fromEntries(controls.map((control) => [control.item.id, control.draft ? control.draft() : control.read()])),
      checkedAttempt,
      editing: !mark.hidden,
      openDetails,
    }));
  } catch {
    // The current document still works if the browser prevents session storage.
  }
}

function refreshAttempt() {
  let draft;
  try {
    draft = JSON.parse(sessionStorage.getItem(storageKey));
  } catch {
    return;
  }
  if (!draft) return;
  controls.forEach((control) => control.restore(draft.answers[control.item.id]));
  const attempt = draft.checkedAttempt;
  if (attempt?.checked.length === controls.length &&
      attempt.checked.every((entry, index) => entry.id === controls[index].item.id)) {
    attempt.date = new Date(attempt.date);
    renderResult(attempt);
    mark.hidden = !draft.editing;
  } else {
    clearResult();
  }
  for (const detail of form.closest("main").querySelectorAll("details[id]")) {
    detail.open = draft.openDetails.includes(detail.id);
  }
}

function focusExercise(id, reveal) {
  const control = controls.find(({ item }) => item.id === id);
  if (!control) return false;
  if (reveal) document.getElementById(id).scrollIntoView({ block: "start" });
  const target = control.focusTarget();
  target?.focus({ preventScroll: true });
  target?.scrollIntoView({ block: "nearest" });
  return true;
}

function renderPrint(attempt) {
  const [courseLine, lessonLine, ...totals] = reportHeader(attempt);
  const contents = [element("p", {}, courseLine), element("h1", {}, lessonLine), ...totals.map((line) => element("p", {}, line))];
  const list = element("ol");
  for (const item of attempt.checked) {
    list.append(element("li", {},
      element("h2", {}, item.group),
      element("p", {}, `Условие — ${item.prompt}`),
      ...reportItem(item).map((line) => element("p", {}, line))));
  }
  printReport.replaceChildren(...contents, list);
  document.body.classList.add("has-report");
}

function download(attempt) {
  const file = new Blob([reportText(attempt)], { type: "text/plain;charset=utf-8" });
  const url = URL.createObjectURL(file);
  const link = element("a", { href: url, download: reportName(attempt) });
  document.body.append(link);
  link.click();
  link.remove();
  setTimeout(() => URL.revokeObjectURL(url), 30000);
}

function renderSummary(attempt) {
  const heading = element("h3", { id: "result-heading", tabindex: "-1" }, "Результат проверки");
  const score = element("p", { class: "score" }, attempt.score);
  const counts = element("p", {}, `Без ответа — ${attempt.empty}. Для самопроверки — ${attempt.review}.`);
  const actions = element("div", { class: "actions" },
    button("Скачать отчёт (.txt)", () => download(attempt), "primary"),
    button("Печать / PDF", () => window.print()),
    button("Повторная попытка", () => {
      markEditing();
      firstQuestion.focus();
    }));
  const issues = attempt.checked.filter((item) => item.status !== "correct");
  summary.replaceChildren(heading, score, counts, actions, mark);
  if (issues.length) {
    const links = element("ul", { class: "issue-links" });
    for (const item of issues) {
      links.append(element("li", {}, element("a", { href: `#${item.id}` }, `${item.prompt} · ${item.label}`)));
    }
    summary.append(element("details", { class: "issues", id: "attempt-issues" },
      element("summary", {}, `Перейти к разбору (${issues.length})`), links));
  }
  mark.hidden = true;
  summary.hidden = false;
}

form.addEventListener("input", markEditing);
form.addEventListener("click", (event) => {
  if (event.target.closest(".word, .letter")) markEditing();
});
function clearResult() {
  checkedAttempt = null;
  mark.hidden = true;
  summary.hidden = true;
  summary.replaceChildren();
  printReport.replaceChildren();
  document.body.classList.remove("has-report");
  for (const { feedback } of controls) {
    feedback.hidden = true;
    feedback.replaceChildren();
  }
}

function renderResult(attempt) {
  checkedAttempt = attempt;
  attempt.checked.forEach((item, index) => {
    const { feedback } = controls[index];
    feedback.dataset.status = item.status;
    const details = item.status === "correct" ? [] : [
      element("p", {}, `Условие — ${item.prompt}`),
      ...reportItem(item).filter((_, line) => line !== 1).map((value) => element("p", {}, value)),
    ];
    feedback.replaceChildren(element("strong", {}, item.label), ...details);
    feedback.hidden = false;
  });
  renderPrint(attempt);
  renderSummary(attempt);
}

function checkLesson() {
  renderResult(makeAttempt(course.title, lesson, controls.map((control) => ({
    group: control.group, item: control.item, answer: control.read(),
  }))));
  saveDraft();
  document.getElementById("result-heading").focus();
}

// A keyboard action in an answer field must never submit the lesson.
form.addEventListener("submit", (event) => event.preventDefault());

form.closest("main").addEventListener("toggle", (event) => {
  if (event.target.matches("details[id]")) saveDraft();
}, true);
refreshAttempt();
initLessonNavigation({ focusExercise, refreshAttempt });

const navigation = document.querySelector("#lesson-navigation");
const previous = course.lessons[lessonIndex - 1];
const next = course.lessons[lessonIndex + 1];
if (previous?.path) navigation.append(element("a", { href: previous.path }, `← Урок ${previous.number}. ${previous.title}`));
navigation.append(element("a", { href: "../course/" }, "Оглавление курса"),
  element("a", { href: "../reference/" }, "Справочник"));
if (next) navigation.append(next.path
  ? element("a", { href: next.path }, `Урок ${next.number}. ${next.title} →`)
  : element("span", {}, `Следующий урок · ${next.title}`));
