# Конвейер ИИ-агентов, который сам ведёт разработку

[English version](#ai-agent-pipeline-that-runs-software-development) · [Что построено](#что-построено-конвейером) · [Как устроен](#как-устроен-штаб) · [На чём держится доверие](#на-чём-держится-доверие) · [Цифры по неделям](#работа-конвейера-по-неделям) · [Беру заказы](#беру-заказы)

Строю и веду **«Штаб»** — конвейер агентов Claude, который ведёт цикл разработки: задача текстом → агент-исполнитель пишет код и открывает PR → автопроверки → агент-ревьюер даёт вердикт → я сливаю с телефона. Коммерческого опыта разработки у меня нет, код не читаю — правильность доказывается поведением: тестами, прогоном в браузере, проверкой другим агентом и приёмкой. Правило одно: **чем выше цена ошибки, тем меньше автономии у агента**.

| 9 приложений и бот | 600+ слитых PR агентов | ≈ 2,7 $ | 256 решений |
|:---:|:---:|:---:|:---:|
| на конвейере, два — с сервером | с 01.10.2026 | крупная задача по медиане | каждая развилка записана с «почему так» |

<sub>Цифры на 25.12.2026. Доллары — не счёт, а оценка объёма работы: <a href="#откуда-доллары">откуда они</a>.</sub>

```mermaid
flowchart LR
    T["Задача текстом<br>или сообщение боту"] --> S["Спецификатор<br>признаки «готово»"]
    S --> Q["Очередь"]
    Q --> E["Исполнитель<br>код, тесты, снимки экранов"]
    E --> C["Автопроверки"]
    C --> R["Ревьюер<br>вердикт"]
    R --> H["Человек<br>«слить» с телефона"]
    H -->|"следующая задача стартует сама"| Q
    H --> P["Приёмщик<br>проходит слитое<br>как пользователь"]
    P -.->|"находки — задачами"| S
    W["Ретро · аналитик · консультант"] -.->|"правят инструкции,<br>предлагают задачи"| S
```

## Что построено конвейером

<p align="center">
  <img src="img/fishki-table-phone.png" alt="«Фишки»: стол против ботов на телефоне" height="400">
  &nbsp;&nbsp;
  <img src="img/fishki-trainer-charts.png" alt="«Фишки»: тренажёр, префлоп-чарты" height="400">
  &nbsp;&nbsp;
  <img src="img/fishki-evening.png" alt="«Фишки»: итог вечера и история раздач" height="400">
</p>
<p align="center">
  <img src="img/fishki-table-desktop.png" alt="«Фишки»: стол против ботов на компьютере" width="720">
</p>
<p align="center">
  <img src="img/fishki-trainer-calc.png" alt="«Фишки»: калькулятор шансов на компьютере, гамма «Клуб»" width="720">
</p>
<p align="center">
  <img src="img/fishki-constructor-5boards.png" alt="«Фишки»: своя игра из конструктора — пять бордов" height="400">
  &nbsp;&nbsp;
  <img src="img/fishki-bomb-pot.png" alt="«Фишки»: бомб-пот на два борда" height="400">
  &nbsp;&nbsp;
  <img src="img/fishki-tournament-break.png" alt="«Фишки»: турнир, перерыв по расписанию" height="400">
</p>
<p align="center">
  <img src="img/fishki-room-3phones.png" alt="«Фишки»: живая комната на трёх телефонах, вскрытие" height="400">
  &nbsp;
  <img src="img/fishki-casino.png" alt="«Фишки»: казино — одна рука на пять столов" height="400">
  &nbsp;
  <img src="img/fishki-own-game.png" alt="«Фишки»: редактор своей игры" height="400">
</p>
<p align="center"><sub>«Фишки»: стол против ботов на телефоне и компьютере, тренажёр, итог вечера; своя игра из конструктора на пять бордов, бомб-пот, перерыв турнира; живая комната на трёх телефонах, казино и редактор своей игры — кадры рекламного ролика, который агент снимает сценарием (`npm run promo`; данные выдуманные). Снимки экранов приходят в отчёте каждого PR. Подробнее — <a href="https://github.com/goigolden88/Magic_Fishki#readme">README «Фишек»</a>.</sub></p>

<p align="center">
  <img src="img/torgsin-room.png" alt="ТоргСин: лента споров комнаты" height="400">
  &nbsp;
  <img src="img/torgsin-pool.png" alt="ТоргСин: событие-пул, вероятность по ставкам" height="400">
  &nbsp;
  <img src="img/torgsin-bet.png" alt="ТоргСин: пари один на один со встречным кэфом" height="400">
  &nbsp;
  <img src="img/torgsin-settle.png" alt="ТоргСин: расчёт «кто кому», перевод в два шага" height="400">
</p>
<p align="center"><sub>ТоргСин: лента споров комнаты, пул с вероятностью по ставкам, пари один на один со встречным, «Расчёт» — кто кому сколько (данные выдуманные). Кадры из рекламного ролика.</sub></p>

| Проект | Что это | Чем интересен |
|---|---|---|
| **Фишки** · [код](https://github.com/goigolden88/Magic_Fishki) · [открыть](https://goigolden88.github.io/Magic_Fishki/) | онлайн-покер с друзьями и учёт покерных вечеров: комната по ссылке, каждый на своём телефоне | первый проект целиком агентами, от пустого репо. Холдем, омаха, шорт-дек, турниры; боты шести стилей, которые подстраиваются под соперника; статистика и HUD, журнал раздач, тренажёр, казино, версия для компьютера. **Конструктор своих игр** — число карт, колода, круги торгов, до пяти бордов, бомб-пот, сброс и обмен карт, стад, лоуболл; готовые Омаха-6, Куршевель, Razz, 2-7 Triple Draw. «Программа вечера» (HORSE, «8 игр») и «Часы турнира». Сервер — Cloudflare Workers |
| **ТоргСин** · [код](https://github.com/goigolden88/Torg_Sin) · [открыть](https://goigolden88.github.io/Torg_Sin/) | споры и ставки с друзьями «как Polymarket, только свой», без денег | каркас с сервером — за день; дальше этап за этапом: общий пул с коэффициентами, пари один на один, гарант, апелляция и суд присяжных жребием, «Расчёт» с минимумом переводов, торг, лот и «Выбор» (голосование вкладами), сезоны с победителями, «Повторить» прошедший спор, резервные копии комнат. Денежные правила проверены на злоупотребления до кода; 1200+ тестов |
| **Семья local-first приложений:** [Делу Время](https://github.com/goigolden88/DeluVremya), [Дневники](https://github.com/goigolden88/Dnevniki), [Трапеза](https://github.com/goigolden88/Trapeza), [Злотые](https://github.com/goigolden88/Zloty), [Авто](https://github.com/goigolden88/Avto), [Тотальный Учёт](https://github.com/goigolden88/TotalUchet) | время, обслуживание и здоровье, еда, финансы, машина, сводка всего на одном экране | работают без сервера и сети (PWA), данные — на телефоне; общее ядро [FamilyCore](https://github.com/goigolden88/FamilyCore), его новые версии расходятся по приложениям. За декабрь: **«Линия»** — планы вперёд и прошлые недели всех приложений на одной оси; **«Спросить ИИ»** — данные за период и вопрос одним текстом для любой нейросети, сама программа никуда их не шлёт; «Недавно удалённое» с кнопкой «Вернуть»; «Назад» посреди ввода не стирает набранное; деление чека на друзей; напоминания через свой сервер-будильник [Zvonok](https://github.com/goigolden88/Zvonok) — он шлёт пустой пуш и не знает ни текстов, ни данных |

<p align="center">
  <img src="img/uchet-line.png" alt="«Тотальный Учёт»: «Линия» — планы семьи впереди и «Сейчас»" height="400">
  &nbsp;&nbsp;
  <img src="img/uchet-line-past.png" alt="«Тотальный Учёт»: «Линия» — прошлые недели и месяцы" height="400">
</p>
<p align="center"><sub>«Линия» в «Тотальном Учёте»: планы всех приложений впереди, черта «Сейчас», ниже — прошлые недели и месяцы, по строке от приложения (данные выдуманные).</sub></p>

<p align="center">
  <img src="img/potehe-treasure.png" alt="«Потехе час»: «Кладоискатель» посреди партии" height="400">
  &nbsp;
  <img src="img/potehe-roulette.png" alt="«Потехе час»: рулетка, колесо крупным планом" height="400">
  &nbsp;
  <img src="img/potehe-stats.png" alt="«Потехе час»: «Статистика» — кошелёк по дням и игры" height="400">
</p>
<p align="center"><sub>«Потехе час»: «Кладоискатель» посреди партии, рулетка, «Статистика» по дням (данные выдуманные).</sub></p>

Ещё: мини-игры [«Потехе час»](https://github.com/goigolden88/PoteheChas) ([открыть](https://goigolden88.github.io/PoteheChas/)) — рулетка, блэкджек, монетка, «Кладоискатель» своего замысла (решатель проверяет, что карта проходима без угадывания), раннер «Катись, фишка», «Уровень дня» — одна карта у всех друзей. Личный Telegram-бот **КлоТ** с Claude по API на Cloudflare Workers: память по темам в приватном git-репо, поиск в интернете, навыки с кнопками, лимиты расхода в день и месяц.

В работе: «Заголовок» — главный экран приложения начинается одной крупной фразой (в ядре готов, приложения — в очереди) и планы остальных приложений на «Линии». В замыслах, кода нет: настольная игра, симулятор кота, карта котов.

**Стек приложений:** Vite, React, TypeScript (strict), IndexedDB, Vitest, GitHub Pages, Cloudflare Workers (Durable Objects, SQLite), Web Push.

## Как устроен «Штаб»

**Агенты на каждой задаче**

- **Спецификатор** — превращает просьбу в задачу: проверяемые признаки «готово», контекст для исполнителя со ссылками на код, оценка объёма.
- **Исполнитель** — берёт задачу из очереди, пишет код и тесты, открывает PR с отчётом; в «Фишках» и ТоргСине сам снимает экраны на ширине телефона и ноутбука. Класс задачи (простая, обычная, крупная) задаёт модель, усилие и предел ходов.
- **Ревьюер** — читает PR после зелёных проверок: «можно сливать» или «не сливать» с причинами и списком того, что проверить руками.
- **Развязчик** — сам разрешает конфликт, когда два PR задели одно место.

**Агенты по расписанию**

- **Ретро** — раз в неделю: сводка всех прогонов, ошибки агентов, правки их инструкций. Каждую правку сначала проверяет отдельный агент-«судья» без доводов автора.
- **Аналитик** — раз в неделю читает код и документы приложений и предлагает задачи; решает человек.
- **Консультант** — раз в месяц смотрит на всё сразу и предлагает до пяти изменений, у каждого доказательство (файл и строка) и цена.
- **Приёмщик** — раз в неделю проходит слитое как пользователь, в браузере; раз в месяц — аудит одного приложения по кругу. Подтверждённое заводит задачами.

**Что держит это в рамках**

- **Очередь** — задача «после #N» стартует сама, когда #N слита; суточный предел PR на всё.
- **«Стоп всё»** — одна метка останавливает очереди всех репозиториев; проверена вживую
- **Важность проверок** — ревьюер пишет, что проверить руками, и делит на критическое, важное и мелкое; нижнюю границу ставит скрипт по путям файлов (данные, счёт денег — критическое), модель её не занизит.
- **Сводка дня** — в Telegram: что слито, что ждёт меня, расход; срочное — раз в два часа.
- **Замер каждого прогона** — ходы, минуты и оценка в долларах; перед пачкой задач — прикидка, влезет ли она в лимиты подписки.
- **Решения до кода** — развилки записываются с причинами; облик — на макетах
- **Резерв** — копия репозиториев и задач, аварийный план на потерю аккаунта или сервиса, инструкция переноса на другую нейросеть.
- **Вход с телефона** — сообщение боту в Telegram → Cloudflare Worker → задача во входящих; конвейер ведётся из облачной сессии.

Инструкции агентов и workflow открыты: **[Skills_Claude](https://github.com/goigolden88/Skills_Claude)** — с гайдом, как подключить агентов к своему репо.

**Стек конвейера:** Claude Code, GitHub Actions (`claude-code-action`), bash, Python, GitHub REST API, Cloudflare Workers, Telegram Bot API.

## На чём держится доверие

Я — владелец, сессия «Штаба» — заместитель, агенты — отделы. Код я не прочту, поэтому одну работу смотрят несколько независимых агентов.

- **Проверка другим агентом.** Изменения общего ядра, синхронизации и данных до слияния проверяет агент, который не видел доводов автора. Экран «Заголовок»: тесты автора зелёные — проверка нашла десять дефектов; исправлены и перепроверены. Фильтр личного в общем файле итогов пропускал 14 проверочных слов из 14. В починках синхронизации — расхождение двух устройств и «Вернуть», которое задваивало деньги. Всё до слияния.
- **Приёмка как пользователь.** Проба на одном приложении нашла, что «Назад» посреди ввода молча стирает набранное, — и так во всех шести, 94 формы; исправление слито в ядро, приложения подтягиваются. Первый полный запуск нашёл молчащую синхронизацию: запись не уходит на сервер, если связь вернулась быстрее чем за минуту, — тесты этого не видели. В «Фишках» исправлено в тот же день, в ядре семьи — в работе. В расчётах трёх приложений ошибок не нашёл: суммы пересчитаны отдельно и сошлись.
- **Аудит.** 23.12 агенты прошли семь репозиториев семьи — около 90 находок; за два дня закрыто 89 задач, слито 107 PR. Следом в «Злотых» найдена правка, которая могла записаться поверх чужой записи, — исправление стоит первым в очереди.
- **Ретро правит инструкции** агентов по ошибкам недели — примеры [ниже](#что-находили-ретро-аналитик-и-консультант).
- **Данные и деньги автомату не отдаются.** Сейчас все PR сливаю я. Автослияние задумано узким — тексты, вид, новые тесты, документы; данные, деньги, ядро, серверы и сам конвейер — никогда. Пока работает «тень»: скрипт в каждом вердикте пишет, слил бы он сам или нет. На истории вышел 1 PR из 190 — включать слияние рано.

**Чего нет и где слабо.** Автослияние, диспетчер мелких хвостов и подбор модели под задачу — задуманы, не построены. Приёмщик не видит настоящий телефон, iPhone, уведомления и живую синхронизацию — это проверяю я. Проверку другим агентом сверх обычного ревью запускает сессия на важных изменениях, не на каждом PR. Код глазами не читает никто: со временем он может начать буксовать — следит ретро, гарантии нет.

## Работа конвейера по неделям

По еженедельным отчётам ретро.

| Неделя | Что сделали агенты | PR агентов / слито | Ходов на прогон | Оценка, $ |
|---|---|---|---|---|
| 01–07.10 | первая неделя: функции «Делу Время», «Дневников», «Злотых»; подбор модели — одна задача двумя моделями, лучший PR сливался | 48 / 41 | 71 | — (замер с конца недели) |
| 08–12.10 | «Фишки» от пустого репо; демо-режим в трёх приложениях — пачкой за вечер | 25 / 24 | 71 | 52 |
| 13–14.10 | три задачи, все с первого раза | 3 / 3 | 52 | 3 |
| 15–21.10 | «Авто» с нуля — 15 слитых PR за неделю | 44 / 44 | 68 | 92 |
| 22–28.10 | онлайн-покер в «Фишках»: комната по ссылке, турниры, омаха и шорт-дек, стол против ботов | 35 / 35 | 88 | 101 |
| 29.10–04.11 | «Фишки»: история раздач, боты со стилями, шансы при ва-банке; новый проект ТоргСин — каркас с сервером за день и общий пул | 48 / 48 | 73 | 69 (без ТоргСина) |
| 05–11.11 | «Фишки»: версия для компьютера, журнал раздач, статистика и HUD; ТоргСин: пари с коэффициентом, апелляция и суд | 34 / 33 | 111 | 140 |
| 12–18.11 | «Фишки»: новый облик, страддл и мак, тренажёр с чартами, отчёт сессии, синхронизация, первые свои игры | 68 / 68 | 123 | 289 |
| 19–25.11 | ТоргСин: расчёт «кто кому», резерв сервера, темп комнаты, торг, лот и «Выбор» | 25 / 24 | 128 | 127 |
| 26.11–08.12 | переезд конвейера на новый аккаунт Claude по своему аварийному плану | ≈ 15 / — | — | — |
| 09–15.12 | ТоргСин: новый облик экранов; «Фишки»: первые задачи конструктора своих игр | 6 / 6 | 217 | 51 |
| 16–22.12 | самая большая неделя: конструктор и турнир «Фишек», пять игр «Потехе час», бот КлоТ, чеки «Злотых», «Спросить ИИ» | 122 / 121 | 144 | 479 |

Задачи росли вместе с проектами: за четыре недели до 22.12 обычная по медиане — 2,80 $, крупная — 4,11 $. С 22.12 агенты работают на Opus 5.6, и оценка упала: обычная 1,32 $, крупная 2,69 $, ревью 0,50 $ — выборка одного дня, 39 PR, причина не установлена. 23–24.12, после аудита, слито ещё 107 PR — в отчёт ретро они попадут 30.12.

<a name="откуда-доллары"></a>
> **Откуда доллары.** Конвейер работает по подписке Claude, отдельного счёта за задачу нет. Доллары — оценка самого Claude Code: после прогона он считает, сколько стоили бы токены по ценам API (`total_cost_usd`), и конвейер пишет это в «Замер прогона». Это мера объёма работы — по ней сравниваются задачи, модели и недели.

## Что находили ретро, аналитик и консультант

- **72 отказа в правах за первую неделю → 0.** Исполнитель упирался в запреты на команды. Ретро переписало инструкцию; дальше отказов 0–3 на неделю, в рекордную — 8 на 125 прогонов.
- **Задачи оказывались больше своей оценки — две недели подряд, в четырёх проектах.** Спецификатор теперь сверяет «Оценку» со слитым PR по тем же файлам: промахов стало 2 из 30 вместо 9 из 35.
- **Двойной тап удваивал капитал.** Аналитик нашёл в «Злотых»: быстрый двойной тап по «Сохранить» записывал операцию дважды. Исправлено в тот же день; позже защита переехала в общее ядро.
- **Пять дыр в денежных правилах — до первой строчки кода.** Перед расчётами ТоргСина правила проверили на злоупотребления: отмена задним числом, «бесплатный выход» из спора и ещё три.
- **«Проверь на телефоне» — оговорка, а не проверка.** Консультант нашёл дефекты, прошедшие ревью с этой фразой. Теперь в «Фишках» и ТоргСине исполнитель сам кладёт в отчёт PR снимки экранов на нескольких ширинах.
- **Прогон в браузере — частями.** Проверка каждого PR в настоящем браузере шла 5 мин 40 с; разрезана на параллельные части — 1 мин 47 с на GitHub («Авто»), остальные приложения следом.

## Беру заказы

Небольшие проекты на 1–5 дней: веб-приложения и PWA на React/TypeScript, Telegram-боты, скрипты и парсеры на Python, Cloudflare Workers — и настройка агентов Claude под ваш репозиторий.

Связаться: [goigolden88@gmail.com](mailto:goigolden88@gmail.com)

---

# AI agent pipeline that runs software development

I build and run **Shtab**, a pipeline of Claude agents that runs the development cycle: a task in plain text → an executor agent writes code and opens a PR → automated checks → a reviewer agent gives a verdict → I merge from my phone. I have no commercial development background and I don't read the code, so correctness has to be shown by behaviour: tests, a browser run, a second agent's check and acceptance testing. One rule sits above the rest: **the more a mistake would cost, the less autonomy the agent gets**.

**Numbers (Dec 25, 2026):** 9 apps and a bot on the pipeline, two apps with a server · 600+ merged agent PRs since Oct 1 · a large task is about $2.7 by median · 256 recorded decisions, each with its "why".

> **Where the dollars come from.** The pipeline runs on a Claude subscription, so there is no per-task bill. The dollars are Claude Code's own estimate: after each run it reports what the tokens would cost at API prices (`total_cost_usd`), and the pipeline logs it with turns and minutes. It is a measure of work, used to compare tasks, models and weeks.

**Built by the pipeline**

- **[Fishki](https://github.com/goigolden88/Magic_Fishki)** ([open](https://goigolden88.github.io/Magic_Fishki/)) — online poker with friends and poker-night bookkeeping, built entirely by agents from an empty repo: rooms by link, Hold'em, Omaha, short deck, tournaments, bots in six playing styles that adapt to opponents, stats and HUD, a desktop layout. A builder for your own variants: cards, deck, betting rounds, up to five boards, bomb pots, discards and draws, stud, lowball, with Razz and 2-7 Triple Draw ready-made. Mixed-game evenings (HORSE, 8-game) and a tournament clock. Server on Cloudflare Workers. Screenshots above are taken by the agent itself.
- **[TorgSin](https://github.com/goigolden88/Torg_Sin)** ([open](https://goigolden88.github.io/Torg_Sin/)) — friendly bets "like Polymarket, but your own", no real money: pooled events with odds, one-on-one bets, a guarantor, appeals and a jury drawn by lot, settlement with the fewest transfers, auctions and money-weighted group choices, seasons with winners. The skeleton with a server took one day.
- **A family of local-first PWAs** (time, journals, food, finance, car log, dashboard) on a shared core, [FamilyCore](https://github.com/goigolden88/FamilyCore): no server, data stays on the phone, sync through GitHub. New in December: "Line", one timeline with every app's upcoming plans and past weeks; "Ask AI", which packs your data for a period and a question into one text for any AI model (the app itself sends nothing anywhere); "Recently deleted" with restore; "Back" no longer wipes a half-filled form; splitting a receipt between friends; reminders through [Zvonok](https://github.com/goigolden88/Zvonok), my own push server that sends an empty push and never sees texts or data.
- **[Potehe Chas](https://github.com/goigolden88/PoteheChas)** ([open](https://goigolden88.github.io/PoteheChas/)) — mini-games: roulette, blackjack, coin flip, "Treasure Hunter" (an original minesweeper-like game whose maps a solver checks to be winnable without guessing), a canvas runner and a shared "level of the day".
- **KloT** — a personal Telegram bot on the Claude API (Cloudflare Workers): memory by topic in a private git repo, web search, skills with buttons, daily and monthly spend limits.
- **In progress:** "Headline", where an app's main screen opens with one large sentence (done in the core, apps are queued). **Ideas only, no code yet:** a board game, a cat simulator, a map of cats.

**Agents:** specifier (turns a request into a task with testable acceptance criteria) · executor (code, tests, PR with screenshots where set up; task class sets model, effort and turn limit) · reviewer ("merge" / "don't merge" with reasons and manual checks) · resolver (merge conflicts) · weekly retro (reviews every run, fixes agent instructions; each fix is checked first by a separate "judge" agent) · weekly analyst (proposes tasks) · monthly consultant (up to five process changes, each with evidence and cost) · acceptance tester (once a week walks through what was merged as a user, in a browser; once a month audits one app).

**Guardrails:** a queue where the next task starts when the previous one is merged, with a daily PR limit · a "stop everything" label that halts the queues of all repos, tested live · manual checks ranked critical / important / minor, where a script sets the floor by file paths (data and money are critical) and the model cannot lower it · a daily summary in Telegram · every run measured in turns, minutes and dollars, with a budget estimate before each batch · decisions written down before code · backups, a disaster plan and a guide for moving the pipeline to another AI model.

**Why this can be trusted**

- **A second agent checks important changes.** Changes to the shared core, sync and data are checked before merge by an agent that has not seen the author's reasoning. On the "Headline" screen the author's tests were green and the check found ten defects; all fixed and re-checked. A filter that keeps personal text out of a shared summary file let through 14 test words out of 14. Sync fixes had two devices drifting apart and a "restore" that doubled money. All caught before merge.
- **Acceptance testing as a user.** A trial run on one app found that "Back" in the middle of typing silently wiped the form, and the same held in all six apps, 94 forms; the fix is merged in the core and the apps are catching up. The first full run found silent sync: an entry is not sent if the connection returns within a minute, which no test had seen. Fixed in the poker app the same day, in progress in the family core. In the calculations of three apps it found no errors: the sums were recomputed separately and matched.
- **Audit.** On Dec 23 agents went through the seven family repos and reported about 90 issues; in two days 89 tasks were closed and 107 PRs merged. Right after that, an edit that could overwrite another record was found in the finance app; the fix is first in the queue.
- **Data and money are not left to automation.** Today I merge every PR. Auto-merge is planned to be narrow (texts, looks, new tests, docs) and never for data, money, the core, servers or the pipeline itself. For now it runs as a "shadow": in each verdict a script says whether it would have merged. On past PRs that was 1 of 190, so it is too early to switch it on.

**What is missing or weak:** auto-merge, a dispatcher for small leftovers and per-task model selection are planned, not built. The acceptance tester cannot see a real phone, an iPhone, notifications or live sync; I check those. The second-agent check on top of the regular review is started by a session for important changes, not for every PR. Nobody reads the code by eye; over time it may start to drag. The retro watches for that, but there is no guarantee.

**Week by week** (from retro reports; $ = executor `total_cost_usd`):

| Week | What agents built | Agent PRs / merged | Turns per run | Estimate, $ |
|---|---|---|---|---|
| Oct 1–7 | first week: features in time-tracking, journals and finance apps; model selection by running one task on two models | 48 / 41 | 71 | — |
| Oct 8–12 | a new app from an empty repo; demo mode in three apps in one evening | 25 / 24 | 71 | 52 |
| Oct 13–14 | three tasks, all first try | 3 / 3 | 52 | 3 |
| Oct 15–21 | a car-log app from scratch — 15 merged PRs in a week | 44 / 44 | 68 | 92 |
| Oct 22–28 | online poker: rooms by link, cards on phones, tournaments, Omaha and short deck, bots | 35 / 35 | 88 | 101 |
| Oct 29 – Nov 4 | poker: hand history, bots with playing styles, all-in odds; a new betting app — skeleton with a server in a day, pooled events | 48 / 48 | 73 | 69 (excluding the new app) |
| Nov 5–11 | poker: desktop layout, hand log export, stats, HUD, player notes; betting app: bets with odds, appeals and jury | 34 / 33 | 111 | 140 |
| Nov 12–18 | poker: new look, straddle and muck, trainer charts, session report, sync, hi/lo variants | 68 / 68 | 123 | 289 |
| Nov 19–25 | betting app: settlement, server backups, room pace, auctions and group choices | 25 / 24 | 128 | 127 |
| Nov 26 – Dec 8 | the pipeline moved to a new Claude account following its own disaster plan | ≈ 15 / — | — | — |
| Dec 9–15 | betting app: new screens; poker: first variant-builder tasks | 6 / 6 | 217 | 51 |
| Dec 16–22 | the biggest week: the poker variant builder and tournaments, five mini-games, the Telegram bot, receipts in the finance app, "Ask AI" | 122 / 121 | 144 | 479 |

Since Dec 22 the agents run on Opus 5.6 and the estimate dropped: a regular task is $1.32 by median, a large one $2.69, a review $0.50. That is a one-day sample of 39 PRs and the cause is not established; over the four weeks before, the medians were $2.80 and $4.11. Another 107 PRs were merged on Dec 23–24 and will appear in the Dec 30 retro report.

**What retro, analyst and consultant found:** 72 permission denials in week one dropped to 0–3 a week after the retro rewrote the executor's instructions · tasks were bigger than their estimates two weeks running — the specifier now checks estimates against the last merged PR on the same files, and misses fell from 9 of 35 to 2 of 30 · the analyst found that a fast double tap saved a finance entry twice; the fix later moved into the shared core · five loopholes in the betting app's money rules were found and closed before any settlement code was written · the consultant noticed that "check on your phone" in reviews was a caveat, not a check — in the two largest apps the executor now attaches screenshots at several widths to its PRs · the browser run on every PR took 5 min 40 s; split into parallel parts it takes 1 min 47 s on GitHub in the car-log app, with the other apps to follow.

Agent instructions and workflows are open: [Skills_Claude](https://github.com/goigolden88/Skills_Claude).

**Open to small projects (1–5 days):** React/TypeScript web apps and PWAs, Telegram bots, Python scripts and scrapers, Cloudflare Workers, Claude agent setup for your repo. Contact: [goigolden88@gmail.com](mailto:goigolden88@gmail.com)
