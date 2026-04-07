const express = require('express');
const router = express.Router();
const authController = require('../controllers/authController');
const { isAuthenticated } = require('../middleware/auth');

// Маршрут реєстрації
router.post('/register', authController.register);

// Маршрут входу
router.post('/login', authController.login);

// Маршрут виходу
router.post('/logout', authController.logout);

// Захищений маршрут
router.get('/protected', isAuthenticated, (req, res) => {
    res.status(200).json({
        success: true,
        message: 'Доступ до захищеного маршруту надано',
        user: {
            id: req.user.id,
            email: req.user.email,
            name: req.user.name
        }
    });
});

// Маршрут для отримання поточного користувача
router.get('/me', authController.getCurrentUser);

// Маршрут для отримання всіх користувачів (для тестування)
router.get('/users', authController.getAllUsers);

module.exports = router;
