<picture>
  <source media="(prefers-color-scheme: dark)" srcset="img/banner-ru-dark.svg">
  <source media="(prefers-color-scheme: light)" srcset="img/banner-ru-light.svg">
  <img src="img/banner-ru-light.svg" alt="«Штаб» — конвейер ИИ-агентов: на входе задача текстом, на выходе слитый код" width="100%">
</picture>

# Конвейер ИИ-агентов, который сам ведёт разработку

Строю и веду **«Штаб»** — конвейер агентов Claude, который ведёт цикл разработки: задача текстом → агент-исполнитель пишет код и открывает PR → автопроверки → агент-ревьюер даёт вердикт → я сливаю с телефона. Правильность доказывается поведением: тестами, прогоном в браузере, проверкой другим агентом и приёмкой. Правило одно: **чем выше цена ошибки, тем меньше автономии у агента**.

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="img/stats-ru-dark.svg">
  <source media="(prefers-color-scheme: light)" srcset="img/stats-ru-light.svg">
  <img src="img/stats-ru-light.svg" alt="9 приложений и бот на конвейере, два — с сервером · 600+ слитых PR агентов с 01.10.2026 · ≈ 2,7 $ — крупная задача по медиане · 256 решений, каждая развилка записана с «почему так»" width="100%">
</picture>

<sub>Цифры на 25.12.2026. Доллары — не счёт, а оценка объёма работы: <a href="#откуда-доллары">откуда они</a>.</sub>

[Что построено](#что-построено-конвейером) · [Как устроен](#как-устроен-штаб) · [Доверие](#на-чём-держится-доверие) · [По неделям](#работа-конвейера-по-неделям) · [Что нашли агенты](#что-находили-ретро-аналитик-и-консультант) · [Беру заказы](#беру-заказы) · [English](#ai-agent-pipeline-that-runs-software-development)

<br>

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="img/section-1-dark.svg">
  <source media="(prefers-color-scheme: light)" srcset="img/section-1-light.svg">
  <img src="img/section-1-light.svg" alt="" width="100%">
</picture>

## Что построено конвейером

Снимки экранов — внутри каждого проекта, по нажатию. Данные на них выдуманные.

### Фишки

Онлайн-покер с друзьями и учёт покерных вечеров: комната по ссылке, каждый на своём телефоне. Первый проект целиком агентами, от пустого репо.

**[Открыть](https://goigolden88.github.io/Magic_Fishki/)** · [код](https://github.com/goigolden88/Magic_Fishki) · [README](https://github.com/goigolden88/Magic_Fishki#readme)

<details>
<summary><b>Чем интересен и 11 снимков</b></summary>

- **Игра:** холдем, омаха, шорт-дек, турниры; казино; версия для компьютера.
- **Боты** шести стилей, которые подстраиваются под соперника.
- **Разбор игры:** статистика и HUD, журнал раздач, тренажёр.
- **Конструктор своих игр** — число карт, колода, круги торгов, до пяти бордов, бомб-пот, сброс и обмен карт, стад, лоуболл; готовые Омаха-6, Куршевель, Razz, 2-7 Triple Draw.
- **Вечер целиком:** «Программа вечера» (HORSE, «8 игр») и «Часы турнира».
- **Сервер** — Cloudflare Workers.

<p align="center">
  <img src="img/fishki-table-phone.png" alt="«Фишки»: стол против ботов на телефоне" height="360">
  &nbsp;
  <img src="img/fishki-trainer-charts.png" alt="«Фишки»: тренажёр, префлоп-чарты" height="360">
  &nbsp;
  <img src="img/fishki-evening.png" alt="«Фишки»: итог вечера и история раздач" height="360">
</p>
<p align="center"><sub>Стол против ботов на телефоне, тренажёр, итог вечера и история раздач.</sub></p>

<p align="center">
  <img src="img/fishki-room-3phones.png" alt="«Фишки»: живая комната на трёх телефонах, вскрытие" height="300">
  &nbsp;
  <img src="img/fishki-casino.png" alt="«Фишки»: казино — одна рука на пять столов" height="300">
  &nbsp;
  <img src="img/fishki-own-game.png" alt="«Фишки»: редактор своей игры" height="300">
</p>
<p align="center"><sub>Живая комната на трёх телефонах, казино и редактор своей игры — кадры рекламного ролика, который агент снимает сценарием.</sub></p>

<p align="center">
  <img src="img/fishki-constructor-5boards.png" alt="«Фишки»: своя игра из конструктора — пять бордов" height="360">
  &nbsp;
  <img src="img/fishki-bomb-pot.png" alt="«Фишки»: бомб-пот на два борда" height="360">
  &nbsp;
  <img src="img/fishki-tournament-break.png" alt="«Фишки»: турнир, перерыв по расписанию" height="360">
</p>
<p align="center"><sub>Своя игра из конструктора на пять бордов, бомб-пот, перерыв турнира.</sub></p>

<p align="center">
  <img src="img/fishki-table-desktop.png" alt="«Фишки»: стол против ботов на компьютере" width="720">
</p>
<p align="center"><sub>Стол против ботов на компьютере.</sub></p>

<p align="center">
  <img src="img/fishki-trainer-calc.png" alt="«Фишки»: калькулятор шансов на компьютере, гамма «Клуб»" width="720">
</p>
<p align="center"><sub>Калькулятор шансов на компьютере.</sub></p>

Снимки экранов приходят в отчёте каждого PR.

</details>

### ТоргСин

Споры и ставки с друзьями «как Polymarket, только свой», без денег. Каркас с сервером — за день; 1200+ тестов.

**[Открыть](https://goigolden88.github.io/Torg_Sin/)** · [код](https://github.com/goigolden88/Torg_Sin)

<details>
<summary><b>Чем интересен и 4 снимка</b></summary>

Дальше каркаса — этап за этапом:

- **Ставки:** общий пул с коэффициентами, пари один на один.
- **Споры о результате:** гарант, апелляция и суд присяжных жребием.
- **«Расчёт»** с минимумом переводов.
- **Другие формы:** торг, лот и «Выбор» (голосование вкладами), сезоны с победителями, «Повторить» прошедший спор.
- **Надёжность:** резервные копии комнат; денежные правила проверены на злоупотребления до кода.

<p align="center">
  <img src="img/torgsin-room.png" alt="ТоргСин: лента споров комнаты" height="360">
  &nbsp;
  <img src="img/torgsin-pool.png" alt="ТоргСин: событие-пул, вероятность по ставкам" height="360">
  &nbsp;
  <img src="img/torgsin-bet.png" alt="ТоргСин: пари один на один со встречным кэфом" height="360">
  &nbsp;
  <img src="img/torgsin-settle.png" alt="ТоргСин: расчёт «кто кому», перевод в два шага" height="360">
</p>
<p align="center"><sub>Лента споров комнаты, пул с вероятностью по ставкам, пари один на один со встречным, «Расчёт» — кто кому сколько. Кадры из рекламного ролика.</sub></p>

</details>

### Семья local-first приложений

Работают без сервера и сети (PWA), данные — на телефоне. Общее ядро — [FamilyCore](https://github.com/goigolden88/FamilyCore), его новые версии расходятся по приложениям.

[Делу Время](https://github.com/goigolden88/DeluVremya) — время · [Дневники](https://github.com/goigolden88/Dnevniki) — обслуживание и здоровье · [Трапеза](https://github.com/goigolden88/Trapeza) — еда · [Злотые](https://github.com/goigolden88/Zloty) — финансы · [Авто](https://github.com/goigolden88/Avto) — машина · [Тотальный Учёт](https://github.com/goigolden88/TotalUchet) — сводка всего на одном экране

<details>
<summary><b>Что нового за декабрь и 2 снимка</b></summary>

- **«Линия»** — планы вперёд и прошлые недели всех приложений на одной оси.
- **«Спросить ИИ»** — данные за период и вопрос одним текстом для любой нейросети, сама программа никуда их не шлёт.
- **«Недавно удалённое»** с кнопкой «Вернуть»; «Назад» посреди ввода не стирает набранное.
- **Деление чека** на друзей.
- **Напоминания** через свой сервер-будильник [Zvonok](https://github.com/goigolden88/Zvonok) — он шлёт пустой пуш и не знает ни текстов, ни данных.

<p align="center">
  <img src="img/uchet-line.png" alt="«Тотальный Учёт»: «Линия» — планы семьи впереди и «Сейчас»" height="360">
  &nbsp;
  <img src="img/uchet-line-past.png" alt="«Тотальный Учёт»: «Линия» — прошлые недели и месяцы" height="360">
</p>
<p align="center"><sub>«Линия» в «Тотальном Учёте»: планы всех приложений впереди, черта «Сейчас», ниже — прошлые недели и месяцы, по строке от приложения.</sub></p>

</details>

### Потехе час

Мини-игры: рулетка, блэкджек, монетка, «Кладоискатель» своего замысла, раннер.

**[Открыть](https://goigolden88.github.io/PoteheChas/)** · [код](https://github.com/goigolden88/PoteheChas)

<details>
<summary><b>Чем интересен и 3 снимка</b></summary>

- **«Кладоискатель»** — решатель проверяет, что карта проходима без угадывания.
- **«Катись, фишка»** — раннер.
- **«Уровень дня»** — одна карта у всех друзей.

<p align="center">
  <img src="img/potehe-treasure.png" alt="«Потехе час»: «Кладоискатель» посреди партии" height="360">
  &nbsp;
  <img src="img/potehe-roulette.png" alt="«Потехе час»: рулетка, колесо крупным планом" height="360">
  &nbsp;
  <img src="img/potehe-stats.png" alt="«Потехе час»: «Статистика» — кошелёк по дням и игры" height="360">
</p>
<p align="center"><sub>«Кладоискатель» посреди партии, рулетка, «Статистика» по дням.</sub></p>

</details>

### КлоТ

Личный Telegram-бот с Claude по API на Cloudflare Workers: память по темам в приватном git-репо, поиск в интернете, навыки с кнопками, лимиты расхода в день и месяц.

### Дальше

В работе: «Заголовок» — главный экран приложения начинается одной крупной фразой (в ядре готов, приложения — в очереди) и планы остальных приложений на «Линии». В замыслах, кода нет: настольная игра, симулятор кота, карта котов.

**Стек приложений:** Vite, React, TypeScript (strict), IndexedDB, Vitest, GitHub Pages, Cloudflare Workers (Durable Objects, SQLite).

<br>

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="img/section-2-dark.svg">
  <source media="(prefers-color-scheme: light)" srcset="img/section-2-light.svg">
  <img src="img/section-2-light.svg" alt="" width="100%">
</picture>

## Как устроен «Штаб»

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="img/scheme-ru-dark.svg">
  <source media="(prefers-color-scheme: light)" srcset="img/scheme-ru-light.svg">
  <img src="img/scheme-ru-light.svg" alt="Схема конвейера: задача текстом или сообщение боту → спецификатор (признаки «готово») → очередь → исполнитель (код, тесты, снимки экранов) → автопроверки → ревьюер (вердикт) → человек («слить» с телефона). После слияния следующая задача стартует из очереди сама. Приёмщик проходит слитое как пользователь, находки возвращаются задачами. Ретро, аналитик и консультант правят инструкции и предлагают задачи." width="100%">
</picture>

Инструкции агентов и workflow открыты: **[Skills_Claude](https://github.com/goigolden88/Skills_Claude)** — с гайдом, как подключить агентов к своему репо.

<details>
<summary><b>Агенты на каждой задаче</b> — спецификатор, исполнитель, ревьюер, развязчик</summary>

- **Спецификатор** — превращает просьбу в задачу: проверяемые признаки «готово», контекст для исполнителя со ссылками на код, оценка объёма.
- **Исполнитель** — берёт задачу из очереди, пишет код и тесты, открывает PR с отчётом; в «Фишках» и ТоргСине сам снимает экраны на ширине телефона и ноутбука. Класс задачи (простая, обычная, крупная) задаёт модель, усилие и предел ходов.
- **Ревьюер** — читает PR после зелёных проверок: «можно сливать» или «не сливать» с причинами и списком того, что проверить руками.
- **Развязчик** — сам разрешает конфликт, когда два PR задели одно место.

</details>

<details>
<summary><b>Агенты по расписанию</b> — ретро, аналитик, консультант, приёмщик</summary>

- **Ретро** — раз в неделю: сводка всех прогонов, ошибки агентов, правки их инструкций. Каждую правку сначала проверяет отдельный агент-«судья» без доводов автора.
- **Аналитик** — раз в неделю читает код и документы приложений и предлагает задачи; решает человек.
- **Консультант** — раз в месяц смотрит на всё сразу и предлагает до пяти изменений, у каждого доказательство (файл и строка) и цена.
- **Приёмщик** — раз в неделю проходит слитое как пользователь, в браузере; раз в месяц — аудит одного приложения по кругу. Подтверждённое заводит задачами.

</details>

<details>
<summary><b>Что держит это в рамках</b> — очередь, «Стоп всё», важность проверок, замер каждого прогона</summary>

- **Очередь** — задача «после #N» стартует сама, когда #N слита; суточный предел PR на всё.
- **«Стоп всё»** — одна метка останавливает очереди всех репозиториев; проверена вживую.
- **Важность проверок** — ревьюер пишет, что проверить руками, и делит на критическое, важное и мелкое; нижнюю границу ставит скрипт по путям файлов (данные, счёт денег — критическое), модель её не занизит.
- **Сводка дня** — в Telegram: что слито, что ждёт меня, расход; срочное — раз в два часа.
- **Замер каждого прогона** — ходы, минуты и оценка в долларах; перед пачкой задач — прикидка, влезет ли она в лимиты подписки.
- **Решения до кода** — развилки записываются с причинами; облик — на макетах.
- **Резерв** — копия репозиториев и задач, аварийный план на потерю аккаунта или сервиса, инструкция переноса на другую нейросеть.
- **Вход с телефона** — сообщение боту в Telegram → Cloudflare Worker → задача во входящих; конвейер ведётся из облачной сессии.

</details>

**Стек конвейера:** Claude Code, GitHub Actions (`claude-code-action`), bash, Python, GitHub REST API, Cloudflare Workers, Telegram Bot API.

<br>

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="img/section-3-dark.svg">
  <source media="(prefers-color-scheme: light)" srcset="img/section-3-light.svg">
  <img src="img/section-3-light.svg" alt="" width="100%">
</picture>

## На чём держится доверие

Я — владелец, сессия «Штаба» — заместитель, агенты — отделы. Одну работу смотрят несколько независимых агентов.

<details>
<summary><b>Проверка другим агентом:</b> тесты автора зелёные — проверка нашла десять дефектов</summary>

Изменения общего ядра, синхронизации и данных до слияния проверяет агент, который не видел доводов автора. Экран «Заголовок»: тесты автора зелёные — проверка нашла десять дефектов; исправлены и перепроверены. Фильтр личного в общем файле итогов пропускал 14 проверочных слов из 14. В починках синхронизации — расхождение двух устройств и «Вернуть», которое задваивало деньги. Всё до слияния.

</details>

<details>
<summary><b>Приёмка как пользователь:</b> «Назад» молча стирал набранное — во всех шести приложениях</summary>

Проба на одном приложении нашла, что «Назад» посреди ввода молча стирает набранное, — и так во всех шести, 94 формы; исправление слито в ядро, приложения подтягиваются. Первый полный запуск нашёл молчащую синхронизацию: запись не уходит на сервер, если связь вернулась быстрее чем за минуту, — тесты этого не видели. В «Фишках» исправлено в тот же день, в ядре семьи — в работе. В расчётах трёх приложений ошибок не нашёл: суммы пересчитаны отдельно и сошлись.

</details>

<details>
<summary><b>Аудит:</b> семь репозиториев, около 90 находок; за два дня закрыто 89 задач</summary>

23.12 агенты прошли семь репозиториев семьи — около 90 находок; за два дня закрыто 89 задач, слито 107 PR. Следом в «Злотых» найдена правка, которая могла записаться поверх чужой записи, — исправление стоит первым в очереди.

</details>

<details>
<summary><b>Данные и деньги автомату не отдаются:</b> все PR сливает человек</summary>

Сейчас все PR сливаю я. Автослияние задумано узким — тексты, вид, новые тесты, документы; данные, деньги, ядро, серверы и сам конвейер — никогда. Пока работает «тень»: скрипт в каждом вердикте пишет, слил бы он сам или нет. На истории вышел 1 PR из 190 — включать слияние рано.

</details>

**Ретро правит инструкции** агентов по ошибкам недели — примеры [ниже](#что-находили-ретро-аналитик-и-консультант).

### Чего нет и где слабо

Автослияние, диспетчер мелких хвостов и подбор модели под задачу — задуманы, не построены. Приёмщик не видит настоящий телефон, iPhone, уведомления и живую синхронизацию — это проверяю я. Проверку другим агентом сверх обычного ревью запускает сессия на важных изменениях, не на каждом PR. Код построчно проверяют агенты, а не человек: со временем он может начать буксовать — следит ретро, гарантии нет.

<br>

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="img/section-4-dark.svg">
  <source media="(prefers-color-scheme: light)" srcset="img/section-4-light.svg">
  <img src="img/section-4-light.svg" alt="" width="100%">
</picture>

## Работа конвейера по неделям

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="img/weeks-ru-dark.svg">
  <source media="(prefers-color-scheme: light)" srcset="img/weeks-ru-light.svg">
  <img src="img/weeks-ru-light.svg" alt="Слитые PR агентов и оценка объёма работы в долларах по периодам с 01.10 по 22.12.2026; числа — в таблице под графиком" width="760">
</picture>

<sub>По еженедельным отчётам ретро; периоды разной длины. «—» — замера нет: доллары считаются с конца первой недели, 26.11–08.12 — переезд. * Без ТоргСина.</sub>

<details>
<summary><b>Таблица:</b> что сделали агенты, PR, ходы и оценка по неделям</summary>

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

</details>

Задачи росли вместе с проектами: за четыре недели до 22.12 обычная по медиане — 2,80 $, крупная — 4,11 $. С 22.12 агенты работают на Opus 5.6, и оценка упала: обычная 1,32 $, крупная 2,69 $, ревью 0,50 $ — выборка одного дня, 39 PR, причина не установлена. 23–24.12, после аудита, слито ещё 107 PR — в отчёт ретро они попадут 30.12.

### Откуда доллары

Конвейер работает по подписке Claude, отдельного счёта за задачу нет. Доллары — оценка самого Claude Code: после прогона он считает, сколько стоили бы токены по ценам API (`total_cost_usd`), и конвейер пишет это в «Замер прогона». Это мера объёма работы — по ней сравниваются задачи, модели и недели.

<br>

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="img/section-5-dark.svg">
  <source media="(prefers-color-scheme: light)" srcset="img/section-5-light.svg">
  <img src="img/section-5-light.svg" alt="" width="100%">
</picture>

## Что находили ретро, аналитик и консультант

<details>
<summary><b>72 отказа в правах за первую неделю → 0</b></summary>

Исполнитель упирался в запреты на команды. Ретро переписало инструкцию; дальше отказов 0–3 на неделю, в рекордную — 8 на 125 прогонов.

</details>

<details>
<summary><b>Задачи оказывались больше своей оценки — две недели подряд, в четырёх проектах</b></summary>

Спецификатор теперь сверяет «Оценку» со слитым PR по тем же файлам: промахов стало 2 из 30 вместо 9 из 35.

</details>

<details>
<summary><b>Двойной тап удваивал капитал</b></summary>

Аналитик нашёл в «Злотых»: быстрый двойной тап по «Сохранить» записывал операцию дважды. Исправлено в тот же день; позже защита переехала в общее ядро.

</details>

<details>
<summary><b>Пять дыр в денежных правилах — до первой строчки кода</b></summary>

Перед расчётами ТоргСина правила проверили на злоупотребления: отмена задним числом, «бесплатный выход» из спора и ещё три.

</details>

<details>
<summary><b>«Проверь на телефоне» — оговорка, а не проверка</b></summary>

Консультант нашёл дефекты, прошедшие ревью с этой фразой. Теперь в «Фишках» и ТоргСине исполнитель сам кладёт в отчёт PR снимки экранов на нескольких ширинах.

</details>

<details>
<summary><b>Прогон в браузере — частями</b></summary>

Проверка каждого PR в настоящем браузере шла 5 мин 40 с; разрезана на параллельные части — 1 мин 47 с на GitHub («Авто»), остальные приложения следом.

</details>

<br>

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="img/section-6-dark.svg">
  <source media="(prefers-color-scheme: light)" srcset="img/section-6-light.svg">
  <img src="img/section-6-light.svg" alt="" width="100%">
</picture>

## Беру заказы

Небольшие проекты на 1–5 дней: веб-приложения и PWA на React/TypeScript, Telegram-боты, скрипты и парсеры на Python, Cloudflare Workers — и настройка агентов Claude под ваш репозиторий.

Связаться: [goigolden88@gmail.com](mailto:goigolden88@gmail.com)

<br>

---

<br>

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="img/banner-en-dark.svg">
  <source media="(prefers-color-scheme: light)" srcset="img/banner-en-light.svg">
  <img src="img/banner-en-light.svg" alt="Shtab, an AI agent pipeline: a task in plain text goes in, merged code comes out" width="100%">
</picture>

# AI agent pipeline that runs software development

I build and run **Shtab**, a pipeline of Claude agents that runs the development cycle: a task in plain text → an executor agent writes code and opens a PR → automated checks → a reviewer agent gives a verdict → I merge from my phone. Correctness has to be shown by behaviour: tests, a browser run, a second agent's check and acceptance testing. One rule sits above the rest: **the more a mistake would cost, the less autonomy the agent gets**.

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="img/stats-en-dark.svg">
  <source media="(prefers-color-scheme: light)" srcset="img/stats-en-light.svg">
  <img src="img/stats-en-light.svg" alt="9 apps and a bot on the pipeline, two apps with a server · 600+ merged agent PRs since Oct 1, 2026 · ≈ $2.7 — a large task by median · 256 recorded decisions, each with its &quot;why&quot;" width="100%">
</picture>

<sub>Numbers as of Dec 25, 2026. The dollars are not a bill but an estimate of work: <a href="#where-the-dollars-come-from">where they come from</a>.</sub>

[Built by the pipeline](#built-by-the-pipeline) · [How it works](#how-shtab-works) · [Trust](#why-this-can-be-trusted) · [Week by week](#week-by-week) · [What the agents found](#what-the-retro-analyst-and-consultant-found) · [Hire me](#open-to-small-projects) · [На русском](#конвейер-ии-агентов-который-сам-ведёт-разработку)

<br>

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="img/section-1-dark.svg">
  <source media="(prefers-color-scheme: light)" srcset="img/section-1-light.svg">
  <img src="img/section-1-light.svg" alt="" width="100%">
</picture>

## Built by the pipeline

Screenshots are inside each project, one click away. The data in them is made up.

### Fishki

Online poker with friends and poker-night bookkeeping, rooms by link. Built entirely by agents from an empty repo.

**[Open](https://goigolden88.github.io/Magic_Fishki/)** · [code](https://github.com/goigolden88/Magic_Fishki)

<details>
<summary><b>What is inside, and 11 screenshots</b></summary>

- **Play:** Hold'em, Omaha, short deck, tournaments; a desktop layout.
- **Bots** in six playing styles that adapt to opponents; stats and HUD.
- **A builder for your own variants:** cards, deck, betting rounds, up to five boards, bomb pots, discards and draws, stud, lowball, with Razz and 2-7 Triple Draw ready-made.
- **A whole evening:** mixed games (HORSE, 8-game) and a tournament clock.
- **Server** on Cloudflare Workers.

<p align="center">
  <img src="img/fishki-table-phone.png" alt="Fishki: a table against bots on a phone" height="360">
  &nbsp;
  <img src="img/fishki-trainer-charts.png" alt="Fishki: trainer, preflop charts" height="360">
  &nbsp;
  <img src="img/fishki-evening.png" alt="Fishki: evening results and hand history" height="360">
</p>
<p align="center"><sub>A table against bots, the trainer, evening results and hand history.</sub></p>

<p align="center">
  <img src="img/fishki-room-3phones.png" alt="Fishki: a live room on three phones, showdown" height="300">
  &nbsp;
  <img src="img/fishki-casino.png" alt="Fishki: casino, one hand on five tables" height="300">
  &nbsp;
  <img src="img/fishki-own-game.png" alt="Fishki: the variant editor" height="300">
</p>
<p align="center"><sub>A live room on three phones, the casino and the variant editor.</sub></p>

<p align="center">
  <img src="img/fishki-constructor-5boards.png" alt="Fishki: a custom variant with five boards" height="360">
  &nbsp;
  <img src="img/fishki-bomb-pot.png" alt="Fishki: a bomb pot on two boards" height="360">
  &nbsp;
  <img src="img/fishki-tournament-break.png" alt="Fishki: a scheduled tournament break" height="360">
</p>
<p align="center"><sub>A custom variant with five boards, a bomb pot, a tournament break.</sub></p>

<p align="center">
  <img src="img/fishki-table-desktop.png" alt="Fishki: a table against bots on desktop" width="720">
</p>
<p align="center"><sub>A table against bots on desktop.</sub></p>

<p align="center">
  <img src="img/fishki-trainer-calc.png" alt="Fishki: the odds calculator on desktop" width="720">
</p>
<p align="center"><sub>The odds calculator on desktop.</sub></p>

The screenshots are taken by the agent itself.

</details>

### TorgSin

Friendly bets "like Polymarket, but your own", no real money. The skeleton with a server took one day.

**[Open](https://goigolden88.github.io/Torg_Sin/)** · [code](https://github.com/goigolden88/Torg_Sin)

<details>
<summary><b>What is inside, and 4 screenshots</b></summary>

- **Bets:** pooled events with odds, one-on-one bets.
- **Disputes:** a guarantor, appeals and a jury drawn by lot.
- **Settlement** with the fewest transfers.
- **Other forms:** auctions and money-weighted group choices, seasons with winners.

<p align="center">
  <img src="img/torgsin-room.png" alt="TorgSin: the room feed" height="360">
  &nbsp;
  <img src="img/torgsin-pool.png" alt="TorgSin: a pooled event, probability from the bets" height="360">
  &nbsp;
  <img src="img/torgsin-bet.png" alt="TorgSin: a one-on-one bet with counter-odds" height="360">
  &nbsp;
  <img src="img/torgsin-settle.png" alt="TorgSin: settlement, who owes whom" height="360">
</p>
<p align="center"><sub>The room feed, a pooled event with probability from the bets, a one-on-one bet, settlement.</sub></p>

</details>

### Family of local-first PWAs

No server, data stays on the phone, sync through GitHub, one shared core: [FamilyCore](https://github.com/goigolden88/FamilyCore).

[time](https://github.com/goigolden88/DeluVremya) · [journals](https://github.com/goigolden88/Dnevniki) · [food](https://github.com/goigolden88/Trapeza) · [finance](https://github.com/goigolden88/Zloty) · [car log](https://github.com/goigolden88/Avto) · [dashboard](https://github.com/goigolden88/TotalUchet)

<details>
<summary><b>New in December, and 2 screenshots</b></summary>

- **"Line"** — one timeline with every app's upcoming plans and past weeks.
- **"Ask AI"** — packs your data for a period and a question into one text for any AI model (the app itself sends nothing anywhere).
- **"Recently deleted"** with restore; "Back" no longer wipes a half-filled form.
- **Splitting a receipt** between friends.
- **Reminders** through [Zvonok](https://github.com/goigolden88/Zvonok), my own push server that sends an empty push and never sees texts or data.

<p align="center">
  <img src="img/uchet-line.png" alt="Dashboard: Line, upcoming plans and the Now mark" height="360">
  &nbsp;
  <img src="img/uchet-line-past.png" alt="Dashboard: Line, past weeks and months" height="360">
</p>
<p align="center"><sub>"Line" in the dashboard app: upcoming plans of all apps, the "Now" mark, past weeks and months below.</sub></p>

</details>

### Potehe Chas

Mini-games: roulette, blackjack, coin flip, "Treasure Hunter", a canvas runner.

**[Open](https://goigolden88.github.io/PoteheChas/)** · [code](https://github.com/goigolden88/PoteheChas)

<details>
<summary><b>What is inside, and 3 screenshots</b></summary>

- **"Treasure Hunter"** — an original minesweeper-like game whose maps a solver checks to be winnable without guessing.
- **"Level of the day"** — one shared map for all friends.

<p align="center">
  <img src="img/potehe-treasure.png" alt="Potehe Chas: Treasure Hunter mid-game" height="360">
  &nbsp;
  <img src="img/potehe-roulette.png" alt="Potehe Chas: the roulette wheel" height="360">
  &nbsp;
  <img src="img/potehe-stats.png" alt="Potehe Chas: stats, wallet by day" height="360">
</p>
<p align="center"><sub>"Treasure Hunter" mid-game, roulette, stats by day.</sub></p>

</details>

### KloT

A personal Telegram bot on the Claude API (Cloudflare Workers): memory by topic in a private git repo, web search, skills with buttons, daily and monthly spend limits.

### Next

**In progress:** "Headline", where an app's main screen opens with one large sentence (done in the core, apps are queued). **Ideas only, no code yet:** a board game, a cat simulator, a map of cats.

<br>

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="img/section-2-dark.svg">
  <source media="(prefers-color-scheme: light)" srcset="img/section-2-light.svg">
  <img src="img/section-2-light.svg" alt="" width="100%">
</picture>

## How Shtab works

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="img/scheme-en-dark.svg">
  <source media="(prefers-color-scheme: light)" srcset="img/scheme-en-light.svg">
  <img src="img/scheme-en-light.svg" alt="Pipeline diagram: task in plain text or a bot message → specifier (acceptance criteria) → queue → executor (code, tests, screenshots) → automated checks → reviewer (verdict) → human (merges from the phone). After a merge the next task starts from the queue by itself. The acceptance tester walks through what was merged as a user, and findings come back as tasks. Retro, analyst and consultant fix instructions and propose tasks." width="100%">
</picture>

Agent instructions and workflows are open: **[Skills_Claude](https://github.com/goigolden88/Skills_Claude)**.

<details>
<summary><b>Agents on every task</b> — specifier, executor, reviewer, resolver</summary>

- **Specifier** — turns a request into a task with testable acceptance criteria.
- **Executor** — code, tests, PR with screenshots where set up; task class sets model, effort and turn limit.
- **Reviewer** — "merge" / "don't merge" with reasons and manual checks.
- **Resolver** — merge conflicts.

</details>

<details>
<summary><b>Agents on a schedule</b> — retro, analyst, consultant, acceptance tester</summary>

- **Weekly retro** — reviews every run, fixes agent instructions; each fix is checked first by a separate "judge" agent.
- **Weekly analyst** — proposes tasks.
- **Monthly consultant** — up to five process changes, each with evidence and cost.
- **Acceptance tester** — once a week walks through what was merged as a user, in a browser; once a month audits one app.

</details>

<details>
<summary><b>Guardrails</b> — queue, &quot;stop everything&quot;, ranked checks, every run measured</summary>

- A queue where the next task starts when the previous one is merged, with a daily PR limit.
- A "stop everything" label that halts the queues of all repos, tested live.
- Manual checks ranked critical / important / minor, where a script sets the floor by file paths (data and money are critical) and the model cannot lower it.
- A daily summary in Telegram.
- Every run measured in turns, minutes and dollars, with a budget estimate before each batch.
- Decisions written down before code.
- Backups, a disaster plan and a guide for moving the pipeline to another AI model.

</details>

<br>

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="img/section-3-dark.svg">
  <source media="(prefers-color-scheme: light)" srcset="img/section-3-light.svg">
  <img src="img/section-3-light.svg" alt="" width="100%">
</picture>

## Why this can be trusted

<details>
<summary><b>A second agent checks important changes:</b> the author's tests were green, the check found ten defects</summary>

Changes to the shared core, sync and data are checked before merge by an agent that has not seen the author's reasoning. On the "Headline" screen the author's tests were green and the check found ten defects; all fixed and re-checked. A filter that keeps personal text out of a shared summary file let through 14 test words out of 14. Sync fixes had two devices drifting apart and a "restore" that doubled money. All caught before merge.

</details>

<details>
<summary><b>Acceptance testing as a user:</b> &quot;Back&quot; silently wiped the form in all six apps</summary>

A trial run on one app found that "Back" in the middle of typing silently wiped the form, and the same held in all six apps, 94 forms; the fix is merged in the core and the apps are catching up. The first full run found silent sync: an entry is not sent if the connection returns within a minute, which no test had seen. Fixed in the poker app the same day, in progress in the family core. In the calculations of three apps it found no errors: the sums were recomputed separately and matched.

</details>

<details>
<summary><b>Audit:</b> seven repos, about 90 issues; 89 tasks closed in two days</summary>

On Dec 23 agents went through the seven family repos and reported about 90 issues; in two days 89 tasks were closed and 107 PRs merged. Right after that, an edit that could overwrite another record was found in the finance app; the fix is first in the queue.

</details>

<details>
<summary><b>Data and money are not left to automation:</b> a human merges every PR</summary>

Today I merge every PR. Auto-merge is planned to be narrow (texts, looks, new tests, docs) and never for data, money, the core, servers or the pipeline itself. For now it runs as a "shadow": in each verdict a script says whether it would have merged. On past PRs that was 1 of 190, so it is too early to switch it on.

</details>

### What is missing or weak

Auto-merge, a dispatcher for small leftovers and per-task model selection are planned, not built. The acceptance tester cannot see a real phone, an iPhone, notifications or live sync; I check those. The second-agent check on top of the regular review is started by a session for important changes, not for every PR. The code is reviewed line by line by agents, not by a person; over time it may start to drag. The retro watches for that, but there is no guarantee.

<br>

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="img/section-4-dark.svg">
  <source media="(prefers-color-scheme: light)" srcset="img/section-4-light.svg">
  <img src="img/section-4-light.svg" alt="" width="100%">
</picture>

## Week by week

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="img/weeks-en-dark.svg">
  <source media="(prefers-color-scheme: light)" srcset="img/weeks-en-light.svg">
  <img src="img/weeks-en-light.svg" alt="Merged agent PRs and the dollar estimate of work by period, Oct 1 – Dec 22, 2026; the numbers are in the table below the chart" width="760">
</picture>

<sub>From retro reports; $ = executor <code>total_cost_usd</code>; the periods differ in length. "—" means no measurement; Nov 26 – Dec 8 was the move to a new account. * Excluding the new betting app.</sub>

<details>
<summary><b>Table:</b> what agents built, PRs, turns and the estimate by week</summary>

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

</details>

Since Dec 22 the agents run on Opus 5.6 and the estimate dropped: a regular task is $1.32 by median, a large one $2.69, a review $0.50. That is a one-day sample of 39 PRs and the cause is not established; over the four weeks before, the medians were $2.80 and $4.11. Another 107 PRs were merged on Dec 23–24 and will appear in the Dec 30 retro report.

### Where the dollars come from

The pipeline runs on a Claude subscription, so there is no per-task bill. The dollars are Claude Code's own estimate: after each run it reports what the tokens would cost at API prices (`total_cost_usd`), and the pipeline logs it with turns and minutes. It is a measure of work, used to compare tasks, models and weeks.

<br>

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="img/section-5-dark.svg">
  <source media="(prefers-color-scheme: light)" srcset="img/section-5-light.svg">
  <img src="img/section-5-light.svg" alt="" width="100%">
</picture>

## What the retro, analyst and consultant found

<details>
<summary><b>72 permission denials in week one, then 0–3 a week</b></summary>

72 permission denials in week one dropped to 0–3 a week after the retro rewrote the executor's instructions.

</details>

<details>
<summary><b>Tasks were bigger than their estimates two weeks running</b></summary>

Tasks were bigger than their estimates two weeks running — the specifier now checks estimates against the last merged PR on the same files, and misses fell from 9 of 35 to 2 of 30.

</details>

<details>
<summary><b>A fast double tap saved a finance entry twice</b></summary>

The analyst found that a fast double tap saved a finance entry twice; the fix later moved into the shared core.

</details>

<details>
<summary><b>Five loopholes in money rules, closed before any code</b></summary>

Five loopholes in the betting app's money rules were found and closed before any settlement code was written.

</details>

<details>
<summary><b>&quot;Check on your phone&quot; was a caveat, not a check</b></summary>

The consultant noticed that "check on your phone" in reviews was a caveat, not a check — in the two largest apps the executor now attaches screenshots at several widths to its PRs.

</details>

<details>
<summary><b>The browser run on every PR, split into parallel parts</b></summary>

The browser run on every PR took 5 min 40 s; split into parallel parts it takes 1 min 47 s on GitHub in the car-log app, with the other apps to follow.

</details>

<br>

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="img/section-6-dark.svg">
  <source media="(prefers-color-scheme: light)" srcset="img/section-6-light.svg">
  <img src="img/section-6-light.svg" alt="" width="100%">
</picture>

## Open to small projects

1–5 days: React/TypeScript web apps and PWAs, Telegram bots, Python scripts and scrapers, Cloudflare Workers, Claude agent setup for your repo.

Contact: [goigolden88@gmail.com](mailto:goigolden88@gmail.com)
