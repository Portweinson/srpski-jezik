// Each entry has one stable ID. Both language indexes are built from these cards.
// Pronunciation sources concern the headword or the cited components of a phrase.
export const cards = [
  {
    "id": "a",
    "lemma": "a",
    "partOfSpeech": "союз",
    "pronunciation": {"text": "а (обычно безударно)", "status": "verified", "sources": ["https://govoridictionaries.com/sr-en/a"]},
    "forms": [],
    "lessons": [1, 2, 3, 4],
    "senses": [{"translations": ["а"], "context": "Сопоставляет два предмета или переводит вопрос на собеседника.", "example": {"sr": "A ti?", "ru": "А ты?"}}]
  },
  {
    "id": "aerodrom",
    "lemma": "aerodrom",
    "partOfSpeech": "существительное, м. р.",
    "pronunciation": {"text": "аерОдром", "status": "verified", "sources": ["https://en.wiktionary.org/wiki/aerodrom#Serbo-Croatian"]},
    "forms": [],
    "lessons": [3],
    "senses": [{"translations": ["аэропорт"]}]
  },
  {
    "id": "ana",
    "lemma": "Ana",
    "partOfSpeech": "имя собственное",
    "pronunciation": {"text": "Ана", "status": "verified", "sources": ["https://en.wiktionary.org/wiki/Ana#Serbo-Croatian"]},
    "forms": [],
    "lessons": [1, 3, 4],
    "senses": [{"translations": ["Ана"], "context": "Женское личное имя."}]
  },
  {
    "id": "belorusija",
    "lemma": "Belorusija",
    "partOfSpeech": "географическое название",
    "pronunciation": {"text": "белорУсийа", "status": "verified", "sources": ["https://en.wiktionary.org/wiki/Belorusija#Serbo-Croatian"]},
    "forms": ["Belorusiji"],
    "lessons": [3],
    "senses": [{"translations": ["Беларусь"]}],
    "grammar": "Belorusiji — местный падеж, u Belorusiji «в Беларуси»."
  },
  {
    "id": "beograd",
    "lemma": "Beograd",
    "partOfSpeech": "географическое название",
    "pronunciation": {"text": "бЕоград", "status": "verified", "sources": ["https://en.wiktionary.org/wiki/Beograd#Serbo-Croatian"]},
    "forms": ["Beogradu"],
    "lessons": [3, 4],
    "senses": [{"translations": ["Белград"]}],
    "grammar": "У названия есть варианты бЕоград и беОград. Местный падеж — Beogradu. В сочетании Univerzitet u Beogradu дан вариант беОграду."
  },
  {
    "id": "biti",
    "lemma": "biti",
    "partOfSpeech": "глагол",
    "pronunciation": {"text": "бИти", "status": "verified", "sources": ["https://govoridictionaries.com/sr-en/biti", "https://digitalna.ff.uns.ac.rs/sites/default/files/db/books/Fonetika%20i%20fonologija.pdf", "https://en.wiktionary.org/wiki/nisam#Serbo-Croatian"]},
    "forms": ["sam", "si", "je", "smo", "ste", "su", "jesam", "jesi", "jeste", "jesmo", "jesu", "nisam", "nisi", "nije", "nismo", "niste", "nisu", "jest"],
    "lessons": [1, 2, 3, 4],
    "senses": [{"translations": ["быть", "являться"], "context": "В сербском нужна связка и там, где по-русски её опускают.", "example": {"sr": "Ja sam student.", "ru": "Я студент."}}, {"translations": ["находиться"], "context": "Для указания места.", "example": {"sr": "Mi smo ovde.", "ru": "Мы здесь."}}],
    "grammar": "Настоящее время по лицам (ja, ti, on/ona/ono, mi, vi, oni/one/ona). Краткие безударные формы — sam, si, je, smo, ste, su. Полные — jesam, jesi, jeste, jesmo, jeste, jesu. Отрицательные — nisam, nisi, nije, nismo, niste, nisu. Jest — вариант полной формы jeste в третьем лице единственного числа."
  },
  {
    "id": "bojati-se",
    "lemma": "bojati se",
    "partOfSpeech": "глагол",
    "pronunciation": {"text": "бОйати се", "status": "verified", "sources": ["https://govoridictionaries.com/sr-en/bojati"]},
    "forms": ["bojim", "bojim se"],
    "lessons": [1, 3],
    "senses": [{"translations": ["бояться"], "example": {"sr": "Ne bojim se.", "ru": "Я не боюсь."}}],
    "grammar": "Возвратный глагол. Bojim — 1-е лицо единственного числа, употребляется с se."
  },
  {
    "id": "brat",
    "lemma": "brat",
    "partOfSpeech": "существительное, м. р.",
    "pronunciation": {"text": "брАт", "status": "verified", "sources": ["https://govoridictionaries.com/sr-en/brat"]},
    "forms": ["braća"],
    "lessons": [2, 4],
    "senses": [{"translations": ["брат", "братья"]}],
    "grammar": "Собирательная форма в значении множественного числа — braća."
  },
  {
    "id": "carinik",
    "lemma": "carinik",
    "partOfSpeech": "существительное, м. р.",
    "pronunciation": {"text": "цАриник", "status": "verified", "sources": ["https://govoridictionaries.com/sr-en/carinik"]},
    "forms": ["carinici"],
    "lessons": [2, 3, 4],
    "senses": [{"translations": ["таможенник"], "context": "Проверяет товары. Паспорта на границе обычно проверяет granični policajac.", "example": {"sr": "Ovo je carinik.", "ru": "Это таможенник."}}],
    "grammar": "Именительный множественного числа — carinici."
  },
  {
    "id": "da",
    "lemma": "da",
    "partOfSpeech": "частица",
    "pronunciation": {"text": "дА", "status": "verified", "sources": ["https://govoridictionaries.com/sr-en/da"]},
    "forms": [],
    "lessons": [1, 2, 3, 4],
    "senses": [{"translations": ["да"], "context": "Утвердительный ответ. В начале вопроса da li служит для образования вопроса.", "example": {"sr": "Da, jesam.", "ru": "Да."}}]
  },
  {
    "id": "da-li",
    "lemma": "da li",
    "partOfSpeech": "устойчивое выражение",
    "pronunciation": {"text": "да ли (безударно)", "status": "components", "sources": ["https://govoridictionaries.com/sr-en/da", "https://govoridictionaries.com/sr-en/li"]},
    "forms": [],
    "lessons": [1, 2, 3, 4],
    "senses": [{"translations": ["ли"], "context": "В начале общего вопроса. По-русски обычно достаточно вопросительной интонации.", "example": {"sr": "Da li si gladna?", "ru": "Ты голодна?"}}]
  },
  {
    "id": "dan",
    "lemma": "dan",
    "partOfSpeech": "существительное, м. р.",
    "pronunciation": {"text": "дАн", "status": "verified", "sources": ["https://govoridictionaries.com/sr-en/dan"]},
    "forms": ["dani"],
    "lessons": [3, 4],
    "senses": [{"translations": ["день"]}],
    "grammar": "Именительный множественного числа — dani."
  },
  {
    "id": "do",
    "lemma": "do",
    "partOfSpeech": "предлог",
    "pronunciation": {"text": "до (обычно безударно)", "status": "verified", "sources": ["https://govoridictionaries.com/sr-en/do"]},
    "forms": [],
    "lessons": [],
    "senses": [{"translations": ["до"], "example": {"sr": "Do Beograda.", "ru": "До Белграда."}}],
    "grammar": "Управляет родительным падежом."
  },
  {
    "id": "do-viđenja",
    "lemma": "doviđenja",
    "partOfSpeech": "устойчивое выражение",
    "pronunciation": {"text": "довиджЕня", "status": "verified", "sources": ["https://en.wiktionary.org/wiki/dovi%C4%91enja#Serbo-Croatian", "https://srpskipravopis.com/kako-se-pise/do-vidjenja-ili-dovidjenja"]},
    "forms": [],
    "lessons": [3],
    "senses": [{"translations": ["до свидания"], "context": "Вежливое прощание. Неформально — ćao или zdravo."}]
  },
  {
    "id": "dobar",
    "lemma": "dobar",
    "partOfSpeech": "прилагательное",
    "pronunciation": {"text": "дОбар", "status": "verified", "sources": ["https://govoridictionaries.com/sr-en/dobar"]},
    "forms": ["dobra", "dobro", "dobri"],
    "lessons": [3, 4],
    "senses": [{"translations": ["хороший", "добрый"], "example": {"sr": "Dobra knjiga.", "ru": "Хорошая книга."}}],
    "grammar": "Dobar — мужской род, dobra — женский, dobro — средний. Dobri — мужской род во множественном числе."
  },
  {
    "id": "dobar-dan",
    "lemma": "dobar dan",
    "partOfSpeech": "устойчивое выражение",
    "pronunciation": {"text": "дОбар дАн", "status": "components", "sources": ["https://govoridictionaries.com/sr-en/dobar", "https://govoridictionaries.com/sr-en/dan"]},
    "forms": [],
    "lessons": [3],
    "senses": [{"translations": ["добрый день"], "context": "Подходит для вежливого приветствия."}]
  },
  {
    "id": "dobro",
    "lemma": "dobro",
    "partOfSpeech": "наречие",
    "pronunciation": {"text": "дОбро", "status": "verified", "sources": ["https://govoridictionaries.com/sr-en/dobro"]},
    "forms": [],
    "lessons": [1, 3],
    "senses": [{"translations": ["хорошо"], "context": "Наречие о состоянии или способе действия. В dobro jutro это форма прилагательного dobar.", "example": {"sr": "Dobro sam.", "ru": "У меня всё хорошо."}}]
  },
  {
    "id": "dobro-došli",
    "lemma": "dobro došli",
    "partOfSpeech": "устойчивое выражение",
    "pronunciation": {"text": "дОбро дОшли", "status": "pending", "sources": ["https://govoridictionaries.com/sr-en/dobro", "https://govoridictionaries.com/sr-en/do%C4%87i"]},
    "forms": ["dobro došao", "dobro došla", "dobro došle"],
    "lessons": [3, 4],
    "senses": [{"translations": ["добро пожаловать"], "context": "Приветствие при встрече гостей."}],
    "grammar": "Dobro došao — одному мужчине на ты, dobro došla — одной женщине на ты, dobro došli — на вы или к смешанной либо мужской группе, dobro došle — группе женщин."
  },
  {
    "id": "dobro-jutro",
    "lemma": "dobro jutro",
    "partOfSpeech": "устойчивое выражение",
    "pronunciation": {"text": "дОбро Ютро", "status": "components", "sources": ["https://govoridictionaries.com/sr-en/dobar", "https://govoridictionaries.com/sr-en/jutro"]},
    "forms": [],
    "lessons": [3, 4],
    "senses": [{"translations": ["доброе утро"]}]
  },
  {
    "id": "dobro-veče",
    "lemma": "dobro veče",
    "partOfSpeech": "устойчивое выражение",
    "pronunciation": {"text": "дОбро вЕче", "status": "components", "sources": ["https://govoridictionaries.com/sr-en/dobar", "https://en.wiktionary.org/wiki/ve%C4%8De#Serbo-Croatian"]},
    "forms": [],
    "lessons": [3],
    "senses": [{"translations": ["добрый вечер"]}]
  },
  {
    "id": "dom",
    "lemma": "dom",
    "partOfSpeech": "существительное, м. р.",
    "pronunciation": {"text": "дОм", "status": "verified", "sources": ["https://govoridictionaries.com/sr-en/dom"]},
    "forms": [],
    "lessons": [2],
    "senses": [{"translations": ["дом", "родной дом", "домашний очаг"], "context": "Место, которое считаешь родным. О частном доме как здании чаще kuća.", "example": {"sr": "Moj dom je u Srbiji.", "ru": "Мой дом в Сербии."}}, {"translations": ["учреждение"], "context": "Часть названий учреждений и мест проживания.", "example": {"sr": "Dom kulture.", "ru": "Дом культуры."}}]
  },
  {
    "id": "dom-kulture",
    "lemma": "dom kulture",
    "partOfSpeech": "устойчивое выражение",
    "pronunciation": {"text": "дОм культУре", "status": "components", "sources": ["https://govoridictionaries.com/sr-en/dom", "https://govoridictionaries.com/sr-en/kultura"]},
    "forms": [],
    "lessons": [2],
    "senses": [{"translations": ["дом культуры"]}]
  },
  {
    "id": "dom-zdravlja",
    "lemma": "dom zdravlja",
    "partOfSpeech": "устойчивое выражение",
    "pronunciation": {"text": "дОм здрАвльа", "status": "components", "sources": ["https://govoridictionaries.com/sr-en/dom", "https://en.wiktionary.org/wiki/zdravlje#Serbo-Croatian"]},
    "forms": [],
    "lessons": [2],
    "senses": [{"translations": ["поликлиника", "центр первичной медицинской помощи"]}]
  },
  {
    "id": "doći",
    "lemma": "doći",
    "partOfSpeech": "глагол",
    "pronunciation": {"text": "дОчи", "status": "verified", "sources": ["https://govoridictionaries.com/sr-en/do%C4%87i"]},
    "forms": ["došao", "došla", "došli", "došle"],
    "lessons": [3, 4],
    "senses": [{"translations": ["прийти", "приехать"]}],
    "grammar": "Причастия прошедшего времени: došao — мужской род ед. числа, došla — женский, došli — мужской или смешанный род мн. числа, došle — женский мн. числа."
  },
  {
    "id": "drug",
    "lemma": "drug",
    "partOfSpeech": "существительное, м. р.",
    "pronunciation": {"text": "дрУг", "status": "verified", "sources": ["https://govoridictionaries.com/sr-en/drug"]},
    "forms": ["drugovi", "druga"],
    "lessons": [2, 4],
    "senses": [{"translations": ["друг", "товарищ", "друзья"], "context": "Часто звучит в неформальном общении, особенно среди детей и молодёжи. Также употребляется prijatelj.", "example": {"sr": "Ovo je moj drug.", "ru": "Это мой друг."}}],
    "grammar": "Именительный множественного числа — drugovi. Druga — родительный ед. числа в mog druga."
  },
  {
    "id": "drugarica",
    "lemma": "drugarica",
    "partOfSpeech": "существительное, ж. р.",
    "pronunciation": {"text": "дрУгарица", "status": "verified", "sources": ["https://en.wiktionary.org/wiki/drugarica#Serbo-Croatian"]},
    "forms": ["drugarice"],
    "lessons": [2, 3, 4],
    "senses": [{"translations": ["подруга", "приятельница", "подруги"], "context": "Часто звучит в неформальном общении. Prijateljica подходит и для более нейтрального представления.", "example": {"sr": "Ovo je moja drugarica.", "ru": "Это моя подруга."}}],
    "grammar": "Именительный множественного числа — drugarice."
  },
  {
    "id": "drugi",
    "lemma": "drugi",
    "partOfSpeech": "порядковое числительное",
    "pronunciation": {"text": "дрУги", "status": "verified", "sources": ["https://govoridictionaries.com/sr-en/drugi"]},
    "forms": ["druga"],
    "lessons": [2, 3],
    "senses": [{"translations": ["второй"], "context": "Порядок по счёту.", "example": {"sr": "Druga lekcija.", "ru": "Второй урок."}}, {"translations": ["другой"], "context": "Отличный от уже упомянутого.", "example": {"sr": "Drugi pasoš.", "ru": "Другой паспорт."}}],
    "grammar": "Drugi — мужской род, druga — женский."
  },
  {
    "id": "gde",
    "lemma": "gde",
    "partOfSpeech": "наречие",
    "pronunciation": {"text": "гдЕ", "status": "verified", "sources": ["https://govoridictionaries.com/sr-en/gde"]},
    "forms": [],
    "lessons": [1, 4],
    "senses": [{"translations": ["где"], "context": "Вопрос о месте.", "example": {"sr": "Gde si?", "ru": "Где ты?"}}]
  },
  {
    "id": "gladan",
    "lemma": "gladan",
    "partOfSpeech": "прилагательное",
    "pronunciation": {"text": "глАдан", "status": "verified", "sources": ["https://govoridictionaries.com/sr-en/gladan"]},
    "forms": ["gladna"],
    "lessons": [1],
    "senses": [{"translations": ["голодный"]}],
    "grammar": "Gladan — мужской род, gladna — женский."
  },
  {
    "id": "glagol",
    "lemma": "glagol",
    "partOfSpeech": "существительное, м. р.",
    "pronunciation": {"text": "глАгол", "status": "verified", "sources": ["https://en.wiktionary.org/wiki/glagol#Serbo-Croatian"]},
    "forms": ["glagoli"],
    "lessons": [1],
    "senses": [{"translations": ["глагол"]}],
    "grammar": "Glagoli — именительный падеж множественного числа."
  },
  {
    "id": "gospodin",
    "lemma": "gospodin",
    "partOfSpeech": "существительное, м. р.",
    "pronunciation": {"text": "госпОдин", "status": "verified", "sources": ["https://raskovnik.org/reci/%D0%B3%D0%BE%D1%81%D0%BF%D0%BE%D0%B4%D0%B8%D0%BD"]},
    "forms": ["gospodine", "gospoda"],
    "lessons": [2, 3, 4],
    "senses": [{"translations": ["господин"], "example": {"sr": "Gospodine, molim vas, pasoš.", "ru": "Господин, ваш паспорт, пожалуйста."}}],
    "grammar": "Gospodine — звательный падеж. Собирательная форма в значении множественного числа — gospoda."
  },
  {
    "id": "gospođa",
    "lemma": "gospođa",
    "partOfSpeech": "существительное, ж. р.",
    "pronunciation": {"text": "гОсподжа", "status": "verified", "sources": ["https://en.wiktionary.org/wiki/gospo%C4%91a#Serbo-Croatian"]},
    "forms": ["gospođo"],
    "lessons": [2, 3],
    "senses": [{"translations": ["госпожа"], "context": "Вежливое обращение к взрослой женщине независимо от семейного положения.", "example": {"sr": "Dobar dan, gospođo.", "ru": "Добрый день."}}],
    "grammar": "Gospođo — звательный падеж."
  },
  {
    "id": "gospođica",
    "lemma": "gospođica",
    "partOfSpeech": "существительное, ж. р.",
    "pronunciation": {"text": "гОсподжица", "status": "verified", "sources": ["https://en.wiktionary.org/wiki/gospo%C4%91ica#Serbo-Croatian"]},
    "forms": [],
    "lessons": [2],
    "senses": [{"translations": ["барышня", "мисс"], "context": "Традиционно о молодой или незамужней женщине. Для обращения к незнакомой взрослой женщине обычно подходит gospođo.", "example": {"sr": "Gospođice, izvolite!", "ru": "Мисс, пожалуйста, проходите!"}}]
  },
  {
    "id": "grafitna-olovka",
    "lemma": "grafitna olovka",
    "partOfSpeech": "устойчивое выражение",
    "pronunciation": {"text": "грАфитна Оловка", "status": "components", "sources": ["https://hjp.znanje.hr/index.php?id=fV9mXRU%3D&show=search_by_id", "https://en.wiktionary.org/wiki/olovka#Serbo-Croatian"]},
    "forms": [],
    "lessons": [2],
    "senses": [{"translations": ["простой карандаш", "графитовый карандаш"]}]
  },
  {
    "id": "grafitni",
    "lemma": "grafitni",
    "partOfSpeech": "прилагательное",
    "pronunciation": {"text": "грАфитни", "status": "verified", "sources": ["https://hjp.znanje.hr/index.php?id=fV9mXRU%3D&show=search_by_id"]},
    "forms": ["grafitna"],
    "lessons": [2],
    "senses": [{"translations": ["графитовый"], "example": {"sr": "Grafitna olovka.", "ru": "Простой карандаш."}}],
    "grammar": "Grafitna — женский род."
  },
  {
    "id": "granični",
    "lemma": "granični",
    "partOfSpeech": "прилагательное",
    "pronunciation": {"text": "грАнични", "status": "verified", "sources": ["https://hjp.znanje.hr/index.php?id=fV9nXxI%3D&show=search_by_id"]},
    "forms": [],
    "lessons": [3],
    "senses": [{"translations": ["пограничный"]}]
  },
  {
    "id": "granični-policajac",
    "lemma": "granični policajac",
    "partOfSpeech": "устойчивое выражение",
    "pronunciation": {"text": "грАнични полицАйац", "status": "components", "sources": ["https://hjp.znanje.hr/index.php?id=fV9nXxI%3D&show=search_by_id", "https://en.wiktionary.org/wiki/policajac#Serbo-Croatian"]},
    "forms": [],
    "lessons": [3],
    "senses": [{"translations": ["пограничник", "сотрудник пограничной полиции"], "context": "На границе проверяет документы, carinik проверяет товары."}]
  },
  {
    "id": "hemijska-olovka",
    "lemma": "hemijska olovka",
    "partOfSpeech": "устойчивое выражение",
    "pronunciation": {"text": "хЕмийска Оловка", "status": "components", "sources": ["https://en.wiktionary.org/wiki/hemijski#Serbo-Croatian", "https://en.wiktionary.org/wiki/olovka#Serbo-Croatian"]},
    "forms": [],
    "lessons": [2],
    "senses": [{"translations": ["шариковая ручка", "ручка"]}]
  },
  {
    "id": "hemijski",
    "lemma": "hemijski",
    "partOfSpeech": "прилагательное",
    "pronunciation": {"text": "хЕмийски", "status": "verified", "sources": ["https://en.wiktionary.org/wiki/hemijski#Serbo-Croatian"]},
    "forms": ["hemijska"],
    "lessons": [2],
    "senses": [{"translations": ["химический"], "example": {"sr": "Hemijska olovka.", "ru": "Шариковая ручка."}}],
    "grammar": "Hemijska — женский род."
  },
  {
    "id": "hvala",
    "lemma": "hvala",
    "partOfSpeech": "междометие",
    "pronunciation": {"text": "хвАла", "status": "verified", "sources": ["https://govoridictionaries.com/sr-en/hvala"]},
    "forms": [],
    "lessons": [1, 3],
    "senses": [{"translations": ["спасибо", "благодарю"], "context": "Формула благодарности.", "example": {"sr": "Dobro sam, hvala.", "ru": "Хорошо, спасибо."}}]
  },
  {
    "id": "i",
    "lemma": "i",
    "partOfSpeech": "союз",
    "pronunciation": {"text": "и (обычно безударно)", "status": "verified", "sources": ["https://govoridictionaries.com/sr-en/i"]},
    "forms": [],
    "lessons": [1, 3, 4],
    "senses": [{"translations": ["и"], "context": "Соединяет слова или высказывания.", "example": {"sr": "Ana i Marko.", "ru": "Ана и Марко."}}, {"translations": ["тоже", "также"], "context": "Подчёркивает, что сказанное относится и к говорящему или другому предмету.", "example": {"sr": "I ja sam dobro.", "ru": "У меня тоже всё хорошо."}}]
  },
  {
    "id": "imati",
    "lemma": "imati",
    "partOfSpeech": "глагол",
    "pronunciation": {"text": "Имати", "status": "verified", "sources": ["https://govoridictionaries.com/sr-en/imati"]},
    "forms": ["imam"],
    "lessons": [1, 2],
    "senses": [{"translations": ["иметь"], "context": "По-русски часто переводится оборотом «у меня есть».", "example": {"sr": "Imam kuću.", "ru": "У меня есть дом."}}],
    "grammar": "Imam — 1-е лицо ед. числа настоящего времени."
  },
  {
    "id": "ime",
    "lemma": "ime",
    "partOfSpeech": "существительное, ср. р.",
    "pronunciation": {"text": "Име", "status": "verified", "sources": ["https://govoridictionaries.com/sr-en/ime"]},
    "forms": ["imena"],
    "lessons": [1, 2, 4],
    "senses": [{"translations": ["имя", "имена"]}],
    "grammar": "Именительный множественного числа — imena."
  },
  {
    "id": "imenica",
    "lemma": "imenica",
    "partOfSpeech": "существительное, ж. р.",
    "pronunciation": {"text": "Именица", "status": "verified", "sources": ["https://govoridictionaries.com/sr-en/imenica"]},
    "forms": [],
    "lessons": [2],
    "senses": [{"translations": ["существительное", "имя существительное"]}],
    "grammar": "Форма imenica в rod imenica — родительный падеж мн. числа, по написанию совпадает с именительным ед. числа."
  },
  {
    "id": "inženjer",
    "lemma": "inženjer",
    "partOfSpeech": "существительное, м. р.",
    "pronunciation": {"text": "инжЕньер", "status": "verified", "sources": ["https://en.wiktionary.org/wiki/in%C5%BEenjer#Serbo-Croatian"]},
    "forms": [],
    "lessons": [2, 3],
    "senses": [{"translations": ["инженер"]}]
  },
  {
    "id": "izraz",
    "lemma": "izraz",
    "partOfSpeech": "существительное, м. р.",
    "pronunciation": {"text": "Израз", "status": "verified", "sources": ["https://en.wiktionary.org/wiki/izraz#Serbo-Croatian"]},
    "forms": ["izrazi"],
    "lessons": [3],
    "senses": [{"translations": ["выражение"]}],
    "grammar": "Izrazi — именительный падеж мн. числа."
  },
  {
    "id": "izviniti-se",
    "lemma": "izviniti se",
    "partOfSpeech": "глагол",
    "pronunciation": {"text": "извИнити се", "status": "verified", "sources": ["https://govoridictionaries.com/sr-en/izviniti"]},
    "forms": ["izvini", "izvinite"],
    "lessons": [3, 4],
    "senses": [{"translations": ["извиняться", "извиниться"]}, {"translations": ["извини", "извините"], "context": "Вежливая формула извинения или привлечения внимания.", "example": {"sr": "O, izvinite, molim vas.", "ru": "О, извините, пожалуйста."}}],
    "grammar": "Izvini — повелительная форма на ты, izvinite — на вы. В формуле извинения употребляются без se."
  },
  {
    "id": "izvoleti",
    "lemma": "izvoleti",
    "partOfSpeech": "глагол",
    "pronunciation": {"text": "извОлети", "status": "verified", "sources": ["https://govoridictionaries.com/sr-en/izvoleti", "https://govoridictionaries.com/sr-en/izvolite"]},
    "forms": ["izvoli", "izvolite"],
    "lessons": [3, 4],
    "senses": [{"translations": ["изволить"]}, {"translations": ["вот, пожалуйста"], "context": "При передаче предмета, приглашении войти или предложении воспользоваться чем-то.", "example": {"sr": "Izvolite!", "ru": "Вот, пожалуйста!"}}, {"translations": ["проходите"], "context": "У двери приглашает войти.", "example": {"sr": "Izvolite, uđite!", "ru": "Проходите, пожалуйста!"}}],
    "grammar": "Izvoli — повелительная форма на ты, izvolite — на вы."
  },
  {
    "id": "ići",
    "lemma": "ići",
    "partOfSpeech": "глагол",
    "pronunciation": {"text": "Ичи", "status": "verified", "sources": ["https://govoridictionaries.com/sr-en/i%C4%87i"]},
    "forms": ["idem"],
    "lessons": [2, 4],
    "senses": [{"translations": ["идти", "ехать"], "example": {"sr": "Idem kući.", "ru": "Я иду домой."}}],
    "grammar": "Idem — 1-е лицо ед. числа настоящего времени."
  },
  {
    "id": "ja",
    "lemma": "ja",
    "partOfSpeech": "местоимение",
    "pronunciation": {"text": "йА", "status": "verified", "sources": ["https://govoridictionaries.com/sr-en/ja"]},
    "forms": ["mi"],
    "lessons": [1, 2, 3, 4],
    "senses": [{"translations": ["я"]}, {"translations": ["мне"], "context": "В Ime mi je Ana форма mi значит «мне». Местоимение mi «мы» — отдельная словарная форма.", "example": {"sr": "Ime mi je Ana.", "ru": "Меня зовут Ана."}}],
    "grammar": "Ja — именительный падеж, mi — безударная форма дательного падежа ед. числа."
  },
  {
    "id": "je-li",
    "lemma": "je li",
    "partOfSpeech": "устойчивое выражение",
    "pronunciation": {"text": "йе ли (безударно)", "status": "components", "sources": ["https://govoridictionaries.com/sr-en/biti", "https://digitalna.ff.uns.ac.rs/sites/default/files/db/books/Fonetika%20i%20fonologija.pdf", "https://en.wiktionary.org/wiki/nisam#Serbo-Croatian", "https://govoridictionaries.com/sr-en/li"]},
    "forms": [],
    "lessons": [1, 2, 4],
    "senses": [{"translations": ["ли"], "context": "Частый вариант вопроса с biti в 3-м лице ед. числа.", "example": {"sr": "Je li ovo tvoj pasoš?", "ru": "Это твой паспорт?"}}]
  },
  {
    "id": "jedan",
    "lemma": "jedan",
    "partOfSpeech": "числительное",
    "pronunciation": {"text": "йЕдан", "status": "verified", "sources": ["https://govoridictionaries.com/sr-en/jedan"]},
    "forms": [],
    "lessons": [2],
    "senses": [{"translations": ["один"], "example": {"sr": "Jedan sat.", "ru": "Один час."}}],
    "grammar": "Согласуется с существительным."
  },
  {
    "id": "jezik",
    "lemma": "jezik",
    "partOfSpeech": "существительное, м. р.",
    "pronunciation": {"text": "йЕзик", "status": "verified", "sources": ["https://govoridictionaries.com/sr-en/jezik"]},
    "forms": ["jezika", "jezici", "jezike"],
    "lessons": [2, 4],
    "senses": [{"translations": ["язык"], "context": "В данном контексте — язык общения.", "example": {"sr": "Čas srpskog jezika.", "ru": "Урок сербского языка."}}],
    "grammar": "Jezika — родительный падеж ед. числа. Именительный множественного числа — jezici. Jezike — винительный множественного числа."
  },
  {
    "id": "jutro",
    "lemma": "jutro",
    "partOfSpeech": "существительное, ср. р.",
    "pronunciation": {"text": "Ютро", "status": "verified", "sources": ["https://govoridictionaries.com/sr-en/jutro"]},
    "forms": ["jutra"],
    "lessons": [2, 3, 4],
    "senses": [{"translations": ["утро"]}],
    "grammar": "Именительный множественного числа — jutra."
  },
  {
    "id": "kako",
    "lemma": "kako",
    "partOfSpeech": "наречие",
    "pronunciation": {"text": "кАко", "status": "verified", "sources": ["https://govoridictionaries.com/sr-en/kako"]},
    "forms": [],
    "lessons": [1, 3, 4],
    "senses": [{"translations": ["как"]}]
  },
  {
    "id": "kako-se-zoveš",
    "lemma": "kako se zoveš",
    "partOfSpeech": "устойчивое выражение",
    "pronunciation": {"text": "кАко се зОвеш", "status": "components", "sources": ["https://govoridictionaries.com/sr-en/kako", "https://govoridictionaries.com/sr-en/se", "https://en.wiktionary.org/wiki/zoveš#Serbo-Croatian"]},
    "forms": [],
    "lessons": [1, 3, 4],
    "senses": [{"translations": ["как тебя зовут?"], "context": "Обращение на ты к одному человеку.", "example": {"sr": "Kako se zoveš? — Zovem se Ana.", "ru": "Как тебя зовут? — Меня зовут Ана."}}],
    "grammar": "Zoveš — второе лицо единственного числа. Вежливо или к группе — Kako se zovete?"
  },
  {
    "id": "kako-si",
    "lemma": "kako si",
    "partOfSpeech": "устойчивое выражение",
    "pronunciation": {"text": "кАко си", "status": "components", "sources": ["https://govoridictionaries.com/sr-en/kako", "https://govoridictionaries.com/sr-en/biti", "https://digitalna.ff.uns.ac.rs/sites/default/files/db/books/Fonetika%20i%20fonologija.pdf", "https://en.wiktionary.org/wiki/nisam#Serbo-Croatian"]},
    "forms": ["Kako ste"],
    "lessons": [1, 3],
    "senses": [{"translations": ["как ты?", "как дела?"], "example": {"sr": "Kako si? — Dobro sam, hvala.", "ru": "Как ты? — Хорошо, спасибо."}}],
    "grammar": "Kako ste — вежливо на вы или к группе."
  },
  {
    "id": "knjiga",
    "lemma": "knjiga",
    "partOfSpeech": "существительное, ж. р.",
    "pronunciation": {"text": "кньИга", "status": "verified", "sources": ["https://govoridictionaries.com/sr-en/knjiga"]},
    "forms": ["knjige"],
    "lessons": [2, 3, 4],
    "senses": [{"translations": ["книга", "книги"]}],
    "grammar": "Именительный множественного числа — knjige."
  },
  {
    "id": "ko",
    "lemma": "ko",
    "partOfSpeech": "местоимение",
    "pronunciation": {"text": "кО", "status": "verified", "sources": ["https://govoridictionaries.com/sr-en/ko"]},
    "forms": [],
    "lessons": [1, 4],
    "senses": [{"translations": ["кто"]}]
  },
  {
    "id": "kod",
    "lemma": "kod",
    "partOfSpeech": "предлог",
    "pronunciation": {"text": "код (обычно безударно)", "status": "verified", "sources": ["https://govoridictionaries.com/sr-en/kod"]},
    "forms": [],
    "lessons": [1, 2, 4],
    "senses": [{"translations": ["у"], "context": "В сочетании kod kuće переводится как «дома».", "example": {"sr": "Ti si kod kuće.", "ru": "Ты дома."}}],
    "grammar": "Управляет родительным падежом."
  },
  {
    "id": "kod-kuće",
    "lemma": "kod kuće",
    "partOfSpeech": "устойчивое выражение",
    "pronunciation": {"text": "код кУче", "status": "components", "sources": ["https://govoridictionaries.com/sr-en/kod", "https://en.wiktionary.org/wiki/ku%C4%87a#Serbo-Croatian"]},
    "forms": [],
    "lessons": [1, 2, 4],
    "senses": [{"translations": ["дома", "у себя дома"], "context": "Когда человек уже дома. О направлении — kući.", "example": {"sr": "Kod kuće sam.", "ru": "Я дома."}}],
    "grammar": "Kod требует родительного падежа, поэтому kuće."
  },
  {
    "id": "kultura",
    "lemma": "kultura",
    "partOfSpeech": "существительное, ж. р.",
    "pronunciation": {"text": "культУра", "status": "verified", "sources": ["https://govoridictionaries.com/sr-en/kultura"]},
    "forms": ["kulture"],
    "lessons": [2],
    "senses": [{"translations": ["культура"], "example": {"sr": "Dom kulture.", "ru": "Дом культуры."}}],
    "grammar": "Kulture — родительный падеж ед. числа."
  },
  {
    "id": "kuća",
    "lemma": "kuća",
    "partOfSpeech": "существительное, ж. р.",
    "pronunciation": {"text": "кУча", "status": "verified", "sources": ["https://en.wiktionary.org/wiki/ku%C4%87a#Serbo-Croatian"]},
    "forms": ["kuće", "kuću", "kući"],
    "lessons": [1, 2, 4],
    "senses": [{"translations": ["дом", "жилище"], "context": "Дом как здание или место, где живут. Dom может подчёркивать родное место.", "example": {"sr": "Ovo je moja kuća.", "ru": "Это мой дом."}}, {"translations": ["дома"], "context": "Дома́ — несколько зданий. Если человек до́ма, говорят kod kuće.", "example": {"sr": "Ovo su naše kuće.", "ru": "Это наши дома."}}],
    "grammar": "Kuće — родительный ед. числа в kod kuće, kuću — винительный в imam kuću, kući — форма дательного/местного, а в idem kući употребляется как наречие направления. Именительный множественного числа — kuće."
  },
  {
    "id": "kući",
    "lemma": "kući",
    "partOfSpeech": "наречие",
    "pronunciation": {"text": "кУчи", "status": "verified", "sources": ["https://en.wiktionary.org/wiki/ku%C4%87i#Serbo-Croatian"]},
    "forms": [],
    "lessons": [2],
    "senses": [{"translations": ["домой"], "context": "Направление движения. «Дома», о местонахождении, — kod kuće.", "example": {"sr": "Idem kući.", "ru": "Я иду домой."}}]
  },
  {
    "id": "lekar",
    "lemma": "lekar",
    "partOfSpeech": "существительное, м. р.",
    "pronunciation": {"text": "лЕкар", "status": "verified", "sources": ["https://govoridictionaries.com/sr-en/lekar"]},
    "forms": ["lekari"],
    "lessons": [1, 2, 3, 4],
    "senses": [{"translations": ["врач", "доктор", "врачи"], "context": "В курсе употребляется и о женщине. Возможна форма lekarka.", "example": {"sr": "Ona je lekar.", "ru": "Она врач."}}],
    "grammar": "Именительный множественного числа — lekari."
  },
  {
    "id": "lekarka",
    "lemma": "lekarka",
    "partOfSpeech": "существительное, ж. р.",
    "pronunciation": {"text": "лЕкарка", "status": "pending", "sources": []},
    "forms": ["lekarke"],
    "lessons": [3, 4],
    "senses": [{"translations": ["врач", "доктор", "врачи"], "context": "Форма женского рода по отношению к lekar.", "example": {"sr": "Ona je lekarka.", "ru": "Она врач."}}],
    "grammar": "Именительный множественного числа — lekarke."
  },
  {
    "id": "lekcija",
    "lemma": "lekcija",
    "partOfSpeech": "существительное, ж. р.",
    "pronunciation": {"text": "лЕкцийа", "status": "verified", "sources": ["https://govoridictionaries.com/sr-en/lekcija"]},
    "forms": [],
    "lessons": [2],
    "senses": [{"translations": ["урок"], "context": "Раздел учебника или курса. Занятие с преподавателем — čas.", "example": {"sr": "Druga lekcija.", "ru": "Второй урок."}}]
  },
  {
    "id": "li",
    "lemma": "li",
    "partOfSpeech": "частица",
    "pronunciation": {"text": "ли (безударно)", "status": "verified", "sources": ["https://govoridictionaries.com/sr-en/li"]},
    "forms": [],
    "lessons": [1, 2, 3, 4],
    "senses": [{"translations": ["ли"], "context": "Безударная вопросительная частица. Часто по-русски передаётся одной вопросительной интонацией.", "example": {"sr": "Jesi li umorna?", "ru": "Ты устала?"}}]
  },
  {
    "id": "loše",
    "lemma": "loše",
    "partOfSpeech": "наречие",
    "pronunciation": {"text": "лОше", "status": "verified", "sources": ["https://govoridictionaries.com/sr-en/lo%C5%A1e"]},
    "forms": [],
    "lessons": [1],
    "senses": [{"translations": ["плохо"]}]
  },
  {
    "id": "marko",
    "lemma": "Marko",
    "partOfSpeech": "имя собственное",
    "pronunciation": {"text": "мАрко", "status": "verified", "sources": ["https://en.wiktionary.org/wiki/Marko#Serbo-Croatian"]},
    "forms": [],
    "lessons": [1, 2, 3, 4],
    "senses": [{"translations": ["Марко"], "context": "Мужское личное имя."}],
    "grammar": "В именительном и звательном падежах здесь Marko."
  },
  {
    "id": "mi",
    "lemma": "mi",
    "partOfSpeech": "местоимение",
    "pronunciation": {"text": "мИ", "status": "verified", "sources": ["https://govoridictionaries.com/sr-en/mi"]},
    "forms": [],
    "lessons": [1, 2, 3, 4],
    "senses": [{"translations": ["мы"], "context": "Именительная форма множественного числа. Mi «мне» относится к ja.", "example": {"sr": "Mi smo ovde.", "ru": "Мы здесь."}}]
  },
  {
    "id": "moj",
    "lemma": "moj",
    "partOfSpeech": "местоимение",
    "pronunciation": {"text": "мОй", "status": "verified", "sources": ["https://govoridictionaries.com/sr-en/moj"]},
    "forms": ["moja", "moje", "moji", "mog", "mojeg"],
    "lessons": [1, 2, 3, 4],
    "senses": [{"translations": ["мой", "моя", "моё", "мои"]}],
    "grammar": "Moj — мужской род, moja — женский, moje — средний. Согласуется с предметом. Во множественном числе по родам — moji, moje, moja. Mog и mojeg — родительный ед. числа мужского и среднего рода."
  },
  {
    "id": "molim-vas",
    "lemma": "molim vas",
    "partOfSpeech": "устойчивое выражение",
    "pronunciation": {"text": "мОлим вас", "status": "components", "sources": ["https://en.wiktionary.org/wiki/moliti#Serbo-Croatian", "https://govoridictionaries.com/sr-en/vi"]},
    "forms": ["molim te"],
    "lessons": [3],
    "senses": [{"translations": ["пожалуйста", "прошу вас"], "context": "Вежливо просим. При передаче предмета — izvolite.", "example": {"sr": "Molim vas, pasoš.", "ru": "Паспорт, пожалуйста."}}],
    "grammar": "Molim te — обращение на ты (мОлим те)."
  },
  {
    "id": "moliti",
    "lemma": "moliti",
    "partOfSpeech": "глагол",
    "pronunciation": {"text": "мОлити", "status": "verified", "sources": ["https://en.wiktionary.org/wiki/moliti#Serbo-Croatian"]},
    "forms": ["molim"],
    "lessons": [3],
    "senses": [{"translations": ["просить"]}, {"translations": ["пожалуйста"], "context": "Molim само по себе может быть ответом на благодарность. Molim vas и molim te оформляют просьбу.", "example": {"sr": "Hvala! — Molim.", "ru": "Спасибо! — Пожалуйста."}}],
    "grammar": "Molim — 1-е лицо ед. числа настоящего времени."
  },
  {
    "id": "more",
    "lemma": "more",
    "partOfSpeech": "существительное, ср. р.",
    "pronunciation": {"text": "мОре", "status": "verified", "sources": ["https://govoridictionaries.com/sr-en/more"]},
    "forms": ["mora"],
    "lessons": [2, 4],
    "senses": [{"translations": ["море", "моря"]}],
    "grammar": "Именительный множественного числа — mora."
  },
  {
    "id": "muški",
    "lemma": "muški",
    "partOfSpeech": "прилагательное",
    "pronunciation": {"text": "мУшки", "status": "verified", "sources": ["https://en.wiktionary.org/wiki/mu%C5%A1ki#Serbo-Croatian"]},
    "forms": [],
    "lessons": [2],
    "senses": [{"translations": ["мужской"]}]
  },
  {
    "id": "na",
    "lemma": "na",
    "partOfSpeech": "предлог",
    "pronunciation": {"text": "на (обычно безударно)", "status": "verified", "sources": ["https://en.wiktionary.org/wiki/na#Serbo-Croatian"]},
    "forms": [],
    "lessons": [1, 3, 4],
    "senses": [{"translations": ["на"]}],
    "grammar": "В na poslu обозначает место и управляет местным падежом."
  },
  {
    "id": "na-poslu",
    "lemma": "na poslu",
    "partOfSpeech": "устойчивое выражение",
    "pronunciation": {"text": "на пОслу", "status": "components", "sources": ["https://en.wiktionary.org/wiki/na#Serbo-Croatian", "https://en.wiktionary.org/wiki/posao#Serbo-Croatian"]},
    "forms": [],
    "lessons": [1],
    "senses": [{"translations": ["на работе"], "example": {"sr": "Mi smo na poslu.", "ru": "Мы на работе."}}],
    "grammar": "Poslu — местный падеж слова posao."
  },
  {
    "id": "nalivpero",
    "lemma": "nalivpero",
    "partOfSpeech": "существительное, ср. р.",
    "pronunciation": {"text": "нАливперо", "status": "verified", "sources": ["https://hjp.znanje.hr/index.php?id=e1ZkWRE%3D&keyword=nalivpero&show=search_by_id"]},
    "forms": [],
    "lessons": [2],
    "senses": [{"translations": ["перьевая ручка"]}]
  },
  {
    "id": "nastavnik",
    "lemma": "nastavnik",
    "partOfSpeech": "существительное, м. р.",
    "pronunciation": {"text": "нАставник", "status": "verified", "sources": ["https://en.wiktionary.org/wiki/nastavnik#Serbo-Croatian"]},
    "forms": [],
    "lessons": [2],
    "senses": [{"translations": ["учитель", "преподаватель"], "context": "Обычно преподаватель школьного предмета. Učitelj — учитель начальных классов.", "example": {"sr": "On je nastavnik.", "ru": "Он школьный учитель."}}]
  },
  {
    "id": "naš",
    "lemma": "naš",
    "partOfSpeech": "местоимение",
    "pronunciation": {"text": "нАш", "status": "verified", "sources": ["https://govoridictionaries.com/sr-en/na%C5%A1"]},
    "forms": ["naša", "naše", "naši"],
    "lessons": [2, 4],
    "senses": [{"translations": ["наш", "наша", "наше", "наши"]}],
    "grammar": "Naš — мужской род, naša — женский, naše — средний. Во множественном числе по родам — naši, naše, naša."
  },
  {
    "id": "ne",
    "lemma": "ne",
    "partOfSpeech": "частица",
    "pronunciation": {"text": "нЕ (ответ), не (перед глаголом)", "status": "verified", "sources": ["https://govoridictionaries.com/sr-en/ne"]},
    "forms": [],
    "lessons": [1, 2, 3, 4],
    "senses": [{"translations": ["нет"], "context": "Самостоятельный отрицательный ответ.", "example": {"sr": "Ne, nisam.", "ru": "Нет."}}, {"translations": ["не"], "context": "Перед глаголом обычно безударно. Отрицательные формы biti пишутся слитно.", "example": {"sr": "Ne plašim se.", "ru": "Я не боюсь."}}]
  },
  {
    "id": "nema-na-čemu",
    "lemma": "nema na čemu",
    "partOfSpeech": "устойчивое выражение",
    "pronunciation": {"text": "нЕма на чЕму", "status": "components", "sources": ["https://hjp.znanje.hr/index.php?id=f1tuXBI%3D&keyword=%C4%8Demu&show=search_by_id", "https://govoridictionaries.com/sr-en/nemati", "https://en.wiktionary.org/wiki/na#Serbo-Croatian"]},
    "forms": [],
    "lessons": [3],
    "senses": [{"translations": ["не за что", "пожалуйста"], "context": "Ответ на благодарность. Можно также ответить molim.", "example": {"sr": "Hvala! — Nema na čemu.", "ru": "Спасибо! — Не за что."}}]
  },
  {
    "id": "nemati",
    "lemma": "nemati",
    "partOfSpeech": "глагол",
    "pronunciation": {"text": "нЕмати", "status": "verified", "sources": ["https://govoridictionaries.com/sr-en/nemati"]},
    "forms": ["nema"],
    "lessons": [3, 4],
    "senses": [{"translations": ["не иметь"]}, {"translations": ["нет"], "context": "Безличное «нет». В nema na čemu — часть формулы ответа на благодарность.", "example": {"sr": "Nema na čemu.", "ru": "Не за что."}}],
    "grammar": "Nema — 3-е лицо ед. числа, также безличная форма."
  },
  {
    "id": "niš",
    "lemma": "Niš",
    "partOfSpeech": "географическое название",
    "pronunciation": {"text": "нИш", "status": "verified", "sources": ["https://en.wiktionary.org/wiki/Ni%C5%A1#Serbo-Croatian"]},
    "forms": ["Nišu"],
    "lessons": [3],
    "senses": [{"translations": ["Ниш"]}],
    "grammar": "Nišu — местный падеж, u Nišu «в Нише»."
  },
  {
    "id": "njegov",
    "lemma": "njegov",
    "partOfSpeech": "местоимение",
    "pronunciation": {"text": "ньЕгов", "status": "verified", "sources": ["https://govoridictionaries.com/sr-en/njegov"]},
    "forms": ["njegova", "njegovo", "njegovi", "njegove"],
    "lessons": [2, 4],
    "senses": [{"translations": ["его"]}],
    "grammar": "Njegov — мужской род, njegova — женский, njegovo — средний. Род определяется предметом. Во множественном числе по родам — njegovi, njegove, njegova."
  },
  {
    "id": "njen",
    "lemma": "njen",
    "partOfSpeech": "местоимение",
    "pronunciation": {"text": "ньЕн", "status": "verified", "sources": ["https://govoridictionaries.com/sr-en/njen", "https://en.wiktionary.org/wiki/njezin#Serbo-Croatian"]},
    "forms": ["njena", "njeno", "njezin", "njeni", "njene"],
    "lessons": [2, 3, 4],
    "senses": [{"translations": ["её"]}],
    "grammar": "Njen — мужской род, njena — женский, njeno — средний. Njezin — другой вариант мужской формы. Во множественном числе по родам — njeni, njene, njena."
  },
  {
    "id": "njihov",
    "lemma": "njihov",
    "partOfSpeech": "местоимение",
    "pronunciation": {"text": "ньИхов", "status": "verified", "sources": ["https://en.wiktionary.org/wiki/njihov#Serbo-Croatian"]},
    "forms": ["njihova", "njihovo", "njihovi", "njihove"],
    "lessons": [2, 4],
    "senses": [{"translations": ["их"]}],
    "grammar": "Njihov — мужской род, njihova — женский, njihovo — средний. Во множественном числе по родам — njihovi, njihove, njihova."
  },
  {
    "id": "nominativ",
    "lemma": "nominativ",
    "partOfSpeech": "существительное, м. р.",
    "pronunciation": {"text": "нОминатив", "status": "verified", "sources": ["https://en.wiktionary.org/wiki/nominativ#Serbo-Croatian"]},
    "forms": ["nominativi"],
    "lessons": [2, 4],
    "senses": [{"translations": ["именительный падеж"]}],
    "grammar": "Именительный множественного числа — nominativi."
  },
  {
    "id": "nov",
    "lemma": "nov",
    "partOfSpeech": "прилагательное",
    "pronunciation": {"text": "нОв", "status": "verified", "sources": ["https://govoridictionaries.com/sr-en/nov"]},
    "forms": ["nova", "novo", "novi"],
    "lessons": [3, 4],
    "senses": [{"translations": ["новый"]}],
    "grammar": "Nov и novi — краткая и полная формы мужского рода, nova — женский, novo — средний."
  },
  {
    "id": "novinar",
    "lemma": "novinar",
    "partOfSpeech": "существительное, м. р.",
    "pronunciation": {"text": "нОвинар", "status": "verified", "sources": ["https://en.wiktionary.org/wiki/novinar#Serbo-Croatian"]},
    "forms": ["novinari"],
    "lessons": [2, 3, 4],
    "senses": [{"translations": ["журналист", "журналисты"]}],
    "grammar": "Именительный множественного числа — novinari."
  },
  {
    "id": "noć",
    "lemma": "noć",
    "partOfSpeech": "существительное, ж. р.",
    "pronunciation": {"text": "нОчь", "status": "verified", "sources": ["https://en.wiktionary.org/wiki/no%C4%87#Serbo-Croatian"]},
    "forms": ["noći"],
    "lessons": [2, 4],
    "senses": [{"translations": ["ночь", "ночи"]}],
    "grammar": "Женский род, хотя слово оканчивается на согласную. Именительный множественного числа — noći."
  },
  {
    "id": "o",
    "lemma": "o",
    "partOfSpeech": "междометие",
    "pronunciation": {"text": "О", "status": "verified", "sources": ["https://govoridictionaries.com/sr-en/o"]},
    "forms": [],
    "lessons": [3],
    "senses": [{"translations": ["о"], "context": "Междометие реакции.", "example": {"sr": "O, izvinite!", "ru": "О, извините!"}}]
  },
  {
    "id": "oblačiti",
    "lemma": "oblačiti",
    "partOfSpeech": "глагол",
    "pronunciation": {"text": "облАчити", "status": "verified", "sources": ["https://en.wiktionary.org/wiki/obla%C4%8Diti#Serbo-Croatian"]},
    "forms": ["se"],
    "lessons": [1],
    "senses": [{"translations": ["одевать"], "context": "Одежда на другом человеке.", "example": {"sr": "Oblačim dete.", "ru": "Я одеваю ребёнка."}}, {"translations": ["одеваться"], "context": "Возвратное значение.", "example": {"sr": "Oblačim se.", "ru": "Я одеваюсь."}}],
    "grammar": "С se действие относится к самому субъекту."
  },
  {
    "id": "odmarati-se",
    "lemma": "odmarati se",
    "partOfSpeech": "глагол",
    "pronunciation": {"text": "одмАрати се", "status": "verified", "sources": ["https://en.wiktionary.org/wiki/odmarati#Serbo-Croatian"]},
    "forms": ["odmarati", "odmaram", "odmaraš", "odmaram se", "odmaraš se"],
    "lessons": [1, 3],
    "senses": [{"translations": ["отдыхать"], "example": {"sr": "Da li se odmaraš?", "ru": "Ты отдыхаешь?"}}],
    "grammar": "Odmaram — 1-е лицо ед. числа, odmaraš — 2-е лицо."
  },
  {
    "id": "olovka",
    "lemma": "olovka",
    "partOfSpeech": "существительное, ж. р.",
    "pronunciation": {"text": "Оловка", "status": "verified", "sources": ["https://en.wiktionary.org/wiki/olovka#Serbo-Croatian"]},
    "forms": [],
    "lessons": [2],
    "senses": [{"translations": ["карандаш"], "context": "Grafitna olovka — простой карандаш.", "example": {"sr": "Ovo je moja olovka.", "ru": "Это мой карандаш."}}, {"translations": ["ручка"], "context": "Hemijska olovka — шариковая ручка.", "example": {"sr": "Molim vas, hemijsku olovku.", "ru": "Шариковую ручку, пожалуйста."}}]
  },
  {
    "id": "on",
    "lemma": "on",
    "partOfSpeech": "местоимение",
    "pronunciation": {"text": "Он", "status": "verified", "sources": ["https://govoridictionaries.com/sr-en/on"]},
    "forms": ["ona", "ono", "oni", "one"],
    "lessons": [1, 2, 3, 4],
    "senses": [{"translations": ["он", "она", "оно", "они"], "context": "Личное местоимение. Указательное ono «вон то» относится к onaj.", "example": {"sr": "Ona je lekar.", "ru": "Она врач."}}],
    "grammar": "Ед. число: on — м. р., ona — ж. р., ono — ср. р. Мн. число: oni — м. р. или смешанная группа, one — ж. р., ona — ср. р. Ona je ovde — она здесь. Ona su ovde — они здесь (например, письма)."
  },
  {
    "id": "onaj",
    "lemma": "onaj",
    "partOfSpeech": "местоимение",
    "pronunciation": {"text": "Онай", "status": "verified", "sources": ["https://govoridictionaries.com/sr-en/onaj"]},
    "forms": ["ono"],
    "lessons": [2],
    "senses": [{"translations": ["тот"], "context": "Предмет вдали от говорящего и собеседника."}, {"translations": ["то", "вон то"], "context": "Самостоятельное указательное слово.", "example": {"sr": "Ono je moja kuća.", "ru": "Вон то — мой дом."}}],
    "grammar": "Ono — средний род; в конструкции Ono je… сохраняется независимо от рода названного предмета."
  },
  {
    "id": "osećati-se",
    "lemma": "osećati se",
    "partOfSpeech": "глагол",
    "pronunciation": {"text": "Осечати се", "status": "verified", "sources": ["https://en.wiktionary.org/wiki/ose%C4%87ati#Serbo-Croatian"]},
    "forms": ["osećati", "osećaš"],
    "lessons": [1, 3],
    "senses": [{"translations": ["чувствовать себя"], "example": {"sr": "Kako se osećaš?", "ru": "Как ты себя чувствуешь?"}}],
    "grammar": "Osećaš — 2-е лицо ед. числа."
  },
  {
    "id": "ovaj",
    "lemma": "ovaj",
    "partOfSpeech": "местоимение",
    "pronunciation": {"text": "Овай", "status": "verified", "sources": ["https://govoridictionaries.com/sr-en/ovaj"]},
    "forms": ["ova", "ovo"],
    "lessons": [2, 3, 4],
    "senses": [{"translations": ["этот"], "context": "О том, что рядом с говорящим."}, {"translations": ["это"], "context": "Самостоятельное указательное слово для представления или показа.", "example": {"sr": "Ovo je moja kuća.", "ru": "Это мой дом."}}],
    "grammar": "Ovaj — мужской род, ova — женский, ovo — средний. В Ovo je… форма ovo сохраняется независимо от рода названного предмета."
  },
  {
    "id": "ovde",
    "lemma": "ovde",
    "partOfSpeech": "наречие",
    "pronunciation": {"text": "Овде", "status": "verified", "sources": ["https://govoridictionaries.com/sr-en/ovde"]},
    "forms": [],
    "lessons": [1, 3, 4],
    "senses": [{"translations": ["здесь", "тут"]}]
  },
  {
    "id": "park",
    "lemma": "park",
    "partOfSpeech": "существительное, м. р.",
    "pronunciation": {"text": "пАрк", "status": "verified", "sources": ["https://govoridictionaries.com/sr-en/park"]},
    "forms": ["parkovi"],
    "lessons": [2, 4],
    "senses": [{"translations": ["парк", "парки"]}],
    "grammar": "Именительный множественного числа — parkovi."
  },
  {
    "id": "pasoš",
    "lemma": "pasoš",
    "partOfSpeech": "существительное, м. р.",
    "pronunciation": {"text": "пАсош", "status": "verified", "sources": ["https://en.wiktionary.org/wiki/paso%C5%A1#Serbo-Croatian"]},
    "forms": ["pasoši"],
    "lessons": [2, 3, 4],
    "senses": [{"translations": ["паспорт", "паспорта"]}],
    "grammar": "Именительный множественного числа — pasoši."
  },
  {
    "id": "pedro",
    "lemma": "Pedro",
    "partOfSpeech": "имя собственное",
    "pronunciation": {"text": "ПЕдро", "status": "pending", "sources": []},
    "forms": [],
    "lessons": [3, 4],
    "senses": [{"translations": ["Педро"], "context": "Мужское личное имя."}]
  },
  {
    "id": "pero",
    "lemma": "pero",
    "partOfSpeech": "существительное, ср. р.",
    "pronunciation": {"text": "пЕро", "status": "verified", "sources": ["https://govoridictionaries.com/sr-en/pero"]},
    "forms": ["pera"],
    "lessons": [2, 4],
    "senses": [{"translations": ["перо", "перья"], "context": "Перо птицы или письменное перо. Обычная шариковая ручка — hemijska olovka.", "example": {"sr": "Ovo je pero.", "ru": "Это перо."}}],
    "grammar": "Именительный множественного числа — pera."
  },
  {
    "id": "plašiti",
    "lemma": "plašiti",
    "partOfSpeech": "глагол",
    "pronunciation": {"text": "плАшити", "status": "verified", "sources": ["https://en.wiktionary.org/wiki/pla%C5%A1iti#Serbo-Croatian"]},
    "forms": ["plašiti se", "plašim", "plašiš"],
    "lessons": [1, 3],
    "senses": [{"translations": ["пугать"], "context": "Без se — пугать другого."}, {"translations": ["бояться"], "context": "С se — самому испытывать страх.", "example": {"sr": "Ne plašim se.", "ru": "Я не боюсь."}}],
    "grammar": "Plašim — 1-е лицо ед. числа, plašiš — 2-е лицо."
  },
  {
    "id": "policajac",
    "lemma": "policajac",
    "partOfSpeech": "существительное, м. р.",
    "pronunciation": {"text": "полицАйац", "status": "verified", "sources": ["https://en.wiktionary.org/wiki/policajac#Serbo-Croatian"]},
    "forms": [],
    "lessons": [3],
    "senses": [{"translations": ["полицейский"]}]
  },
  {
    "id": "posao",
    "lemma": "posao",
    "partOfSpeech": "существительное, м. р.",
    "pronunciation": {"text": "пОсао", "status": "verified", "sources": ["https://en.wiktionary.org/wiki/posao#Serbo-Croatian"]},
    "forms": ["poslu"],
    "lessons": [1],
    "senses": [{"translations": ["работа", "дело"], "example": {"sr": "Mi smo na poslu.", "ru": "Мы на работе."}}],
    "grammar": "Poslu — местный падеж ед. числа в na poslu."
  },
  {
    "id": "povratni",
    "lemma": "povratni",
    "partOfSpeech": "прилагательное",
    "pronunciation": {"text": "пОвратни", "status": "verified", "sources": ["https://hjp.znanje.hr/index.php?id=eVlhXBQ%3D&show=search_by_id"]},
    "forms": [],
    "lessons": [1],
    "senses": [{"translations": ["возвратный"], "context": "Грамматический термин в povratni glagoli."}]
  },
  {
    "id": "povratni-glagoli",
    "lemma": "povratni glagoli",
    "partOfSpeech": "устойчивое выражение",
    "pronunciation": {"text": "пОвратни глАголи", "status": "components", "sources": ["https://hjp.znanje.hr/index.php?id=eVlhXBQ%3D&show=search_by_id", "https://en.wiktionary.org/wiki/glagol#Serbo-Croatian"]},
    "forms": [],
    "lessons": [1],
    "senses": [{"translations": ["возвратные глаголы"]}]
  },
  {
    "id": "prati",
    "lemma": "prati",
    "partOfSpeech": "глагол",
    "pronunciation": {"text": "прАти", "status": "verified", "sources": ["https://govoridictionaries.com/sr-en/prati"]},
    "forms": ["se"],
    "lessons": [1],
    "senses": [{"translations": ["мыть", "стирать"], "context": "Без se — мыть предмет или стирать одежду.", "example": {"sr": "Perem ruke.", "ru": "Я мою руки."}}, {"translations": ["мыться"], "context": "Возвратное значение.", "example": {"sr": "Perem se.", "ru": "Я моюсь."}}],
    "grammar": "С se — мыться самому."
  },
  {
    "id": "prezime",
    "lemma": "prezime",
    "partOfSpeech": "существительное, ср. р.",
    "pronunciation": {"text": "прЕзиме", "status": "verified", "sources": ["https://en.wiktionary.org/wiki/prezime#Serbo-Croatian"]},
    "forms": [],
    "lessons": [2],
    "senses": [{"translations": ["фамилия"]}]
  },
  {
    "id": "prijatelj",
    "lemma": "prijatelj",
    "partOfSpeech": "существительное, м. р.",
    "pronunciation": {"text": "прИйатель", "status": "verified", "sources": ["https://en.wiktionary.org/wiki/prijatelj#Serbo-Croatian"]},
    "forms": ["prijatelji", "prijatelju", "prijatelja"],
    "lessons": [1, 2, 3, 4],
    "senses": [{"translations": ["друг", "друзья"], "context": "Универсальное обозначение друга, может подчёркивать характер отношений. Drug часто употребляется в неформальной речи.", "example": {"sr": "Mi smo prijatelji.", "ru": "Мы друзья."}}],
    "grammar": "Prijatelji — именительный мн. числа, prijatelju — звательный ед. числа. Prijatelja — родительный ед. числа в mog prijatelja."
  },
  {
    "id": "prijateljica",
    "lemma": "prijateljica",
    "partOfSpeech": "существительное, ж. р.",
    "pronunciation": {"text": "прийатЕльица", "status": "verified", "sources": ["https://en.wiktionary.org/wiki/prijateljica#Serbo-Croatian"]},
    "forms": ["prijateljice"],
    "lessons": [1, 2, 4],
    "senses": [{"translations": ["подруга", "подруги"], "context": "Универсальный вариант. Drugarica часто звучит неформально.", "example": {"sr": "Ona je moja prijateljica.", "ru": "Она моя подруга."}}],
    "grammar": "Именительный множественного числа — prijateljice."
  },
  {
    "id": "prisvojne-zamenice",
    "lemma": "prisvojne zamenice",
    "partOfSpeech": "устойчивое выражение",
    "pronunciation": {"text": "присвойне зАменице", "status": "pending", "sources": ["https://en.wiktionary.org/wiki/zamenica#Serbo-Croatian"]},
    "forms": [],
    "lessons": [2],
    "senses": [{"translations": ["притяжательные местоимения"]}]
  },
  {
    "id": "prisvojni",
    "lemma": "prisvojni",
    "partOfSpeech": "прилагательное",
    "pronunciation": {"text": "присвойни", "status": "pending", "sources": []},
    "forms": ["prisvojne"],
    "lessons": [2],
    "senses": [{"translations": ["притяжательный"]}],
    "grammar": "Prisvojne — женский род мн. числа в prisvojne zamenice."
  },
  {
    "id": "profesor",
    "lemma": "profesor",
    "partOfSpeech": "существительное, м. р.",
    "pronunciation": {"text": "прОфесор", "status": "verified", "sources": ["https://govoridictionaries.com/sr-en/profesor"]},
    "forms": ["profesori"],
    "lessons": [2, 3, 4],
    "senses": [{"translations": ["преподаватель", "профессор", "преподаватели", "профессора"], "context": "Так называют и школьного преподавателя или преподавателя вуза без профессорского звания.", "example": {"sr": "On je profesor.", "ru": "Он преподаватель."}}],
    "grammar": "Именительный множественного числа — profesori."
  },
  {
    "id": "prvi",
    "lemma": "prvi",
    "partOfSpeech": "порядковое числительное",
    "pronunciation": {"text": "први (ударение на р)", "status": "verified", "sources": ["https://govoridictionaries.com/sr-en/prvi"]},
    "forms": ["prva"],
    "lessons": [3, 4],
    "senses": [{"translations": ["первый"], "example": {"sr": "Prvi put sam ovde.", "ru": "Я здесь первый раз."}}],
    "grammar": "Слоговое r. Между p и r гласной нет. Prva — женский род."
  },
  {
    "id": "prvi-put",
    "lemma": "prvi put",
    "partOfSpeech": "устойчивое выражение",
    "pronunciation": {"text": "први (ударение на р) пУт", "status": "components", "sources": ["https://govoridictionaries.com/sr-en/prvi", "https://govoridictionaries.com/sr-en/put"]},
    "forms": [],
    "lessons": [3, 4],
    "senses": [{"translations": ["первый раз", "впервые"], "context": "Готовое выражение для первого посещения или другого первого опыта.", "example": {"sr": "Prvi put sam ovde.", "ru": "Я здесь первый раз."}}],
    "grammar": "В prvi слоговое r."
  },
  {
    "id": "put",
    "lemma": "put",
    "partOfSpeech": "существительное, м. р.",
    "pronunciation": {"text": "пУт", "status": "verified", "sources": ["https://govoridictionaries.com/sr-en/put"]},
    "forms": ["putevi", "putovi"],
    "lessons": [3, 4],
    "senses": [{"translations": ["путь", "дорога", "дороги", "пути"], "context": "Дорога или поездка.", "example": {"sr": "Srećan put!", "ru": "Счастливого пути!"}}, {"translations": ["раз"], "context": "С порядковыми числительными обозначает повторяемость.", "example": {"sr": "Prvi put sam ovde.", "ru": "Я здесь первый раз."}}],
    "grammar": "Именительный множественного числа в значении «дорога» — putevi или putovi. В выражении prvi put слово put означает «раз»."
  },
  {
    "id": "raditi",
    "lemma": "raditi",
    "partOfSpeech": "глагол",
    "pronunciation": {"text": "рАдити", "status": "verified", "sources": ["https://en.wiktionary.org/wiki/raditi#Serbo-Croatian"]},
    "forms": ["radim"],
    "lessons": [1],
    "senses": [{"translations": ["работать", "делать"], "example": {"sr": "Ja radim.", "ru": "Я работаю."}}],
    "grammar": "Radim — 1-е лицо ед. числа."
  },
  {
    "id": "radovati-se",
    "lemma": "radovati se",
    "partOfSpeech": "глагол",
    "pronunciation": {"text": "рАдовати се", "status": "verified", "sources": ["https://govoridictionaries.com/sr-en/radovati"]},
    "forms": ["radovati"],
    "lessons": [1],
    "senses": [{"translations": ["радоваться"]}]
  },
  {
    "id": "red",
    "lemma": "red",
    "partOfSpeech": "существительное, м. р.",
    "pronunciation": {"text": "рЕд", "status": "verified", "sources": ["https://govoridictionaries.com/sr-en/red"]},
    "forms": ["redu"],
    "lessons": [3],
    "senses": [{"translations": ["порядок", "ряд", "очередь"], "example": {"sr": "Sve je u redu.", "ru": "Всё в порядке."}}],
    "grammar": "Redu — местный падеж ед. числа в u redu."
  },
  {
    "id": "reč",
    "lemma": "reč",
    "partOfSpeech": "существительное, ж. р.",
    "pronunciation": {"text": "рЕч", "status": "verified", "sources": ["https://govoridictionaries.com/sr-en/re%C4%8D"]},
    "forms": ["reči"],
    "lessons": [2, 3, 4],
    "senses": [{"translations": ["слово", "слова"]}],
    "grammar": "Reči в Stavite reči — винительный падеж мн. числа. Именительный множественного числа — reči."
  },
  {
    "id": "rečnik",
    "lemma": "rečnik",
    "partOfSpeech": "существительное, м. р.",
    "pronunciation": {"text": "рЕчник", "status": "verified", "sources": ["https://en.wiktionary.org/wiki/re%C4%8Dnik#Serbo-Croatian"]},
    "forms": ["rečnici"],
    "lessons": [2, 4],
    "senses": [{"translations": ["словарь", "словари"]}],
    "grammar": "Именительный множественного числа — rečnici."
  },
  {
    "id": "rod",
    "lemma": "rod",
    "partOfSpeech": "существительное, м. р.",
    "pronunciation": {"text": "рОд", "status": "verified", "sources": ["https://govoridictionaries.com/sr-en/rod"]},
    "forms": [],
    "lessons": [2],
    "senses": [{"translations": ["род"], "context": "В уроке — грамматический род.", "example": {"sr": "Muški rod.", "ru": "Мужской род."}}]
  },
  {
    "id": "rod-imenica",
    "lemma": "rod imenica",
    "partOfSpeech": "устойчивое выражение",
    "pronunciation": {"text": "рОд Именица", "status": "components", "sources": ["https://govoridictionaries.com/sr-en/rod", "https://govoridictionaries.com/sr-en/imenica"]},
    "forms": [],
    "lessons": [2],
    "senses": [{"translations": ["род существительных"]}]
  },
  {
    "id": "rusija",
    "lemma": "Rusija",
    "partOfSpeech": "географическое название",
    "pronunciation": {"text": "рУсийа", "status": "verified", "sources": ["https://en.wiktionary.org/wiki/Rusija#Serbo-Croatian"]},
    "forms": ["Rusiji"],
    "lessons": [3],
    "senses": [{"translations": ["Россия"]}],
    "grammar": "Rusiji — местный падеж, u Rusiji «в России»."
  },
  {
    "id": "sada",
    "lemma": "sada",
    "partOfSpeech": "наречие",
    "pronunciation": {"text": "сАда", "status": "verified", "sources": ["https://govoridictionaries.com/sr-en/sada"]},
    "forms": [],
    "lessons": [1],
    "senses": [{"translations": ["сейчас", "теперь"]}]
  },
  {
    "id": "sat",
    "lemma": "sat",
    "partOfSpeech": "существительное, м. р.",
    "pronunciation": {"text": "сАт", "status": "verified", "sources": ["https://govoridictionaries.com/sr-en/sat"]},
    "forms": ["satovi"],
    "lessons": [2, 4],
    "senses": [{"translations": ["часы"], "context": "Предмет для измерения времени.", "example": {"sr": "Ovo je moj sat.", "ru": "Это мои часы."}}, {"translations": ["час"], "context": "Единица времени в 60 минут.", "example": {"sr": "Jedan sat.", "ru": "Один час."}}],
    "grammar": "Мужской род, единственное число и для значения «часы». Именительный множественного числа — satovi."
  },
  {
    "id": "sav",
    "lemma": "sav",
    "partOfSpeech": "местоимение",
    "pronunciation": {"text": "сАв", "status": "verified", "sources": ["https://en.wiktionary.org/wiki/sav#Serbo-Croatian"]},
    "forms": ["sve", "svi", "sva"],
    "lessons": [3, 4],
    "senses": [{"translations": ["весь"]}, {"translations": ["всё"], "context": "Самостоятельная форма о положении дел в целом.", "example": {"sr": "Sve je u redu.", "ru": "Всё в порядке."}}, {"translations": ["все"], "context": "Svi, sve, sva выбирают по роду во множественном числе.", "example": {"sr": "Svi studenti su ovde.", "ru": "Все студенты здесь."}}],
    "grammar": "В единственном числе sve означает «всё». Во множественном числе «все» — svi для мужского рода, sve для женского и sva для среднего."
  },
  {
    "id": "se",
    "lemma": "se",
    "partOfSpeech": "частица",
    "pronunciation": {"text": "се (безударно)", "status": "verified", "sources": ["https://govoridictionaries.com/sr-en/se"]},
    "forms": [],
    "lessons": [1, 2, 3, 4],
    "senses": [{"translations": ["себя", "-ся"], "context": "Безударный элемент возвратной конструкции. Перевод зависит от глагола: «смеётся», «отдыхает», «чувствует себя».", "example": {"sr": "Ona se smeje.", "ru": "Она смеётся."}}]
  },
  {
    "id": "selo",
    "lemma": "selo",
    "partOfSpeech": "существительное, ср. р.",
    "pronunciation": {"text": "сЕло", "status": "verified", "sources": ["https://govoridictionaries.com/sr-en/selo"]},
    "forms": ["sela"],
    "lessons": [2, 4],
    "senses": [{"translations": ["село", "деревня", "сёла", "деревни"]}],
    "grammar": "Именительный множественного числа — sela."
  },
  {
    "id": "sestra",
    "lemma": "sestra",
    "partOfSpeech": "существительное, ж. р.",
    "pronunciation": {"text": "сЕстра", "status": "verified", "sources": ["https://govoridictionaries.com/sr-en/sestra"]},
    "forms": ["sestre"],
    "lessons": [2, 3, 4],
    "senses": [{"translations": ["сестра", "сёстры"]}],
    "grammar": "Именительный множественного числа — sestre."
  },
  {
    "id": "silvija",
    "lemma": "Silvija",
    "partOfSpeech": "имя собственное",
    "pronunciation": {"text": "СИлвийа", "status": "pending", "sources": []},
    "forms": [],
    "lessons": [2, 3, 4],
    "senses": [{"translations": ["Сильвия"], "context": "Женское личное имя."}]
  },
  {
    "id": "smejati-se",
    "lemma": "smejati se",
    "partOfSpeech": "глагол",
    "pronunciation": {"text": "смЕйати се", "status": "verified", "sources": ["https://en.wiktionary.org/wiki/smejati#Serbo-Croatian"]},
    "forms": ["smejati", "smeje", "smeješ", "smeje se"],
    "lessons": [1],
    "senses": [{"translations": ["смеяться"], "example": {"sr": "Ona se smeje.", "ru": "Она смеётся."}}],
    "grammar": "Smeješ — 2-е лицо ед. числа, smeje — 3-е."
  },
  {
    "id": "spreman",
    "lemma": "spreman",
    "partOfSpeech": "прилагательное",
    "pronunciation": {"text": "спрЕман", "status": "verified", "sources": ["https://govoridictionaries.com/sr-en/spreman"]},
    "forms": ["spremna", "spremni"],
    "lessons": [1],
    "senses": [{"translations": ["готовый"]}],
    "grammar": "Spremna — женский род ед. числа, spremni — мужской род мн. числа в Vi ste spremni."
  },
  {
    "id": "srbija",
    "lemma": "Srbija",
    "partOfSpeech": "географическое название",
    "pronunciation": {"text": "србийа (ударение на р)", "status": "verified", "sources": ["https://en.wiktionary.org/wiki/Srbija#Serbo-Croatian"]},
    "forms": ["Srbiji"],
    "lessons": [2, 3, 4],
    "senses": [{"translations": ["Сербия"]}],
    "grammar": "Srbiji — местный падеж, u Srbiji «в Сербии»."
  },
  {
    "id": "srednji",
    "lemma": "srednji",
    "partOfSpeech": "прилагательное",
    "pronunciation": {"text": "срЕдньи", "status": "verified", "sources": ["https://en.wiktionary.org/wiki/srednji#Serbo-Croatian"]},
    "forms": [],
    "lessons": [2],
    "senses": [{"translations": ["средний"]}]
  },
  {
    "id": "srećan",
    "lemma": "srećan",
    "partOfSpeech": "прилагательное",
    "pronunciation": {"text": "срЕчан", "status": "verified", "sources": ["https://en.wiktionary.org/wiki/sre%C4%87an#Serbo-Croatian"]},
    "forms": ["srećna"],
    "lessons": [1, 3],
    "senses": [{"translations": ["счастливый", "удачный"], "example": {"sr": "Srećan put!", "ru": "Счастливого пути!"}}],
    "grammar": "Srećna — женский род ед. числа."
  },
  {
    "id": "srećan-put",
    "lemma": "srećan put",
    "partOfSpeech": "устойчивое выражение",
    "pronunciation": {"text": "срЕчан пУт", "status": "components", "sources": ["https://en.wiktionary.org/wiki/sre%C4%87an#Serbo-Croatian", "https://govoridictionaries.com/sr-en/put"]},
    "forms": [],
    "lessons": [3],
    "senses": [{"translations": ["счастливого пути"], "context": "Пожелание перед дорогой."}]
  },
  {
    "id": "srpski",
    "lemma": "srpski",
    "partOfSpeech": "прилагательное",
    "pronunciation": {"text": "српски (ударение на р)", "status": "verified", "sources": ["https://en.wiktionary.org/wiki/srpski#Serbo-Croatian"]},
    "forms": ["srpskog"],
    "lessons": [2],
    "senses": [{"translations": ["сербский"]}],
    "grammar": "Srpskog — родительный падеж м. р. ед. числа в srpskog jezika."
  },
  {
    "id": "srpski-jezik",
    "lemma": "srpski jezik",
    "partOfSpeech": "устойчивое выражение",
    "pronunciation": {"text": "српски (ударение на р) йЕзик", "status": "components", "sources": ["https://en.wiktionary.org/wiki/srpski#Serbo-Croatian", "https://govoridictionaries.com/sr-en/jezik"]},
    "forms": ["srpskog jezika"],
    "lessons": [2],
    "senses": [{"translations": ["сербский язык"]}]
  },
  {
    "id": "staviti",
    "lemma": "staviti",
    "partOfSpeech": "глагол",
    "pronunciation": {"text": "стАвити", "status": "verified", "sources": ["https://govoridictionaries.com/sr-en/staviti"]},
    "forms": ["stavite"],
    "lessons": [2],
    "senses": [{"translations": ["положить", "поставить"]}, {"translations": ["разместить"], "context": "В инструкции к упражнению по-русски естественно «распределите».", "example": {"sr": "Stavite reči u tabelu.", "ru": "Распределите слова по таблице."}}],
    "grammar": "Stavite — повелительная форма на вы."
  },
  {
    "id": "student",
    "lemma": "student",
    "partOfSpeech": "существительное, м. р.",
    "pronunciation": {"text": "стУдент", "status": "verified", "sources": ["https://govoridictionaries.com/sr-en/student"]},
    "forms": ["studenti"],
    "lessons": [1, 2, 3, 4],
    "senses": [{"translations": ["студент", "студенты"], "context": "Учащийся вуза. Школьник — učenik.", "example": {"sr": "Ja sam student.", "ru": "Я студент."}}],
    "grammar": "Именительный множественного числа — studenti."
  },
  {
    "id": "studentkinja",
    "lemma": "studentkinja",
    "partOfSpeech": "существительное, ж. р.",
    "pronunciation": {"text": "стУденткиня", "status": "verified", "sources": ["https://bcsgrammarandtextbook.org/Keys/view_key.cgi/key.pdf?2%2C1%2CS="]},
    "forms": ["studentkinje"],
    "lessons": [2, 3, 4],
    "senses": [{"translations": ["студентка", "студентки"], "context": "Учащаяся вуза. Школьница — učenica.", "example": {"sr": "Ja sam studentkinja.", "ru": "Я студентка."}}],
    "grammar": "Именительный множественного числа — studentkinje."
  },
  {
    "id": "studentski",
    "lemma": "studentski",
    "partOfSpeech": "прилагательное",
    "pronunciation": {"text": "стУдентски", "status": "verified", "sources": ["https://znaci.hr/rjecnik/studentski"]},
    "forms": ["studentska"],
    "lessons": [2],
    "senses": [{"translations": ["студенческий"]}],
    "grammar": "Studentska — женский род ед. числа."
  },
  {
    "id": "studentski-dom",
    "lemma": "studentski dom",
    "partOfSpeech": "устойчивое выражение",
    "pronunciation": {"text": "стУдентски дОм", "status": "components", "sources": ["https://znaci.hr/rjecnik/studentski", "https://govoridictionaries.com/sr-en/dom"]},
    "forms": [],
    "lessons": [2],
    "senses": [{"translations": ["студенческое общежитие", "общежитие"], "context": "Место проживания студентов."}]
  },
  {
    "id": "sve-je-u-redu",
    "lemma": "sve je u redu",
    "partOfSpeech": "устойчивое выражение",
    "pronunciation": {"text": "свЕ йе у рЕду", "status": "components", "sources": ["https://en.wiktionary.org/wiki/sav#Serbo-Croatian", "https://govoridictionaries.com/sr-en/biti", "https://digitalna.ff.uns.ac.rs/sites/default/files/db/books/Fonetika%20i%20fonologija.pdf", "https://en.wiktionary.org/wiki/nisam#Serbo-Croatian", "https://govoridictionaries.com/sr-en/u", "https://govoridictionaries.com/sr-en/red"]},
    "forms": [],
    "lessons": [3],
    "senses": [{"translations": ["всё в порядке"], "context": "Сообщает, что проблемы нет."}]
  },
  {
    "id": "sveska",
    "lemma": "sveska",
    "partOfSpeech": "существительное, ж. р.",
    "pronunciation": {"text": "свЕска", "status": "verified", "sources": ["https://govoridictionaries.com/sr-en/sveska"]},
    "forms": [],
    "lessons": [2],
    "senses": [{"translations": ["тетрадь"]}]
  },
  {
    "id": "svoj",
    "lemma": "svoj",
    "partOfSpeech": "местоимение",
    "pronunciation": {"text": "свОй", "status": "verified", "sources": ["https://govoridictionaries.com/sr-en/svoj"]},
    "forms": ["svoje"],
    "lessons": [1],
    "senses": [{"translations": ["свой"], "context": "Относит предмет к подлежащему высказывания.", "example": {"sr": "Kod svoje kuće sam.", "ru": "Я у себя дома."}}],
    "grammar": "Svoje в kod svoje kuće — форма женского рода родительного падежа ед. числа."
  },
  {
    "id": "tabela",
    "lemma": "tabela",
    "partOfSpeech": "существительное, ж. р.",
    "pronunciation": {"text": "табЕла", "status": "verified", "sources": ["https://en.wiktionary.org/wiki/tabela#Serbo-Croatian"]},
    "forms": ["tabelu"],
    "lessons": [2, 3],
    "senses": [{"translations": ["таблица"], "example": {"sr": "Stavite reči u tabelu.", "ru": "Распределите слова по таблице."}}],
    "grammar": "Tabelu — винительный падеж ед. числа."
  },
  {
    "id": "taj",
    "lemma": "taj",
    "partOfSpeech": "местоимение",
    "pronunciation": {"text": "тАй", "status": "verified", "sources": ["https://govoridictionaries.com/sr-en/taj"]},
    "forms": ["to"],
    "lessons": [2, 3, 4],
    "senses": [{"translations": ["тот"], "context": "О предмете рядом с собеседником или уже упомянутом."}, {"translations": ["это", "то"], "context": "Самостоятельное указательное слово.", "example": {"sr": "To je knjiga.", "ru": "Это книга."}}],
    "grammar": "To — средний род. В To je… сохраняется независимо от рода названного предмета."
  },
  {
    "id": "tamo",
    "lemma": "tamo",
    "partOfSpeech": "наречие",
    "pronunciation": {"text": "тАмо", "status": "verified", "sources": ["https://govoridictionaries.com/sr-en/tamo"]},
    "forms": [],
    "lessons": [1, 4],
    "senses": [{"translations": ["там", "туда"], "context": "В уроке обозначает место.", "example": {"sr": "Oni su tamo.", "ru": "Они там."}}]
  },
  {
    "id": "tata",
    "lemma": "tata",
    "partOfSpeech": "существительное, м. р.",
    "pronunciation": {"text": "тАта", "status": "verified", "sources": ["https://en.wiktionary.org/wiki/tata#Serbo-Croatian"]},
    "forms": [],
    "lessons": [2],
    "senses": [{"translations": ["папа"]}],
    "grammar": "Мужской род, хотя слово оканчивается на -a."
  },
  {
    "id": "telefon",
    "lemma": "telefon",
    "partOfSpeech": "существительное, м. р.",
    "pronunciation": {"text": "телЕфон", "status": "verified", "sources": ["https://en.wiktionary.org/wiki/telefon#Serbo-Croatian"]},
    "forms": ["telefoni"],
    "lessons": [2, 4],
    "senses": [{"translations": ["телефон", "телефоны"]}],
    "grammar": "Именительный множественного числа — telefoni."
  },
  {
    "id": "ti",
    "lemma": "ti",
    "partOfSpeech": "местоимение",
    "pronunciation": {"text": "тИ", "status": "verified", "sources": ["https://govoridictionaries.com/sr-en/ti"]},
    "forms": ["te"],
    "lessons": [1, 2, 3, 4],
    "senses": [{"translations": ["ты"]}, {"translations": ["тебя"], "context": "Te в molim te используется при обращении на ты.", "example": {"sr": "Molim te.", "ru": "Пожалуйста, прошу тебя."}}],
    "grammar": "Ti — именительный падеж, te — безударная форма винительного падежа ед. числа."
  },
  {
    "id": "treći",
    "lemma": "treći",
    "partOfSpeech": "порядковое числительное",
    "pronunciation": {"text": "трЕчи", "status": "verified", "sources": ["https://en.wiktionary.org/wiki/tre%C4%87i#Serbo-Croatian"]},
    "forms": [],
    "lessons": [3],
    "senses": [{"translations": ["третий"]}]
  },
  {
    "id": "tuširati-se",
    "lemma": "tuširati se",
    "partOfSpeech": "глагол",
    "pronunciation": {"text": "тушИрати се", "status": "verified", "sources": ["https://en.wiktionary.org/wiki/tu%C5%A1irati#Serbo-Croatian"]},
    "forms": ["tuširati"],
    "lessons": [1],
    "senses": [{"translations": ["принимать душ", "мыться под душем"]}]
  },
  {
    "id": "tvoj",
    "lemma": "tvoj",
    "partOfSpeech": "местоимение",
    "pronunciation": {"text": "твОй", "status": "verified", "sources": ["https://govoridictionaries.com/sr-en/tvoj"]},
    "forms": ["tvoja", "tvoje", "tvoji"],
    "lessons": [2, 4],
    "senses": [{"translations": ["твой", "твоя", "твоё", "твои"]}],
    "grammar": "Tvoj — мужской род, tvoja — женский, tvoje — средний. Во множественном числе по родам — tvoji, tvoje, tvoja."
  },
  {
    "id": "u",
    "lemma": "u",
    "partOfSpeech": "предлог",
    "pronunciation": {"text": "у (обычно безударно)", "status": "verified", "sources": ["https://govoridictionaries.com/sr-en/u"]},
    "forms": [],
    "lessons": [2, 3, 4],
    "senses": [{"translations": ["в"], "example": {"sr": "U Beogradu sam.", "ru": "Я в Белграде."}}],
    "grammar": "С местным падежом обозначает место, с винительным — направление или помещение внутрь."
  },
  {
    "id": "u-redu",
    "lemma": "u redu",
    "partOfSpeech": "устойчивое выражение",
    "pronunciation": {"text": "у рЕду", "status": "components", "sources": ["https://govoridictionaries.com/sr-en/u", "https://govoridictionaries.com/sr-en/red"]},
    "forms": [],
    "lessons": [3],
    "senses": [{"translations": ["в порядке", "хорошо"], "context": "О состоянии дел или как ответ-согласие.", "example": {"sr": "Sve je u redu.", "ru": "Всё в порядке."}}],
    "grammar": "Redu — местный падеж слова red."
  },
  {
    "id": "umivati-se",
    "lemma": "umivati se",
    "partOfSpeech": "глагол",
    "pronunciation": {"text": "умИвати се", "status": "verified", "sources": ["https://en.wiktionary.org/wiki/umivati#Serbo-Croatian"]},
    "forms": ["umivati"],
    "lessons": [1],
    "senses": [{"translations": ["умываться"]}]
  },
  {
    "id": "umoran",
    "lemma": "umoran",
    "partOfSpeech": "прилагательное",
    "pronunciation": {"text": "Уморан", "status": "verified", "sources": ["https://govoridictionaries.com/sr-en/umoran", "https://en.wiktionary.org/wiki/umoran#Serbo-Croatian"]},
    "forms": ["umorna"],
    "lessons": [1],
    "senses": [{"translations": ["уставший", "усталый"]}],
    "grammar": "Umorna — женский род ед. числа."
  },
  {
    "id": "učenica",
    "lemma": "učenica",
    "partOfSpeech": "существительное, ж. р.",
    "pronunciation": {"text": "Ученица", "status": "verified", "sources": ["https://en.wiktionary.org/wiki/u%C4%8Denica#Serbo-Croatian"]},
    "forms": ["učenice"],
    "lessons": [2, 4],
    "senses": [{"translations": ["ученица", "школьница", "ученицы"]}],
    "grammar": "Именительный множественного числа — učenice."
  },
  {
    "id": "učenik",
    "lemma": "učenik",
    "partOfSpeech": "существительное, м. р.",
    "pronunciation": {"text": "Ученик", "status": "verified", "sources": ["https://en.wiktionary.org/wiki/u%C4%8Denik#Serbo-Croatian"]},
    "forms": ["učenici"],
    "lessons": [2, 4],
    "senses": [{"translations": ["ученик", "школьник", "ученики"], "context": "Учащийся школы. Студент вуза — student.", "example": {"sr": "On je učenik.", "ru": "Он школьник."}}],
    "grammar": "Именительный множественного числа — učenici."
  },
  {
    "id": "učitelj",
    "lemma": "učitelj",
    "partOfSpeech": "существительное, м. р.",
    "pronunciation": {"text": "Учитель", "status": "verified", "sources": ["https://en.wiktionary.org/wiki/u%C4%8Ditelj#Serbo-Croatian"]},
    "forms": [],
    "lessons": [2],
    "senses": [{"translations": ["учитель"], "context": "Обычно учитель начальных классов. Для преподавателя предмета употребляется nastavnik.", "example": {"sr": "On je učitelj.", "ru": "Он учитель начальных классов."}}]
  },
  {
    "id": "vaš",
    "lemma": "vaš",
    "partOfSpeech": "местоимение",
    "pronunciation": {"text": "вАш", "status": "verified", "sources": ["https://en.wiktionary.org/wiki/va%C5%A1#Serbo-Croatian"]},
    "forms": ["vaša", "vaše", "vaši"],
    "lessons": [2, 3, 4],
    "senses": [{"translations": ["ваш", "ваша", "ваше", "ваши"]}],
    "grammar": "Vaš — мужской род, vaša — женский, vaše — средний. Подходит и при вежливом обращении к одному человеку. Во множественном числе по родам — vaši, vaše, vaša."
  },
  {
    "id": "veče",
    "lemma": "veče",
    "partOfSpeech": "существительное, ср. р.",
    "pronunciation": {"text": "вЕче", "status": "verified", "sources": ["https://en.wiktionary.org/wiki/ve%C4%8De#Serbo-Croatian"]},
    "forms": [],
    "lessons": [2, 3],
    "senses": [{"translations": ["вечер"]}]
  },
  {
    "id": "vežba",
    "lemma": "vežba",
    "partOfSpeech": "существительное, ж. р.",
    "pronunciation": {"text": "вЕжба", "status": "verified", "sources": ["https://en.wiktionary.org/wiki/ve%C5%BEba#Serbo-Croatian"]},
    "forms": [],
    "lessons": [3],
    "senses": [{"translations": ["упражнение"]}]
  },
  {
    "id": "vi",
    "lemma": "vi",
    "partOfSpeech": "местоимение",
    "pronunciation": {"text": "вИ", "status": "verified", "sources": ["https://govoridictionaries.com/sr-en/vi"]},
    "forms": ["vas"],
    "lessons": [1, 2, 3, 4],
    "senses": [{"translations": ["вы"], "context": "К группе людей или вежливо к одному человеку.", "example": {"sr": "Kako ste?", "ru": "Как вы?"}}, {"translations": ["вас"], "context": "Дополнение в формуле вежливой просьбы.", "example": {"sr": "Molim vas, pasoš.", "ru": "Паспорт, пожалуйста."}}],
    "grammar": "Vi — именительный падеж, vas в molim vas — безударная форма винительного падежа."
  },
  {
    "id": "viđenje",
    "lemma": "viđenje",
    "partOfSpeech": "существительное, ср. р.",
    "pronunciation": {"text": "вИдженье", "status": "verified", "sources": ["https://hjp.znanje.hr/index.php?id=f19uXxR0&show=search_by_id"]},
    "forms": ["viđenja"],
    "lessons": [],
    "senses": [{"translations": ["видение", "встреча"]}],
    "grammar": "Viđenja — родительный падеж ед. числа."
  },
  {
    "id": "vokativ",
    "lemma": "vokativ",
    "partOfSpeech": "существительное, м. р.",
    "pronunciation": {"text": "вОкатив", "status": "verified", "sources": ["https://en.wiktionary.org/wiki/vokativ#Serbo-Croatian"]},
    "forms": [],
    "lessons": [3],
    "senses": [{"translations": ["звательный падеж"]}]
  },
  {
    "id": "zamenica",
    "lemma": "zamenica",
    "partOfSpeech": "существительное, ж. р.",
    "pronunciation": {"text": "зАменица", "status": "verified", "sources": ["https://en.wiktionary.org/wiki/zamenica#Serbo-Croatian"]},
    "forms": ["zamenice"],
    "lessons": [2],
    "senses": [{"translations": ["местоимение"]}],
    "grammar": "Zamenice — именительный падеж мн. числа в prisvojne zamenice."
  },
  {
    "id": "zašto",
    "lemma": "zašto",
    "partOfSpeech": "наречие",
    "pronunciation": {"text": "зАшто", "status": "verified", "sources": ["https://en.wiktionary.org/wiki/za%C5%A1to#Serbo-Croatian"]},
    "forms": [],
    "lessons": [1],
    "senses": [{"translations": ["почему", "зачем"]}]
  },
  {
    "id": "zdravlje",
    "lemma": "zdravlje",
    "partOfSpeech": "существительное, ср. р.",
    "pronunciation": {"text": "здрАвлье", "status": "verified", "sources": ["https://en.wiktionary.org/wiki/zdravlje#Serbo-Croatian"]},
    "forms": ["zdravlja"],
    "lessons": [2],
    "senses": [{"translations": ["здоровье"], "example": {"sr": "Dom zdravlja.", "ru": "Поликлиника."}}],
    "grammar": "Zdravlja — родительный падеж ед. числа."
  },
  {
    "id": "zdravo",
    "lemma": "zdravo",
    "partOfSpeech": "междометие",
    "pronunciation": {"text": "здрАво", "status": "verified", "sources": ["https://en.wiktionary.org/wiki/zdravo#Serbo-Croatian"]},
    "forms": [],
    "lessons": [1, 3],
    "senses": [{"translations": ["привет", "пока"], "context": "Неформальное приветствие или прощание. В официальной ситуации добрый день — dobar dan.", "example": {"sr": "Zdravo! Kako se zoveš?", "ru": "Привет! Как тебя зовут?"}}]
  },
  {
    "id": "zovem-se",
    "lemma": "zovem se",
    "partOfSpeech": "устойчивое выражение",
    "pronunciation": {"text": "зОвем се", "status": "components", "sources": ["https://en.wiktionary.org/wiki/zvati#Serbo-Croatian", "https://en.wiktionary.org/wiki/zovem#Serbo-Croatian", "https://en.wiktionary.org/wiki/zovemo#Serbo-Croatian", "https://hrcak.srce.hr/file/299965", "https://govoridictionaries.com/sr-en/se"]},
    "forms": [],
    "lessons": [1, 3, 4],
    "senses": [{"translations": ["меня зовут"], "context": "Формула представления."}]
  },
  {
    "id": "zvati",
    "lemma": "zvati",
    "partOfSpeech": "глагол",
    "pronunciation": {"text": "звАти", "status": "verified", "sources": ["https://en.wiktionary.org/wiki/zvati#Serbo-Croatian", "https://en.wiktionary.org/wiki/zovem#Serbo-Croatian", "https://en.wiktionary.org/wiki/zovemo#Serbo-Croatian", "https://hrcak.srce.hr/file/299965"]},
    "forms": ["zvati se", "zovem", "zoveš", "zove", "zovemo", "zovete", "zovu", "zovem se"],
    "lessons": [1, 3, 4],
    "senses": [{"translations": ["звать"], "context": "Без se можно окликнуть или позвать кого-либо."}, {"translations": ["называться", "звать по имени"], "context": "Zvati se при представлении переводится «меня/тебя зовут».", "example": {"sr": "Zovem se Ana.", "ru": "Меня зовут Ана."}}],
    "grammar": "Настоящее время: zovem, zoveš, zove, zovemo, zovete, zovu. В zovem, zovemo и zovete ударение на первом о. С se — представление по имени."
  },
  {
    "id": "ćao",
    "lemma": "ćao",
    "partOfSpeech": "междометие",
    "pronunciation": {"text": "чАо", "status": "verified", "sources": ["https://en.wiktionary.org/wiki/%C4%87ao#Serbo-Croatian"]},
    "forms": [],
    "lessons": [3],
    "senses": [{"translations": ["привет", "пока"], "context": "Неформальное приветствие или прощание.", "example": {"sr": "Ćao, Ana!", "ru": "Привет, Ана!"}}]
  },
  {
    "id": "čas",
    "lemma": "čas",
    "partOfSpeech": "существительное, м. р.",
    "pronunciation": {"text": "чАс", "status": "verified", "sources": ["https://en.wiktionary.org/wiki/%C4%8Das#Serbo-Croatian"]},
    "forms": ["časovi", "času"],
    "lessons": [2, 4],
    "senses": [{"translations": ["урок", "занятие", "занятия", "уроки"], "context": "Занятие с преподавателем. Для урока как раздела учебника — lekcija.", "example": {"sr": "Čas srpskog jezika.", "ru": "Урок сербского языка."}}, {"translations": ["час", "момент"], "context": "Для длительности ровно в 60 минут обычно употребляется sat."}],
    "grammar": "Именительный множественного числа — časovi. Času — местный падеж ед. числа."
  },
  {
    "id": "šta",
    "lemma": "šta",
    "partOfSpeech": "местоимение",
    "pronunciation": {"text": "штА", "status": "verified", "sources": ["https://en.wiktionary.org/wiki/%C5%A1ta#Serbo-Croatian"]},
    "forms": ["čemu"],
    "lessons": [1, 3],
    "senses": [{"translations": ["что"]}],
    "grammar": "Čemu — дательный или местный падеж (чЕму). В nema na čemu — местный после na."
  },
  {
    "id": "ženski",
    "lemma": "ženski",
    "partOfSpeech": "прилагательное",
    "pronunciation": {"text": "жЕнски", "status": "verified", "sources": ["https://en.wiktionary.org/wiki/%C5%BEenski#Serbo-Croatian"]},
    "forms": [],
    "lessons": [2],
    "senses": [{"translations": ["женский"]}]
  },
  {
    "id": "institut",
    "lemma": "institut",
    "partOfSpeech": "существительное, м. р.",
    "pronunciation": {"text": "инстИтут", "status": "verified", "sources": ["https://en.wiktionary.org/wiki/institut#Serbo-Croatian"]},
    "forms": ["instituti", "institutu"],
    "lessons": [4],
    "senses": [{"translations": ["институт"], "context": "Научное учреждение или специализированный учебный центр, например языковой.", "example": {"sr": "U institutu sam.", "ru": "Я в институте."}}],
    "grammar": "Именительный множественного числа — instituti. Institutu — местный падеж ед. числа."
  },
  {
    "id": "fakultet",
    "lemma": "fakultet",
    "partOfSpeech": "существительное, м. р.",
    "pronunciation": {"text": "факУлтет", "status": "verified", "sources": ["https://en.wiktionary.org/wiki/fakultet#Serbo-Croatian"]},
    "forms": ["fakulteti", "fakultetu"],
    "lessons": [4],
    "senses": [{"translations": ["факультет"], "context": "Учебное подразделение университета.", "example": {"sr": "Ovo je naš fakultet.", "ru": "Это наш факультет."}}, {"translations": ["вуз", "институт"], "context": "В разговоре о месте учёбы. Для университета в целом используют univerzitet.", "example": {"sr": "Idem na fakultet.", "ru": "Я иду в институт."}}],
    "grammar": "Именительный множественного числа — fakulteti. Fakultetu — местный падеж ед. числа."
  },
  {
    "id": "univerzitet",
    "lemma": "univerzitet",
    "partOfSpeech": "существительное, м. р.",
    "pronunciation": {"text": "универзИтет", "status": "verified", "sources": ["https://en.wiktionary.org/wiki/univerzitet#Serbo-Croatian"]},
    "forms": ["univerziteti"],
    "lessons": [4],
    "senses": [{"translations": ["университет"], "context": "Университет в целом, включая разные факультеты.", "example": {"sr": "Univerzitet u Beogradu", "ru": "Белградский университет"}}],
    "grammar": "Именительный множественного числа — univerziteti."
  },
  {
    "id": "učionica",
    "lemma": "učionica",
    "partOfSpeech": "существительное, ж. р.",
    "pronunciation": {"text": "учиОница", "status": "verified", "sources": ["https://en.wiktionary.org/wiki/učionica#Serbo-Croatian"]},
    "forms": ["učionice", "učionici"],
    "lessons": [4],
    "senses": [{"translations": ["аудитория", "классная комната", "аудитории"], "context": "Помещение для занятий. Группа учащихся в диалоге — grupa.", "example": {"sr": "Studenti su u učionici.", "ru": "Студенты в аудитории."}}],
    "grammar": "Именительный множественного числа — učionice. Učionici — местный падеж ед. числа."
  },
  {
    "id": "grupa",
    "lemma": "grupa",
    "partOfSpeech": "существительное, ж. р.",
    "pronunciation": {"text": "грУпа", "status": "verified", "sources": ["https://en.wiktionary.org/wiki/grupa#Serbo-Croatian"]},
    "forms": ["grupe"],
    "lessons": [4],
    "senses": [{"translations": ["группа", "группы"]}],
    "grammar": "Именительный множественного числа — grupe."
  },
  {
    "id": "kolega",
    "lemma": "kolega",
    "partOfSpeech": "существительное, м. р.",
    "pronunciation": {"text": "колЕга", "status": "verified", "sources": ["https://en.wiktionary.org/wiki/kolega#Serbo-Croatian"]},
    "forms": ["kolege"],
    "lessons": [4],
    "senses": [{"translations": ["коллега", "однокурсник"], "context": "На работе — коллега, на занятиях — однокурсник.", "example": {"sr": "Ovo je moj kolega.", "ru": "Это мой однокурсник."}}],
    "grammar": "Именительный множественного числа — kolege. Мужской род, несмотря на окончание -a."
  },
  {
    "id": "koleginica",
    "lemma": "koleginica",
    "partOfSpeech": "существительное, ж. р.",
    "pronunciation": {"text": "колЕгиница", "status": "verified", "sources": ["https://govoridictionaries.com/sr-en/koleginica"]},
    "forms": ["koleginice"],
    "lessons": [4],
    "senses": [{"translations": ["коллега", "однокурсница"], "context": "На работе — коллега, в вузе — однокурсница.", "example": {"sr": "Ovo je moja koleginica.", "ru": "Это моя однокурсница."}}],
    "grammar": "Именительный множественного числа — koleginice."
  },
  {
    "id": "polaznik",
    "lemma": "polaznik",
    "partOfSpeech": "существительное, м. р.",
    "pronunciation": {"text": "пОлазник", "status": "verified", "sources": ["https://en.wiktionary.org/wiki/polaznik#Serbo-Croatian"]},
    "forms": ["polaznici"],
    "lessons": [4],
    "senses": [{"translations": ["слушатель", "участник курса"], "context": "Так называют того, кто посещает курс или программу обучения.", "example": {"sr": "Ja sam polaznik kursa.", "ru": "Я слушатель курса."}}],
    "grammar": "Именительный множественного числа — polaznici."
  },
  {
    "id": "škola",
    "lemma": "škola",
    "partOfSpeech": "существительное, ж. р.",
    "pronunciation": {"text": "шкОла", "status": "verified", "sources": ["https://en.wiktionary.org/wiki/škola#Serbo-Croatian"]},
    "forms": ["škole"],
    "lessons": [4],
    "senses": [{"translations": ["школа", "школы"]}],
    "grammar": "Именительный множественного числа — škole."
  },
  {
    "id": "kurs",
    "lemma": "kurs",
    "partOfSpeech": "существительное, м. р.",
    "pronunciation": {"text": "кУрс", "status": "verified", "sources": ["https://en.wiktionary.org/wiki/kurs#Serbo-Croatian"]},
    "forms": ["kursevi", "kursa"],
    "lessons": [4],
    "senses": [{"translations": ["курс"]}],
    "grammar": "Именительный множественного числа — kursevi. Kursa — родительный ед. числа."
  },
  {
    "id": "grad",
    "lemma": "grad",
    "partOfSpeech": "существительное, м. р.",
    "pronunciation": {"text": "грАд", "status": "verified", "sources": ["https://en.wiktionary.org/wiki/grad#Serbo-Croatian"]},
    "forms": ["gradovi"],
    "lessons": [4],
    "senses": [{"translations": ["город", "города"]}],
    "grammar": "Именительный множественного числа — gradovi."
  },
  {
    "id": "ključ",
    "lemma": "ključ",
    "partOfSpeech": "существительное, м. р.",
    "pronunciation": {"text": "клЮч", "status": "verified", "sources": ["https://en.wiktionary.org/wiki/ključ#Serbo-Croatian"]},
    "forms": ["ključevi"],
    "lessons": [4],
    "senses": [{"translations": ["ключ", "ключи"], "context": "Ključevi — несколько ключей.", "example": {"sr": "Gde su tvoji ključevi?", "ru": "Где твои ключи?"}}],
    "grammar": "Именительный множественного числа — ključevi."
  },
  {
    "id": "stan",
    "lemma": "stan",
    "partOfSpeech": "существительное, м. р.",
    "pronunciation": {"text": "стАн", "status": "verified", "sources": ["https://en.wiktionary.org/wiki/stan#Serbo-Croatian"]},
    "forms": ["stanovi"],
    "lessons": [4],
    "senses": [{"translations": ["квартира", "квартиры"]}],
    "grammar": "Именительный множественного числа — stanovi."
  },
  {
    "id": "muž",
    "lemma": "muž",
    "partOfSpeech": "существительное, м. р.",
    "pronunciation": {"text": "мУж", "status": "verified", "sources": ["https://en.wiktionary.org/wiki/muž#Serbo-Croatian"]},
    "forms": ["muževi"],
    "lessons": [4],
    "senses": [{"translations": ["муж", "мужья"]}],
    "grammar": "Именительный множественного числа — muževi."
  },
  {
    "id": "broj",
    "lemma": "broj",
    "partOfSpeech": "существительное, м. р.",
    "pronunciation": {"text": "брОй", "status": "verified", "sources": ["https://en.wiktionary.org/wiki/broj#Serbo-Croatian"]},
    "forms": ["brojevi"],
    "lessons": [4],
    "senses": [{"translations": ["число", "числа"], "context": "При счёте или в математике.", "example": {"sr": "Pet je broj.", "ru": "Пять — это число."}}, {"translations": ["номер", "номера"], "context": "Для обозначения телефона, дома или документа.", "example": {"sr": "Koji je vaš broj telefona?", "ru": "Какой у вас номер телефона?"}}],
    "grammar": "Именительный множественного числа — brojevi."
  },
  {
    "id": "kraj",
    "lemma": "kraj",
    "partOfSpeech": "существительное, м. р.",
    "pronunciation": {"text": "крАй", "status": "verified", "sources": ["https://en.wiktionary.org/wiki/kraj#Serbo-Croatian"]},
    "forms": ["krajevi"],
    "lessons": [4],
    "senses": [{"translations": ["конец", "концы"], "context": "Завершение события или последняя часть чего-либо.", "example": {"sr": "Ovo je kraj časa.", "ru": "Это конец занятия."}}, {"translations": ["район", "районы"], "context": "Часть города, где живут или часто бывают.", "example": {"sr": "Živim u ovom kraju.", "ru": "Я живу в этом районе."}}, {"translations": ["край", "края"], "context": "Местность или родные места.", "example": {"sr": "Ovo je moj rodni kraj.", "ru": "Это мой родной край."}}],
    "grammar": "Именительный множественного числа — krajevi."
  },
  {
    "id": "nož",
    "lemma": "nož",
    "partOfSpeech": "существительное, м. р.",
    "pronunciation": {"text": "нОж", "status": "verified", "sources": ["https://en.wiktionary.org/wiki/nož#Serbo-Croatian"]},
    "forms": ["noževi"],
    "lessons": [4],
    "senses": [{"translations": ["нож", "ножи"]}],
    "grammar": "Именительный множественного числа — noževi."
  },
  {
    "id": "konj",
    "lemma": "konj",
    "partOfSpeech": "существительное, м. р.",
    "pronunciation": {"text": "кОнь", "status": "verified", "sources": ["https://en.wiktionary.org/wiki/konj#Serbo-Croatian"]},
    "forms": ["konji"],
    "lessons": [4],
    "senses": [{"translations": ["лошадь", "конь", "лошади"]}],
    "grammar": "Именительный множественного числа — konji."
  },
  {
    "id": "pas",
    "lemma": "pas",
    "partOfSpeech": "существительное, м. р.",
    "pronunciation": {"text": "пАс", "status": "verified", "sources": ["https://en.wiktionary.org/wiki/pas#Serbo-Croatian"]},
    "forms": ["psi"],
    "lessons": [4],
    "senses": [{"translations": ["собака", "собаки"]}],
    "grammar": "Именительный множественного числа — psi."
  },
  {
    "id": "čovek",
    "lemma": "čovek",
    "partOfSpeech": "существительное, м. р.",
    "pronunciation": {"text": "чОвек", "status": "verified", "sources": ["https://en.wiktionary.org/wiki/čovek#Serbo-Croatian"]},
    "forms": ["ljudi"],
    "lessons": [4],
    "senses": [{"translations": ["человек", "люди"]}],
    "grammar": "Именительный множественного числа — ljudi."
  },
  {
    "id": "mesto",
    "lemma": "mesto",
    "partOfSpeech": "существительное, ср. р.",
    "pronunciation": {"text": "мЕсто", "status": "verified", "sources": ["https://en.wiktionary.org/wiki/mesto#Serbo-Croatian"]},
    "forms": ["mesta"],
    "lessons": [4],
    "senses": [{"translations": ["место", "места"], "context": "Конкретное место, например сиденье в автобусе.", "example": {"sr": "Da li je ovo mesto slobodno?", "ru": "Это место свободно?"}}, {"translations": ["населённый пункт", "населённые пункты"], "context": "Город или село, например в анкете.", "example": {"sr": "Mesto rođenja", "ru": "Место рождения"}}],
    "grammar": "Именительный множественного числа — mesta."
  },
  {
    "id": "pismo",
    "lemma": "pismo",
    "partOfSpeech": "существительное, ср. р.",
    "pronunciation": {"text": "пИсмо", "status": "verified", "sources": ["https://en.wiktionary.org/wiki/pismo#Serbo-Croatian"]},
    "forms": ["pisma"],
    "lessons": [4],
    "senses": [{"translations": ["письмо", "письма"]}],
    "grammar": "Именительный множественного числа — pisma."
  },
  {
    "id": "jezero",
    "lemma": "jezero",
    "partOfSpeech": "существительное, ср. р.",
    "pronunciation": {"text": "йЕзеро", "status": "verified", "sources": ["https://govoridictionaries.com/sr-en/jezero"]},
    "forms": ["jezera"],
    "lessons": [4],
    "senses": [{"translations": ["озеро", "озёра"]}],
    "grammar": "Именительный множественного числа — jezera."
  },
  {
    "id": "dete",
    "lemma": "dete",
    "partOfSpeech": "существительное, ср. р.",
    "pronunciation": {"text": "дЕте", "status": "verified", "sources": ["https://en.wiktionary.org/wiki/dete#Serbo-Croatian"]},
    "forms": ["deca"],
    "lessons": [4],
    "senses": [{"translations": ["ребёнок", "дети"]}],
    "grammar": "Собирательная форма в значении множественного числа — deca."
  },
  {
    "id": "jednina",
    "lemma": "jednina",
    "partOfSpeech": "существительное, ж. р.",
    "pronunciation": {"text": "йеднИна", "status": "verified", "sources": ["https://en.wiktionary.org/wiki/jednina#Serbo-Croatian"]},
    "forms": [],
    "lessons": [4],
    "senses": [{"translations": ["единственное число"], "context": "Так называется форма для одного человека или предмета.", "example": {"sr": "Jednina — student.", "ru": "Единственное число — студент."}}]
  },
  {
    "id": "množina",
    "lemma": "množina",
    "partOfSpeech": "существительное, ж. р.",
    "pronunciation": {"text": "множИна", "status": "verified", "sources": ["https://en.wiktionary.org/wiki/množina#Serbo-Croatian"]},
    "forms": [],
    "lessons": [4],
    "senses": [{"translations": ["множественное число"], "context": "Так называется форма для нескольких людей или предметов.", "example": {"sr": "Množina — studenti.", "ru": "Множественное число — студенты."}}]
  },
  {
    "id": "novinarka",
    "lemma": "novinarka",
    "partOfSpeech": "существительное, ж. р.",
    "pronunciation": {"text": "нОвинарка", "status": "verified", "sources": ["https://en.wiktionary.org/wiki/novinarka#Serbo-Croatian"]},
    "forms": ["novinarke"],
    "lessons": [4],
    "senses": [{"translations": ["журналистка"]}],
    "grammar": "Именительный множественного числа — novinarke."
  },
  {
    "id": "ući",
    "lemma": "ući",
    "partOfSpeech": "глагол",
    "pronunciation": {"text": "Учи", "status": "verified", "sources": ["https://en.wiktionary.org/wiki/ući#Serbo-Croatian"]},
    "forms": ["uđite"],
    "lessons": [4],
    "senses": [{"translations": ["войти", "входите"], "context": "Uđite — приглашение войти для одного человека на вы или для группы.", "example": {"sr": "Izvolite, uđite!", "ru": "Проходите, пожалуйста!"}}],
    "grammar": "Uđite — приглашение войти, на вы. Ударение формы uđite требует сверки."
  },
  {
    "id": "studirati",
    "lemma": "studirati",
    "partOfSpeech": "глагол",
    "pronunciation": {"text": "студИрати", "status": "verified", "sources": ["https://en.wiktionary.org/wiki/studirati#Serbo-Croatian"]},
    "forms": ["studiram"],
    "lessons": [4],
    "senses": [{"translations": ["учиться в вузе"], "context": "О высшем образовании. О школьнике обычно говорят ide u školu.", "example": {"sr": "Studiram na fakultetu.", "ru": "Я учусь в вузе."}}, {"translations": ["изучать"], "context": "Указывает на выбранную специальность или дисциплину.", "example": {"sr": "Studiram medicinu.", "ru": "Я изучаю медицину."}}],
    "grammar": "Studiram — я учусь в вузе. Ударение формы studiram требует сверки."
  },
  {
    "id": "završiti",
    "lemma": "završiti",
    "partOfSpeech": "глагол",
    "pronunciation": {"text": "завр́шити", "status": "verified", "sources": ["https://en.wiktionary.org/wiki/završiti#Serbo-Croatian"]},
    "forms": ["završio", "završila"],
    "lessons": [4],
    "senses": [{"translations": ["закончить", "завершить"], "context": "Довести дело до конца.", "example": {"sr": "Završila sam posao.", "ru": "Я закончила работу."}}, {"translations": ["окончить"], "context": "Получить образование в учебном заведении.", "example": {"sr": "Završio sam fakultet.", "ru": "Я окончил вуз."}}],
    "grammar": "Završio sam / završila sam — я окончил / окончила. Ударение форм završio и završila требует сверки."
  },
  {
    "id": "strani",
    "lemma": "strani",
    "partOfSpeech": "прилагательное",
    "pronunciation": {"text": "стрАни", "status": "verified", "sources": ["https://en.wiktionary.org/wiki/stran#Serbo-Croatian"]},
    "forms": ["strane"],
    "lessons": [4],
    "senses": [{"translations": ["иностранный"]}],
    "grammar": "Strane — в сочетании za strane jezike, винительный мн. числа."
  },
  {
    "id": "za",
    "lemma": "za",
    "partOfSpeech": "предлог",
    "pronunciation": {"text": "за", "status": "verified", "sources": ["https://en.wiktionary.org/wiki/za#Serbo-Croatian"]},
    "forms": [],
    "lessons": [4],
    "senses": [{"translations": ["для"], "context": "В названии учреждения указывает на его назначение.", "example": {"sr": "Institut za strane jezike", "ru": "Институт иностранных языков"}}],
    "grammar": "Обычно без собственного ударения."
  },
  {
    "id": "tu",
    "lemma": "tu",
    "partOfSpeech": "наречие",
    "pronunciation": {"text": "тУ", "status": "verified", "sources": ["https://en.wiktionary.org/wiki/tu#Serbo-Croatian"]},
    "forms": [],
    "lessons": [4],
    "senses": [{"translations": ["здесь", "тут"], "context": "О месте рядом или в указанной точке.", "example": {"sr": "Moji prijatelji su tu.", "ru": "Мои друзья здесь."}}]
  },
  {
    "id": "petar",
    "lemma": "Petar",
    "partOfSpeech": "имя собственное",
    "pronunciation": {"text": "ПЕтар", "status": "verified", "sources": ["https://en.wiktionary.org/wiki/Petar#Serbo-Croatian"]},
    "forms": [],
    "lessons": [4],
    "senses": [{"translations": ["Петар"]}]
  },
  {
    "id": "milan",
    "lemma": "Milan",
    "partOfSpeech": "имя собственное",
    "pronunciation": {"text": "МИлан", "status": "verified", "sources": ["https://en.wiktionary.org/wiki/Milan#Serbo-Croatian"]},
    "forms": [],
    "lessons": [4],
    "senses": [{"translations": ["Милан"]}]
  },
  {
    "id": "jović",
    "lemma": "Jović",
    "partOfSpeech": "фамилия",
    "pronunciation": {"text": "ЙОвич", "status": "verified", "sources": ["https://en.wiktionary.org/wiki/Jović#Serbo-Croatian"]},
    "forms": [],
    "lessons": [4],
    "senses": [{"translations": ["Йович"]}]
  },
  {
    "id": "marija",
    "lemma": "Marija",
    "partOfSpeech": "имя собственное",
    "pronunciation": {"text": "МАрийа", "status": "verified", "sources": ["https://en.wiktionary.org/wiki/Marija#Serbo-Croatian"]},
    "forms": [],
    "lessons": [4],
    "senses": [{"translations": ["Мария"]}]
  },
  {
    "id": "papas",
    "lemma": "Papas",
    "partOfSpeech": "фамилия",
    "pronunciation": {"text": "ПАпас", "status": "pending", "sources": []},
    "forms": [],
    "lessons": [4],
    "senses": [{"translations": ["Папас"]}]
  },
  {
    "id": "nina",
    "lemma": "Nina",
    "partOfSpeech": "имя собственное",
    "pronunciation": {"text": "НИна", "status": "pending", "sources": []},
    "forms": [],
    "lessons": [4],
    "senses": [{"translations": ["Нина"]}]
  },
  {
    "id": "ivanovna",
    "lemma": "Ivanovna",
    "partOfSpeech": "отчество",
    "pronunciation": {"text": "ИвАновна", "status": "pending", "sources": []},
    "forms": [],
    "lessons": [4],
    "senses": [{"translations": ["Ивановна"]}]
  },
  {
    "id": "rodrigez",
    "lemma": "Rodrigez",
    "partOfSpeech": "фамилия",
    "pronunciation": {"text": "РодрИгез", "status": "pending", "sources": []},
    "forms": [],
    "lessons": [4],
    "senses": [{"translations": ["Родригес"]}]
  },
  {
    "id": "pablo",
    "lemma": "Pablo",
    "partOfSpeech": "имя собственное",
    "pronunciation": {"text": "ПАбло", "status": "pending", "sources": []},
    "forms": [],
    "lessons": [4],
    "senses": [{"translations": ["Пабло"]}]
  },
  {
    "id": "aleksandar",
    "lemma": "Aleksandar",
    "partOfSpeech": "имя собственное",
    "pronunciation": {"text": "АлексАндар", "status": "verified", "sources": ["https://en.wiktionary.org/wiki/Aleksandar#Serbo-Croatian"]},
    "forms": [],
    "lessons": [4],
    "senses": [{"translations": ["Александр"]}]
  },
  {
    "id": "maja",
    "lemma": "Maja",
    "partOfSpeech": "имя собственное",
    "pronunciation": {"text": "МАйа", "status": "pending", "sources": []},
    "forms": [],
    "lessons": [4],
    "senses": [{"translations": ["Майя"]}]
  },
  {
    "id": "sonja",
    "lemma": "Sonja",
    "partOfSpeech": "имя собственное",
    "pronunciation": {"text": "СОня", "status": "verified", "sources": ["https://govoridictionaries.com/sr-en/Sonja"]},
    "forms": [],
    "lessons": [4],
    "senses": [{"translations": ["Соня"]}]
  },
  {
    "id": "nikola",
    "lemma": "Nikola",
    "partOfSpeech": "имя собственное",
    "pronunciation": {"text": "НИкола", "status": "verified", "sources": ["https://en.wiktionary.org/wiki/Nikola#Serbo-Croatian"]},
    "forms": [],
    "lessons": [4],
    "senses": [{"translations": ["Никола"]}]
  },
  {
    "id": "na-času",
    "lemma": "na času",
    "partOfSpeech": "выражение",
    "pronunciation": {"text": "на чАсу", "status": "verified", "sources": ["https://en.wiktionary.org/wiki/čas#Serbo-Croatian", "https://en.wiktionary.org/wiki/na#Serbo-Croatian"]},
    "forms": [],
    "lessons": [4],
    "senses": [{"translations": ["на занятии", "на уроке"]}]
  },
  {
    "id": "u-učionici",
    "lemma": "u učionici",
    "partOfSpeech": "выражение",
    "pronunciation": {"text": "у учиОници", "status": "pending", "sources": ["https://govoridictionaries.com/sr-en/u", "https://en.wiktionary.org/wiki/učionica#Serbo-Croatian"]},
    "forms": [],
    "lessons": [4],
    "senses": [{"translations": ["в аудитории", "в классе"], "context": "Где? В помещении для занятий.", "example": {"sr": "Prva grupa je u učionici.", "ru": "Первая группа в аудитории."}}]
  },
  {
    "id": "u-institutu",
    "lemma": "u institutu",
    "partOfSpeech": "выражение",
    "pronunciation": {"text": "у инстИтуту", "status": "pending", "sources": ["https://govoridictionaries.com/sr-en/u", "https://en.wiktionary.org/wiki/institut#Serbo-Croatian"]},
    "forms": [],
    "lessons": [4],
    "senses": [{"translations": ["в институте"], "context": "Где? Человек уже находится в институте.", "example": {"sr": "U institutu sam.", "ru": "Я в институте."}}],
    "grammar": "Где? Местный падеж."
  },
  {
    "id": "na-fakultet",
    "lemma": "na fakultet",
    "partOfSpeech": "выражение",
    "pronunciation": {"text": "на факУлтет", "status": "pending", "sources": ["https://en.wiktionary.org/wiki/na#Serbo-Croatian", "https://en.wiktionary.org/wiki/fakultet#Serbo-Croatian"]},
    "forms": [],
    "lessons": [4],
    "senses": [{"translations": ["в вуз", "на факультет", "в институт"], "context": "Куда? Так говорят, когда идут на занятия в вуз.", "example": {"sr": "Idem na fakultet.", "ru": "Я иду в институт."}}],
    "grammar": "Куда? Направление движения."
  },
  {
    "id": "na-fakultetu",
    "lemma": "na fakultetu",
    "partOfSpeech": "выражение",
    "pronunciation": {"text": "на факУлтету", "status": "pending", "sources": ["https://en.wiktionary.org/wiki/na#Serbo-Croatian", "https://en.wiktionary.org/wiki/fakultet#Serbo-Croatian"]},
    "forms": [],
    "lessons": [4],
    "senses": [{"translations": ["в вузе", "на факультете", "в институте"], "context": "Где? О месте учёбы в вузе.", "example": {"sr": "Studiram na fakultetu.", "ru": "Я учусь в институте."}}],
    "grammar": "Где? Место учёбы."
  },
  {
    "id": "polaznik-kursa",
    "lemma": "polaznik kursa",
    "partOfSpeech": "выражение",
    "pronunciation": {"text": "пОлазник кУрса", "status": "components", "sources": ["https://en.wiktionary.org/wiki/polaznik#Serbo-Croatian", "https://govoridictionaries.com/sr-en/kurs"]},
    "forms": [],
    "lessons": [4],
    "senses": [{"translations": ["слушатель курса"]}]
  },
  {
    "id": "institut-za-strane-jezike",
    "lemma": "Institut za strane jezike",
    "partOfSpeech": "название учреждения",
    "pronunciation": {"text": "инстИтут за стрАне йЕзике", "status": "pending", "sources": ["https://en.wiktionary.org/wiki/institut#Serbo-Croatian", "https://en.wiktionary.org/wiki/za#Serbo-Croatian", "https://en.wiktionary.org/wiki/stran#Serbo-Croatian", "https://govoridictionaries.com/sr-en/jezik"]},
    "forms": [],
    "lessons": [4],
    "senses": [{"translations": ["Институт иностранных языков"]}]
  },
  {
    "id": "univerzitet-u-beogradu",
    "lemma": "Univerzitet u Beogradu",
    "partOfSpeech": "название учреждения",
    "pronunciation": {"text": "универзИтет у беОграду", "status": "components", "sources": ["https://en.wiktionary.org/wiki/univerzitet#Serbo-Croatian", "https://govoridictionaries.com/sr-en/u", "https://en.wiktionary.org/wiki/Beograd#Serbo-Croatian"]},
    "forms": [],
    "lessons": [4],
    "senses": [{"translations": ["Белградский университет"]}]
  },
  {
    "id": "izvolite-uđite",
    "lemma": "Izvolite, uđite",
    "partOfSpeech": "выражение",
    "pronunciation": {"text": "извОлите, Уджите", "status": "pending", "sources": ["https://govoridictionaries.com/sr-en/izvoleti", "https://govoridictionaries.com/sr-en/izvolite", "https://en.wiktionary.org/wiki/ući#Serbo-Croatian"]},
    "forms": [],
    "lessons": [4],
    "senses": [{"translations": ["проходите, пожалуйста", "входите, пожалуйста"]}]
  },
  {
    "id": "kako-se-zovu",
    "lemma": "Kako se zovu",
    "partOfSpeech": "выражение",
    "pronunciation": {"text": "кАко се зОву", "status": "components", "sources": ["https://govoridictionaries.com/sr-en/kako", "https://govoridictionaries.com/sr-en/se", "https://en.wiktionary.org/wiki/zovu#Serbo-Croatian"]},
    "forms": [],
    "lessons": [4],
    "senses": [{"translations": ["как их зовут?"], "context": "Спрашиваем об именах нескольких людей.", "example": {"sr": "Kako se zovu vaši prijatelji? — Zovu se Petar i Milan.", "ru": "Как зовут ваших друзей? — Их зовут Петар и Милан."}}]
  },
  {
    "id": "ko-nije-ovde",
    "lemma": "Ko nije ovde",
    "partOfSpeech": "выражение",
    "pronunciation": {"text": "кО нИйе Овде", "status": "components", "sources": ["https://govoridictionaries.com/sr-en/ko", "https://en.wiktionary.org/wiki/nije#Serbo-Croatian", "https://govoridictionaries.com/sr-en/ovde"]},
    "forms": [],
    "lessons": [4],
    "senses": [{"translations": ["кого здесь нет?"], "context": "По-сербски буквально спрашивают «Кто не здесь?». В ответе нужен именительный падеж.", "example": {"sr": "Ko nije ovde? — Petar nije ovde.", "ru": "Кого здесь нет? — Петара."}}]
  },
  {
    "id": "nisu-svi-ovde",
    "lemma": "Nisu svi ovde",
    "partOfSpeech": "выражение",
    "pronunciation": {"text": "нИсу свИ Овде", "status": "components", "sources": ["https://en.wiktionary.org/wiki/nisu#Serbo-Croatian", "https://en.wiktionary.org/wiki/svi#Serbo-Croatian", "https://govoridictionaries.com/sr-en/ovde"]},
    "forms": [],
    "lessons": [4],
    "senses": [{"translations": ["не все здесь"], "context": "Отсутствует хотя бы один человек. Для «никого здесь нет» говорят Ovde nema nikoga.", "example": {"sr": "Da li su svi ovde? — Nisu svi ovde.", "ru": "Все здесь? — Не все."}}]
  },
  {
    "id": "u-institut",
    "lemma": "u institut",
    "partOfSpeech": "выражение",
    "pronunciation": {"text": "у инстИтут", "status": "pending", "sources": ["https://govoridictionaries.com/sr-en/u", "https://en.wiktionary.org/wiki/institut#Serbo-Croatian"]},
    "forms": [],
    "lessons": [4],
    "senses": [{"translations": ["в институт"], "context": "Куда? Речь о конкретном институте, например языковом.", "example": {"sr": "Idem u institut.", "ru": "Я иду в институт."}}],
    "grammar": "Куда? Винительный падеж."
  },
  {
    "id": "kako-se-zovete",
    "lemma": "Kako se zovete",
    "partOfSpeech": "выражение",
    "pronunciation": {"text": "кАко се зОвете", "status": "components", "sources": ["https://govoridictionaries.com/sr-en/kako", "https://govoridictionaries.com/sr-en/se", "https://en.wiktionary.org/wiki/zovete#Serbo-Croatian"]},
    "forms": [],
    "lessons": [1, 3, 4],
    "senses": [{"translations": ["как вас зовут?"], "context": "Вежливо к одному человеку или к нескольким людям.", "example": {"sr": "Kako se zovete? — Zovem se Milan.", "ru": "Как вас зовут? — Меня зовут Милан."}}]
  },
  {
    "id": "kako-se-zove",
    "lemma": "Kako se zove",
    "partOfSpeech": "выражение",
    "pronunciation": {"text": "кАко се зОве", "status": "components", "sources": ["https://govoridictionaries.com/sr-en/kako", "https://govoridictionaries.com/sr-en/se", "https://en.wiktionary.org/wiki/zove#Serbo-Croatian"]},
    "forms": [],
    "lessons": [4],
    "senses": [{"translations": ["как его зовут?", "как её зовут?", "как его или её зовут?"], "context": "Спрашиваем об одном человеке. Вопрос одинаков для мужчины и женщины.", "example": {"sr": "Kako se zove vaša drugarica? — Zove se Ana.", "ru": "Как зовут вашу подругу? — Её зовут Ана."}}]
  },
  {
    "id": "zove-se",
    "lemma": "Zove se",
    "partOfSpeech": "выражение",
    "pronunciation": {"text": "зОве се", "status": "components", "sources": ["https://govoridictionaries.com/sr-en/se", "https://en.wiktionary.org/wiki/zove#Serbo-Croatian"]},
    "forms": [],
    "lessons": [4],
    "senses": [{"translations": ["его зовут", "её зовут"], "context": "Представляем одного человека. После местоимения se ставим перед глаголом.", "example": {"sr": "Zove se Nina. Ona se zove Nina.", "ru": "Её зовут Нина. Оба варианта равнозначны."}}]
  },
  {
    "id": "zovu-se",
    "lemma": "Zovu se",
    "partOfSpeech": "выражение",
    "pronunciation": {"text": "зОву се", "status": "components", "sources": ["https://govoridictionaries.com/sr-en/se", "https://en.wiktionary.org/wiki/zovu#Serbo-Croatian"]},
    "forms": [],
    "lessons": [4],
    "senses": [{"translations": ["их зовут"], "context": "Представляем нескольких людей. После местоимения se ставим перед глаголом.", "example": {"sr": "Zovu se Maja i Sonja.", "ru": "Их зовут Майя и Соня."}}]
  }
];
