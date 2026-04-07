# 🚀 Швидкий старт - Passport.js Авторизація

## Крок 1: Встановлення
```bash
npm install
```

## Крок 2: Запуск сервера
```bash
npm start
```
Сервер запуститься на `http://localhost:3000`

## Крок 3: Тестування

### Автоматичне тестування
У новому терміналі:
```bash
node test-api.js
```

### Ручне тестування (PowerShell)

**1. Реєстрація:**
```powershell
$body = @{email="test@example.com";password="test123";name="Test User"} | ConvertTo-Json
Invoke-RestMethod "http://localhost:3000/auth/register" -Method Post -Body $body -ContentType "application/json"
```

**2. Вхід:**
```powershell
$session = New-Object Microsoft.PowerShell.Commands.WebRequestSession
$body = @{email="test@example.com";password="test123"} | ConvertTo-Json
Invoke-RestMethod "http://localhost:3000/auth/login" -Method Post -Body $body -ContentType "application/json" -WebSession $session -SessionVariable session
```

**3. Захищений маршрут:**
```powershell
Invoke-RestMethod "http://localhost:3000/auth/protected" -Method Get -WebSession $session
```

**4. Вихід:**
```powershell
Invoke-RestMethod "http://localhost:3000/auth/logout" -Method Post -WebSession $session
```

## 📋 Доступні маршрути

- `POST /auth/register` - Реєстрація
- `POST /auth/login` - Вхід
- `POST /auth/logout` - Вихід
- `GET /auth/protected` - Захищений маршрут (потрібна авторизація)
- `GET /auth/me` - Поточний користувач
- `GET /auth/users` - Список користувачів

## 📚 Детальна документація

- **[README.md](README.md)** - Основна документація
- **[AUTH_README.md](AUTH_README.md)** - Детальна документація авторизації
- **[TESTING_EXAMPLES.md](TESTING_EXAMPLES.md)** - Приклади тестування

## ✅ Що реалізовано

- ✅ Passport.js з локальною стратегією (email + пароль)
- ✅ Express Session з cookies
- ✅ Bcrypt для хешування паролів
- ✅ Middleware для захисту маршрутів
- ✅ Маршрути реєстрації, входу, виходу
- ✅ Захищений маршрут `/auth/protected`

## 🔐 Безпека

- Паролі хешуються за допомогою bcrypt
- Cookies з httpOnly для захисту від XSS
- Перевірка авторизації через Passport middleware
- **ВАЖЛИВО:** Змініть секретний ключ в `src/app.js` для production!
