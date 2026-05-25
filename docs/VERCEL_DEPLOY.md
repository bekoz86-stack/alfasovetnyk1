# Публикация демо «Альфа-Советник» на Vercel

Пошаговая инструкция: любой участник команды может выложить прототип в интернет и дать ссылку на **обычный режим** и **автотур 30 с**.

Ожидаемый результат:

| Ссылка | Назначение |
|--------|------------|
| `https://ваш-проект.vercel.app/` | Полный прототип (с онбордингом при первом визите) |
| `https://ваш-проект.vercel.app/?demo=1` | Автотур по всем разделам за 30 с (для демо и записи видео) |

---

## Что понадобится

1. Аккаунт на [GitHub](https://github.com) (бесплатный).
2. Аккаунт на [Vercel](https://vercel.com) (бесплатный, вход через GitHub).
3. Папка проекта `AlfaSovetnik_full_copy` на компьютере.
4. Установленные [Node.js](https://nodejs.org/) LTS (20 или 22) и [Git](https://git-scm.com/).

Проверка в терминале (PowerShell):

```powershell
node -v
npm -v
git -v
```

---

## Часть 1. Подготовка проекта на GitHub

### Шаг 1.1. Создайте репозиторий на GitHub

1. Войдите на https://github.com.
2. Нажмите **+** → **New repository**.
3. Имя, например: `alfa-sovetnik-demo`.
4. Тип: **Private** (внутреннее демо) или **Public** (если ссылку можно давать всем).
5. **Не** включайте README, .gitignore и license — репозиторий должен быть пустым.
6. Нажмите **Create repository**.
7. Скопируйте URL репозитория, например:  
   `https://github.com/ВАШ_ЛОГИН/alfa-sovetnik-demo.git`

### Шаг 1.2. Залейте код с компьютера

В PowerShell:

```powershell
cd "C:\Users\Operator\Desktop\AlfaSovetnik_full_copy"
```

Если Git в папке ещё не инициализирован:

```powershell
git init
git add .
git commit -m "Initial commit: Alfa-Sovetnik demo prototype"
git branch -M main
git remote add origin https://github.com/ВАШ_ЛОГИН/alfa-sovetnik-demo.git
git push -u origin main
```

При первом `git push` GitHub попросит войти (браузер или Personal Access Token).

**Если репозиторий уже был:** достаточно `git add .`, `git commit`, `git push`.

### Шаг 1.3. Что не должно попасть в Git

В репозитории уже учтено в `.gitignore`:

- `node_modules/`
- `dist/`
- `videos/` (локальные записи ролика)

Секретов (.env с ключами) в этом прототипе нет — отдельные переменные на Vercel не нужны.

---

## Часть 2. Подключение проекта к Vercel

### Шаг 2.1. Вход и импорт

1. Откройте https://vercel.com и нажмите **Sign Up** / **Log In**.
2. Выберите **Continue with GitHub** и разрешите доступ Vercel к репозиториям.
3. На главной Vercel нажмите **Add New…** → **Project**.
4. В списке найдите `alfa-sovetnik-demo` (или ваше имя репо) → **Import**.

### Шаг 2.2. Настройки сборки (проверьте вручную)

На экране **Configure Project** должно быть так:

| Поле | Значение |
|------|----------|
| Framework Preset | **Vite** (или Other — Vercel подхватит `vercel.json`) |
| Root Directory | `./` (корень репозитория) |
| Build Command | `npm run build` |
| Output Directory | `dist` |
| Install Command | `npm install` |

Файл `vercel.json` в корне репозитория дублирует эти настройки и добавляет правило для React Router (чтобы `/finance`, `/ideas` и т.д. не давали 404 при обновлении страницы).

**Environment Variables** — оставьте пустым.

### Шаг 2.3. Деплой

1. Нажмите **Deploy**.
2. Дождитесь статуса **Ready** (обычно 1–3 минуты).
3. Откройте ссылку вида `https://alfa-sovetnik-demo-xxxx.vercel.app`.

### Шаг 2.4. Проверка после деплоя

1. Главная открывается без ошибок.
2. Перейдите в боковом меню: **Центр управления финансами**, **Контрагенты**, **Идея** — страницы грузятся.
3. Обновите страницу (F5) на `/finance` — снова должна открыться финансы, не 404.
4. Откройте автотур: добавьте к URL `?demo=1`  
   Пример: `https://alfa-sovetnik-demo-xxxx.vercel.app/?demo=1`  
   Вкладки должны переключаться сами ~30 секунд, внизу — подписи шагов.

---

## Часть 3. Обновление демо после изменений в коде

Каждый раз, когда код попадает в GitHub, Vercel собирает новую версию автоматически.

```powershell
cd "C:\Users\Operator\Desktop\AlfaSovetnik_full_copy"
git add .
git commit -m "Описание изменений"
git push
```

Через 1–2 минуты на том же URL будет новая сборка. В панели Vercel → **Deployments** виден статус и лог ошибок, если сборка упала.

---

## Часть 4. Удобная ссылка и доступ для коллег

### Постоянный домен Vercel

1. Vercel → ваш проект → **Settings** → **Domains**.
2. Можно оставить домен `*.vercel.app` или добавить свой (например `demo.ваша-компания.ru`) по инструкции Vercel.

### Что отправить команде

Скопируйте в письмо / чат:

```
Прототип Альфа-Советник:
— Полный интерфейс: https://ВАШ-ПРОЕКТ.vercel.app/
— Автодемо 30 сек (все разделы): https://ВАШ-ПРОЕКТ.vercel.app/?demo=1

При первом входе без ?demo=1 показывается окно «Уточните данные».
Чтобы увидеть его снова: Настройки → сброс онбординга или режим инкогнито.
```

### Доступ к приватному репозиторию

- **GitHub:** Settings репозитория → **Collaborators** — пригласить коллег.
- **Vercel:** Project → **Settings** → **Team** — добавить участников с аккаунтом Vercel.

---

## Часть 5. Альтернатива — деплой через CLI (без GitHub)

Если репозиторий на GitHub пока не нужен:

```powershell
npm install -g vercel
cd "C:\Users\Operator\Desktop\AlfaSovetnik_full_copy"
vercel login
vercel
```

На вопросы CLI:

- Set up and deploy? **Y**
- Which scope? — ваш аккаунт
- Link to existing project? **N** (первый раз)
- Project name? — например `alfa-sovetnik-demo`
- In which directory is your code? — **./** (Enter)

Продакшен-деплой:

```powershell
vercel --prod
```

Ссылку CLI выведет в консоль. Для обновлений снова запускайте `vercel --prod` из папки проекта.

---

## Устранение проблем

### Сборка падает с ошибкой TypeScript / npm

1. Локально выполните: `npm install` и `npm run build`.
2. Исправьте ошибки, закоммитьте, `git push`.
3. В Vercel откройте **Deployments** → упавший деплой → **Building** → лог.

### Страница 404 при прямом заходе на `/finance`

Убедитесь, что в корне репозитория есть `vercel.json` с `rewrites` (см. репозиторий). Закоммитьте и передеплойте.

### Автотур не запускается

В URL обязательно параметр: **`?demo=1`** (или `?tour=1`). Без него приложение работает в обычном режиме.

### Онбординг мешает показу

Для презентации используйте только ссылку с `?demo=1` — модальное окно «Уточните данные» не показывается.

### Долгая установка зависимостей

Пакет `playwright` в devDependencies увеличивает время `npm install`, но на работу сайта не влияет. При желании его можно вынести в optional — для демо на Vercel это не обязательно.

---

## Краткий чеклист

- [ ] Node.js и Git установлены
- [ ] Код в репозитории GitHub
- [ ] Проект импортирован в Vercel, сборка **Ready**
- [ ] Открываются `/`, `/finance`, `/ideas`
- [ ] F5 на `/finance` не даёт 404
- [ ] `/?demo=1` проходит все 7 разделов за ~30 с
- [ ] Ссылка отправлена команде

---

## Связанные материалы

- Автотур и запись видео локально: [VIDEO_DEMO.md](./VIDEO_DEMO.md)
- Настройки сборки в репозитории: `vercel.json` в корне проекта
