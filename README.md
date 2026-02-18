# Практические работы по дисциплине "Фронтенд и бэкенд разработка"

Панчева Альбина
Группа: ЭФБО-12-24

**Файлы:**
- `index.html` - структура карточки
- `style.scss` - исходный код на SASS
- `style.css` - скомпилированный CSS

### Практическое занятие №2: Сервер на Node.js + Express
**Папка:** `practice-2-express-api/`

Реализовано REST API для управления списком товаров с операциями CRUD.

**Эндпоинты**:
- `GET /products` - получить все товары
- `GET /products/:id` - получить товар по ID
- `POST /products` - создать новый товар
- `PATCH /products/:id` - обновить товар
- `DELETE /products/:id` - удалить товар

**Запуск сервера:**
```bash
cd practice-2-express-api
npm install
node app.js# frontend-backend-practices
# frontend-backend-practices
