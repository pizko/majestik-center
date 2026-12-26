# Majestik — «На счёт восемь»
Сайт школы танцев в Раменском, восстановленный по веб-архиву 2022–2023 годов.

Идея: восемь букв названия — восемь счётов хореографа. Unbounded и Golos Text; #FF513A, #141316, #FAF7EF.

## Команды
- `npm ci` и `npm start` — локальный просмотр
- `npm run build` — сборка-предпросмотр (noindex, без Метрики)
- `npm run build:prod` — боевая сборка в `dist/` (индексация открыта, адреса боевого домена)
- `npm run check` — ссылки, метатеги, дубли, отсутствие встроенных стилей и скриптов

Каждый push в `main` собирает сайт и публикует его в GitHub Pages.

## Где что менять
- Направления: `src/_data/directions.js`
- Педагоги: `src/_data/teachers.js`
- События: `src/_data/events.js`
- Меню, телефон, почта: `src/_data/site.json`
- Стили и скрипты: `src/assets/css`, `src/assets/js` (в HTML их нет)
- Картинки: `src/assets/img`, список и источники — `src/_data/images.json`

SEO-таблица: `docs/seo.csv`. Перенос адресов: `docs/migration.csv`, правила для Apache: `deploy/htaccess.txt` (перед выкладкой проверить на копии).

## Метрика
Номер счётчика — `metrika` в `src/_data/site.json`. Счётчик включается только в боевой сборке и после согласия посетителя. Цели стоят в атрибутах `data-goal`.

