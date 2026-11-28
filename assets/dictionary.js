import { cards } from "./dictionary-data.js";
import { buildIndex, searchIndex } from "./dictionary-index.js";
import { course } from "./courses.js";

const index = buildIndex(cards);
const query = document.querySelector("#dictionary-query");
const results = document.querySelector("#dictionary-results");
const status = document.querySelector("#dictionary-status");
const controls = document.querySelector(".dictionary-controls");

function element(tag, value, language) {
  const node = document.createElement(tag);
  if (value) node.textContent = value;
  if (language) node.lang = language;
  return node;
}

function showWord(card, showHeading) {
  const word = element("div");
  word.dataset.word = card.id;
  if (showHeading) word.append(element("h3", card.lemma, "sr-Latn"));
  const guides = [card.pronunciation.text, card.partOfSpeech];
  if (card.pronunciation.status === "pending") guides.push("ударение требует сверки");
  const pronunciation = element("p", "⟨" + guides[0] + "⟩ · " + guides.slice(1).join(" · "));
  pronunciation.className = "dictionary-meta";
  word.append(pronunciation);

  const senses = element("ul");
  for (const sense of card.senses) {
    const meaning = element("li", sense.translations.join(", "));
    if (sense.context) meaning.append(element("p", sense.context));
    if (sense.example) {
      const example = element("p");
      example.append(element("span", sense.example.sr, "sr-Latn"), " — " + sense.example.ru);
      meaning.append(example);
    }
    senses.append(meaning);
  }
  word.append(senses);

  if (card.grammar || card.forms.length) {
    const details = element("details");
    details.append(element("summary", "Формы и грамматика"));
    if (card.forms.length) {
      const forms = element("p", "В уроках: ");
      forms.append(element("span", card.forms.join(", "), "sr-Latn"));
      details.append(forms);
    }
    if (card.grammar) details.append(element("p", card.grammar));
    word.append(details);
  }

  const lessons = element("p");
  lessons.className = "dictionary-meta";
  for (const [position, lesson] of card.lessons.entries()) {
    if (position) lessons.append(" · ");
    const path = course.lessons.find(({ number }) => number === lesson)?.path;
    const label = "Урок " + lesson;
    if (!path) {
      lessons.append(label);
      continue;
    }
    const link = element("a", label);
    link.href = path;
    lessons.append(link);
  }
  word.append(lessons);
  return word;
}

function render() {
  const direction = document.querySelector('input[name="direction"]:checked').value;
  const entries = searchIndex(index[direction], query.value);
  status.textContent = entries.length
    ? "Найдено заголовков: " + entries.length
    : "Совпадений нет. Очистите поиск, чтобы увидеть весь список.";
  const content = document.createDocumentFragment();
  for (const entry of entries) {
    const section = element("article");
    section.className = "reference-card dictionary-entry";
    section.append(element("h2", entry.heading, direction === "sr" ? "sr-Latn" : "ru"));
    for (const word of entry.words) section.append(showWord(word, direction === "ru"));
    content.append(section);
  }
  results.replaceChildren(content);
}

function updateSearch() {
  const searchStart = controls.getBoundingClientRect().bottom;
  if (searchStart < 0) window.scrollBy(0, searchStart);
  render();
}

query.addEventListener("input", updateSearch);
controls.addEventListener("change", render);
document.querySelector("#dictionary-clear").addEventListener("click", () => {
  query.value = "";
  query.focus();
  updateSearch();
});

const insertLetters = document.querySelector(".dictionary-letters");
insertLetters.addEventListener("pointerdown", event => {
  if (event.target.closest("button")) event.preventDefault();
});
insertLetters.addEventListener("click", event => {
  const button = event.target.closest("button");
  if (!button) return;
  // search inputs support text selection and setRangeText.
  const start = query.selectionStart;
  const end = query.selectionEnd;
  query.focus();
  query.setRangeText(button.textContent, start, end, "end");
  updateSearch();
});

render();
