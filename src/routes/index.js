const express = require('express');
const router = express.Router();
const usersRouter = require('./users');
const articlesRouter = require('./articles');

// Головний маршрут
router.get('/', (req, res) => {
    res.send('Get root route');
});

// Підключення маршрутів користувачів
router.use('/users', usersRouter);

// Підключення маршрутів статей
router.use('/articles', articlesRouter);

module.exports = router;
