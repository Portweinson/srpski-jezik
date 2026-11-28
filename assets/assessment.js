const labels = {
  correct: "Верно",
  wrong: "Ошибка",
  empty: "Без ответа",
  review: "Сверьте с образцом",
};

function normalize(answer) {
  return answer.normalize("NFC").toLowerCase().trim().replace(/[.!?…]+$/, "").trimEnd().replace(/\s+/g, " ");
}

function assess(type, item, answer) {
  if (type === "story") return "review";
  if (!answer.trim()) return "empty";
  if (item.answers.some((variant) => normalize(variant) === normalize(answer))) return "correct";
  return type === "translation" ? "review" : "wrong";
}

export function makeAttempt(course, lesson, items) {
  const checked = items.map(({ group, item, answer }) => {
    const status = assess(group.type, item, answer);
    return {
      id: item.id,
      group: group.title,
      prompt: item.prompt,
      answer,
      status,
      label: labels[status],
      model: item.model ?? item.answers[0],
      explanation: item.explanation,
    };
  });
  const count = (status) => checked.filter((item) => item.status === status).length;
  const correct = count("correct");
  const review = count("review");
  const empty = checked.filter((item) => !item.answer.trim()).length;
  const graded = checked.length - review;
  const score = graded ? `${correct} из ${graded} (${Math.round(correct / graded * 100)} %)` : "Нет автоматической оценки";
  return { course, lesson, date: new Date(), checked, score, empty, review };
}

export function reportHeader(attempt) {
  return [
    `Курс «${attempt.course}»`,
    `Урок ${attempt.lesson.number}. ${attempt.lesson.title}`,
    `Дата проверки — ${attempt.date.toLocaleString("ru-RU")}`,
    `Итог — ${attempt.score}`,
    `Без ответа — ${attempt.empty}`,
    `Для самопроверки — ${attempt.review}`,
  ];
}

export function reportItem(item) {
  const lines = [
    `Ответ — ${item.answer.trim() ? item.answer : "Без ответа"}`,
    `Статус — ${item.label}`,
  ];
  if (item.status !== "correct") {
    const caption = item.status === "review" ? "Образец" : "Правильный вариант";
    lines.push(`${caption} — ${item.model}`, `Пояснение — ${item.explanation}`);
  }
  return lines;
}

export function reportText(attempt) {
  return [
    reportHeader(attempt).join("\n"),
    ...attempt.checked.map((item, index) => [
      `${index + 1}. ${item.group}`,
      `Условие — ${item.prompt}`,
      ...reportItem(item),
    ].join("\n")),
  ].join("\n\n") + "\n";
}

export function reportName(attempt) {
  const date = attempt.date;
  const isoDate = [date.getFullYear(), date.getMonth() + 1, date.getDate()]
    .map((part) => String(part).padStart(2, "0")).join("-");
  const time = [date.getHours(), date.getMinutes(), date.getSeconds()]
    .map((part) => String(part).padStart(2, "0")).join("");
  const milliseconds = String(date.getMilliseconds()).padStart(3, "0");
  return `serbian-lesson-${String(attempt.lesson.number).padStart(2, "0")}-${isoDate}-${time}${milliseconds}.txt`;
}
