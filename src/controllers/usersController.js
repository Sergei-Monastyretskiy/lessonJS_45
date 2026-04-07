// Контролер для управління користувачами

// GET /users - Отримати всіх користувачів (PUG)
const getUsers = (req, res) => {
    res.render('users', {
        title: 'Список користувачів'
    });
};

// POST /users - Створити нового користувача
const createUser = (req, res) => {
    res.send('Post users route');
};

// GET /users/:userId - Отримати користувача за ID (PUG)
const getUserById = (req, res) => {
    const { userId } = req.params;
    // Дані для демонстрації
    const userNames = {
        1: "Іван Петренко",
        2: "Марія Коваленко",
        3: "Олександр Шевченко",
        4: "Оксана Бондаренко"
    };
    const userEmails = {
        1: "ivan@example.com",
        2: "maria@example.com",
        3: "alex@example.com",
        4: "oksana@example.com"
    };
    res.render('user-detail', {
        title: `Деталі користувача #${userId}`,
        userId,
        userNames,
        userEmails
    });
};

// PUT /users/:userId - Оновити користувача за ID
const updateUser = (req, res) => {
    const { userId } = req.params;
    res.send(`Put user by Id route: ${userId}`);
};

// DELETE /users/:userId - Видалити користувача за ID
const deleteUser = (req, res) => {
    const { userId } = req.params;
    res.send(`Delete user by Id route: ${userId}`);
};

module.exports = {
    getUsers,
    createUser,
    getUserById,
    updateUser,
    deleteUser
};
