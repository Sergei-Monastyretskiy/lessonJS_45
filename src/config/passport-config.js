const LocalStrategy = require('passport-local').Strategy;
const bcrypt = require('bcrypt');

// Тимчасове сховище користувачів (в реальному проекті використовуйте базу даних)
const users = [];

function initialize(passport) {
    // Конфігурація локальної стратегії
    const authenticateUser = async (email, password, done) => {
        // Пошук користувача за email
        const user = users.find(user => user.email === email);

        if (!user) {
            return done(null, false, { message: 'Користувача з таким email не знайдено' });
        }

        try {
            // Перевірка пароля
            if (await bcrypt.compare(password, user.password)) {
                return done(null, user);
            } else {
                return done(null, false, { message: 'Невірний пароль' });
            }
        } catch (error) {
            return done(error);
        }
    };

    passport.use(new LocalStrategy({ usernameField: 'email' }, authenticateUser));

    // Серіалізація користувача в сесію
    passport.serializeUser((user, done) => {
        done(null, user.id);
    });

    // Десеріалізація користувача з сесії
    passport.deserializeUser((id, done) => {
        const user = users.find(user => user.id === id);
        done(null, user);
    });
}

// Функція для отримання всіх користувачів (для тестування)
function getUsers() {
    return users;
}

// Функція для додавання нового користувача
function addUser(user) {
    users.push(user);
}

// Функція для пошуку користувача за email
function findUserByEmail(email) {
    return users.find(user => user.email === email);
}

module.exports = { initialize, getUsers, addUser, findUserByEmail };
