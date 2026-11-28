export function normalize(value) {
  return value.normalize("NFC").toLowerCase().trim().replace(/\s+/gu, " ").replace(/[.!?…]+$/u, "").replaceAll("ё", "е");
}

const serbianOrder = new Intl.Collator("sr-Latn");
const russianOrder = new Intl.Collator("ru");

export function buildIndex(cards) {
  const russianHeadings = new Map();
  const serbian = [];

  for (const card of cards) {
    const serbianKeys = [card.lemma, ...card.forms].map(normalize);
    const russianKeys = card.senses.flatMap(sense => sense.translations).map(normalize);
    serbian.push({ heading: card.lemma, keys: [...serbianKeys, ...russianKeys], words: [card] });
    for (const sense of card.senses) {
      for (const translation of sense.translations) {
        const key = normalize(translation);
        if (!russianHeadings.has(key)) {
          russianHeadings.set(key, { heading: translation, keys: new Set([key]), words: [] });
        }
        const entry = russianHeadings.get(key);
        for (const form of serbianKeys) entry.keys.add(form);
        const existing = entry.words.find(word => word.id === card.id);
        if (existing) existing.senses.push(sense);
        else entry.words.push({ ...card, senses: [sense] });
      }
    }
  }

  const russian = Array.from(russianHeadings.values(), entry => ({
    ...entry,
    keys: [...entry.keys],
    words: entry.words.sort((a, b) => serbianOrder.compare(a.lemma, b.lemma)),
  }));
  return {
    sr: serbian.sort((a, b) => serbianOrder.compare(a.heading, b.heading)),
    ru: russian.sort((a, b) => russianOrder.compare(a.heading, b.heading)),
  };
}

export function searchIndex(entries, input) {
  const query = normalize(input);
  if (!query) return entries;
  const exact = [];
  const partial = [];
  for (const entry of entries) {
    if (entry.keys.includes(query)) exact.push(entry);
    else if (entry.keys.some(key => key.includes(query))) partial.push(entry);
  }
  return [...exact, ...partial];
}
