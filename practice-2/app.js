// Подключаем (импортируем) библиотеку express, которую мы только что установили
const express = require('express');

// Создаем само приложение (сервер), вызывая функцию express()
const app = express();

// Определяем порт, на котором будет работать сервер. 3000 - стандартный для разработки.
const port = 3000;

// --- Важно: Middleware для парсинга JSON ---
// Чтобы сервер понимал, когда мы отправляем ему данные в формате JSON (например, при создании товара),
// нужно использовать встроенный middleware express.json().
// Это добавит свойство body к объекту запроса (req.body).
app.use(express.json());

// --- Создаем "базу данных" в памяти ---
// Так как мы еще не умеем работать с настоящими базами данных, будем хранить товары просто в переменной (массиве).
// Это временно, пока сервер работает. Как только сервер перезапустится, все данные пропадут. Для учебного примера нормально.
let products = [
    { id: 1, name: 'Ноутбук', price: 75000 },
    { id: 2, name: 'Мышь', price: 1500 },
    { id: 3, name: 'Клавиатура', price: 3500 }
];

// --- НАСТРОЙКА МАРШРУТОВ (ROUTES) ---

// 1. ПОЛУЧИТЬ ВСЕ ТОВАРЫ (READ - Read)
// app.get() означает, что мы ловим GET-запросы.
// Первый параметр - это путь (URL). '/products' значит, что функция сработает, если придет запрос на http://localhost:3000/products
app.get('/products', (req, res) => {
    // req - объект запроса (информация от клиента)
    // res - объект ответа (то, что мы отправим клиенту)

    // Отправляем обратно массив products в формате JSON.
    // Метод json() сам установит нужный заголовок Content-Type и преобразует массив в строку.
    res.json(products);
});

// 2. ПОЛУЧИТЬ ОДИН ТОВАР ПО ID (READ - Read)
// В пути мы используем двоеточие (:id). Это значит, что id - это динамическая часть URL.
// Например, /products/2 - сюда попадет число 2.
app.get('/products/:id', (req, res) => {
    // Получаем id из параметров запроса. req.params - это объект, который содержит все динамические части.
    // Важно! req.params.id всегда строка, поэтому преобразуем его в число для сравнения.
    const productId = parseInt(req.params.id);

    // Ищем товар в массиве, у которого id совпадает с productId.
    // Метод find() вернет первый подходящий элемент или undefined, если ничего не найдено.
    const product = products.find(p => p.id === productId);

    // Если товар не найден (product === undefined)
    if (!product) {
        // Отправляем статус 404 (Not Found) и сообщение об ошибке в JSON
        return res.status(404).json({ message: 'Товар не найден' });
    }

    // Если товар найден, отправляем его обратно клиенту
    res.json(product);
});

// 3. СОЗДАТЬ НОВЫЙ ТОВАР (CREATE - Create)
// Ловим POST-запрос на /products
app.post('/products', (req, res) => {
    // Данные от клиента лежат в req.body. Это возможно благодаря middleware express.json().
    // Мы ожидаем, что клиент пришлет JSON вида { "name": "Название", "price": 1000 }
    const { name, price } = req.body;

    // Простейшая проверка: если нет name или price
    if (!name || price === undefined) {
        // Статус 400 (Bad Request) - клиент прислал неполные данные
        return res.status(400).json({ message: 'Пожалуйста, укажите название и цену товара' });
    }

    // Создаем новый объект товара.
    // Генерируем новый ID. В реальном проекте так делать нельзя, но для учебных целей сойдет.
    // Date.now() возвращает текущее время в миллисекундах. Это число почти всегда уникально для одного запуска.
    const newProduct = {
        id: Date.now(),
        name: name,
        price: price
    };

    // Добавляем новый товар в массив
    products.push(newProduct);

    // Отправляем обратно созданный товар и статус 201 (Created), что означает "успешно создано".
    res.status(201).json(newProduct);
});

// 4. ОБНОВИТЬ ТОВАР (UPDATE - Update)
// Используем PATCH-запрос (или PUT, но PATCH чаще для частичного обновления).
app.patch('/products/:id', (req, res) => {
    const productId = parseInt(req.params.id);
    // Получаем данные для обновления из тела запроса
    const { name, price } = req.body;

    // Ищем индекс товара, который нужно обновить
    const index = products.findIndex(p => p.id === productId);

    // Если товар не найден (index === -1)
    if (index === -1) {
        return res.status(404).json({ message: 'Товар не найден' });
    }

    // Обновляем поля товара. Если какое-то поле не было передано (undefined), оставляем старое значение.
    if (name !== undefined) {
        products[index].name = name;
    }
    if (price !== undefined) {
        products[index].price = price;
    }

    // Отправляем обновленный товар обратно клиенту
    res.json(products[index]);
});

// 5. УДАЛИТЬ ТОВАР (DELETE - Delete)
app.delete('/products/:id', (req, res) => {
    const productId = parseInt(req.params.id);

    // Находим индекс товара для удаления
    const index = products.findIndex(p => p.id === productId);

    if (index === -1) {
        return res.status(404).json({ message: 'Товар не найден' });
    }

    // Удаляем элемент из массива. splice(index, 1) удалит 1 элемент на позиции index.
    products.splice(index, 1);

    // Отправляем просто статус 204 (No Content), так как удалять обычно нечего возвращать.
    // Или можно отправить сообщение об успехе.
    res.status(200).json({ message: 'Товар успешно удален' });
});

// --- ЗАПУСК СЕРВЕРА ---
app.listen(port, () => {
    console.log(`Сервер запущен и слушает порт ${port}`);
    console.log(`Пример: http://localhost:${port}/products`);
});