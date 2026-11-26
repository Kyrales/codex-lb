# Проверка реализации

Ветка: `feature/account-subscription-info`, создана от текущей `fix/accept-encrypted-output` на `a769217961c96c29cb00e96e70a1dd4dce065724`. Изменения не закоммичены и не опубликованы.

## Результаты

- Backend: 58 тестов API подписки, mapper, repository, Accounts API, переходов состояния и eligibility; все пройдены. Из них 14 новых тестов — сохранение/очистка/изоляция, валидация, guest read/write, pending deletion, reimport/rotation, consolidation и новый import, миграция.
- Frontend: 179 тестов в 21 файле `src/features/accounts` и `src/__integration__/accounts-flow.test.tsx` пройдены; отдельные проверки переходов DST запускались с `TZ=America/New_York`.
- ESLint всего frontend, TypeScript build check и Vite production build пройдены. Vite сообщает о размере существующих общих chunks >600 kB; структура chunks не изменялась.
- Ruff check/format для изменённых Python-файлов пройдены.
- SQLite: прежняя схема → новая → повторный upgrade → downgrade → upgrade; старый token ciphertext сохранён, новые поля nullable, schema drift отсутствует.
- Alembic topology: единственный head `20261126_000000_add_account_subscription_info`; проверки относительно fetched `origin/main` и upstream release tag `v1.25.0-beta.9` пройдены.
- OpenSpec: строгая проверка изменения пройдена; исходные 67 спецификаций пройдены с существующими предупреждениями о длине требований.

## Браузер

Проверялся реальный React Accounts UI через Vite и отдельный Playwright browser с синтетическими API fixtures. Пройдены ввод двух полей и сохранение, видимость даты `15.12.2026` и ↗, ширины 1280/390/320 px. На 320 px `scrollWidth == innerWidth == 320`. Внешняя ссылка открыла `https://example.com/cabinet/primary` в отдельной вкладке, `window.opener === null`; выбранный аккаунт не изменился. Снимки в `evidence/`.

`before-desktop.png` показывает состояние без ручных данных в тестовой сборке. Изначально в fixture не хватало upstream-proxy endpoint, поэтому на этом снимке есть unrelated mock 404; последующие снимки получены после дополнения fixture. Live сервисы не использовались.

## Независимое ревью

Проверен фактический diff. Замечания P2: HttpUrl ограничивал длину 2083 при контракте 4096; локальный pending исчезал при A→B→A. Оба исправлены; для каждого наблюдался failing regression и последующий passing test. Сохранены настоящий selection button и sibling anchor. Оставленных замечаний нет.

## Обновления fork

Проверенные refs: `origin/main=72630bbfeee9e3b0d9acfb95e2b1e706b8b0188e`, upstream `v1.25.0-beta.9^{commit}=69f128afcbc616d9f8e924ca6583f7031d75cf82`. Это совместимость с выбранной базой релиза, не обещание отсутствия конфликтов с будущими версиями.

При обновлении интегрировать релиз upstream в fork, сохранять применённые fork-ревизии, при двух выпущенных головах добавлять merge revision, проверять upgrade резервной копии предыдущей базы и сохранность метаданных. Не запускать официальный образ, не знающий fork-ревизию, на изменённой базе. Rollback — соответствующий образ fork и резервная копия; `codex-lb-db downgrade` отсутствует.

## Ограничения

PostgreSQL migration execution, полный backend monorepo suite, locked Bun install/CI и рабочая база сервера не проверялись. Bun отсутствовал: frontend dependencies установлены npm без изменения manifest/lock, проверки выполнены node/npx. Backend использовал существующий `.venv` и изолированные SQLite test DB. Деплой, коммиты и push не выполнялись.
