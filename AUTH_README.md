# Express.js з Passport.js Авторизацією

## Опис проекту
Express сервер з повноцінною системою авторизації на основі Passport.js, підтримкою сесій та захищеними маршрутами.

## Встановлені залежності
- **express** - веб-фреймворк
- **passport** - бібліотека для авторизації
- **passport-local** - стратегія локальної авторизації (email/password)
- **express-session** - middleware для роботи з сесіями
- **bcrypt** - хешування паролів
- **ejs** і **pug** - шаблонізатори

## Структура проекту
```
├── server.js                    # Точка входу
├── src/
│   ├── app.js                   # Конфігурація Express та Passport
│   ├── config/
│   │   └── passport-config.js   # Конфігурація стратегій Passport
│   ├── controllers/
│   │   ├── authController.js    # Контролери авторизації
│   │   ├── usersController.js
│   │   └── articlesController.js
│   ├── middleware/
│   │   └── auth.js              # Middleware для захисту маршрутів
│   ├── routes/
│   │   ├── auth.js              # Маршрути авторизації
│   │   ├── index.js
│   │   ├── users.js
│   │   └── articles.js
│   └── views/                   # Шаблони
```

## API Endpoints

### Авторизація

#### 1. Реєстрація користувача
**POST** `/auth/register`

**Body:**
```json
{
  "email": "user@example.com",
  "password": "securepassword",
  "name": "User Name"
}
```

**Відповідь:**
```json
{
  "success": true,
  "message": "Користувача успішно зареєстровано",
  "user": {
    "id": "1234567890",
    "email": "user@example.com",
    "name": "User Name"
  }
}
```

#### 2. Вхід
**POST** `/auth/login`

**Body:**
```json
{
  "email": "user@example.com",
  "password": "securepassword"
}
```

**Відповідь:**
```json
{
  "success": true,
  "message": "Успішний вхід",
  "user": {
    "id": "1234567890",
    "email": "user@example.com",
    "name": "User Name"
  }
}
```

#### 3. Вихід
**POST** `/auth/logout`

**Відповідь:**
```json
{
  "success": true,
  "message": "Успішний вихід"
}
```

#### 4. Захищений маршрут
**GET** `/auth/protected`

**Headers:** Потрібна активна сесія (cookie)

**Відповідь:**
```json
{
  "success": true,
  "message": "Доступ до захищеного маршруту надано",
  "user": {
    "id": "1234567890",
    "email": "user@example.com",
    "name": "User Name"
  }
}
```

#### 5. Отримати поточного користувача
**GET** `/auth/me`

**Відповідь:**
```json
{
  "success": true,
  "user": {
    "id": "1234567890",
    "email": "user@example.com",
    "name": "User Name"
  }
}
```

#### 6. Отримати всіх користувачів (для тестування)
**GET** `/auth/users`

**Відповідь:**
```json
{
  "success": true,
  "users": [
    {
      "id": "1234567890",
      "email": "user@example.com",
      "name": "User Name"
    }
  ]
}
```

## Запуск проекту

### Встановлення залежностей
```bash
npm install
```

### Запуск сервера
```bash
npm start
```

Або для розробки з автоматичним перезапуском:
```bash
npm run dev
```

Сервер запуститься на `http://localhost:3000`

## Тестування API

### За допомогою curl:

**1. Реєстрація:**
```bash
curl -X POST http://localhost:3000/auth/register \
  -H "Content-Type: application/json" \
  -d "{\"email\":\"test@example.com\",\"password\":\"password123\",\"name\":\"Test User\"}" \
  -c cookies.txt
```

**2. Вхід:**
```bash
curl -X POST http://localhost:3000/auth/login \
  -H "Content-Type: application/json" \
  -d "{\"email\":\"test@example.com\",\"password\":\"password123\"}" \
  -c cookies.txt
```

**3. Доступ до захищеного маршруту:**
```bash
curl -X GET http://localhost:3000/auth/protected \
  -b cookies.txt
```

**4. Вихід:**
```bash
curl -X POST http://localhost:3000/auth/logout \
  -b cookies.txt
```

### За допомогою PowerShell:

**1. Реєстрація:**
```powershell
$body = @{
    email = "test@example.com"
    password = "password123"
    name = "Test User"
} | ConvertTo-Json

$session = New-Object Microsoft.PowerShell.Commands.WebRequestSession
Invoke-RestMethod -Uri "http://localhost:3000/auth/register" -Method Post -Body $body -ContentType "application/json" -SessionVariable session
```

**2. Вхід:**
```powershell
$body = @{
    email = "test@example.com"
    password = "password123"
} | ConvertTo-Json

Invoke-RestMethod -Uri "http://localhost:3000/auth/login" -Method Post -Body $body -ContentType "application/json" -WebSession $session
```

**3. Захищений маршрут:**
```powershell
Invoke-RestMethod -Uri "http://localhost:3000/auth/protected" -Method Get -WebSession $session
```

## Особливості реалізації

### Passport.js
- Використовується локальна стратегія з email та паролем
- Паролі хешуються за допомогою bcrypt (10 rounds)
- Серіалізація/десеріалізація користувача в сесію

### Express Session
- Налаштовано збереження сесії в пам'яті (для production використовуйте Redis або іншу БД)
- Cookie параметри:
  - `httpOnly: true` - захист від XSS атак
  - `secure: false` - встановіть true для HTTPS
  - `maxAge: 24 години` - тривалість сесії

### Безпека
- Паролі не зберігаються в відкритому вигляді
- Використання httpOnly cookies
- Перевірка авторизації через middleware
- ВАЖЛИВО: Змініть `secret` ключ в app.js для production!

### Зберігання даних
Поточна реалізація використовує масив в пам'яті для зберігання користувачів. 
**Для production необхідно інтегрувати базу даних** (MongoDB, PostgreSQL, MySQL).

## Middleware авторизації

Для захисту будь-якого маршруту використовуйте middleware `isAuthenticated`:

```javascript
const { isAuthenticated } = require('./middleware/auth');

router.get('/my-protected-route', isAuthenticated, (req, res) => {
    // Доступ тільки для авторизованих користувачів
    res.json({ user: req.user });
});
```

## Наступні кроки для покращення

1. **База даних**: Інтеграція з MongoDB/PostgreSQL
2. **Email верифікація**: Підтвердження email при реєстрації
3. **Reset пароля**: Функція відновлення пароля
4. **OAuth**: Додати соціальні мережі (Google, Facebook)
5. **JWT токени**: Альтернатива сесіям для API
6. **Rate limiting**: Захист від брут-форс атак
7. **HTTPS**: Обов'язково для production
8. **Валідація**: Додаткова валідація вхідних даних

## Автор
Express MVC Server з Passport.js авторизацією
