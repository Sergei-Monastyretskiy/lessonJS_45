# Тестування API авторизації

## Приклади для PowerShell

### 1. Реєстрація нового користувача
```powershell
$registerBody = @{
    email = "john.doe@example.com"
    password = "mySecurePassword123"
    name = "John Doe"
} | ConvertTo-Json

Invoke-RestMethod -Uri "http://localhost:3000/auth/register" `
    -Method Post `
    -Body $registerBody `
    -ContentType "application/json"
```

### 2. Вхід і збереження сесії
```powershell
# Створюємо об'єкт для збереження сесії
$session = New-Object Microsoft.PowerShell.Commands.WebRequestSession

$loginBody = @{
    email = "john.doe@example.com"
    password = "mySecurePassword123"
} | ConvertTo-Json

Invoke-RestMethod -Uri "http://localhost:3000/auth/login" `
    -Method Post `
    -Body $loginBody `
    -ContentType "application/json" `
    -WebSession $session `
    -SessionVariable session
```

### 3. Доступ до захищеного маршруту
```powershell
# Використовуємо збережену сесію з попереднього кроку
Invoke-RestMethod -Uri "http://localhost:3000/auth/protected" `
    -Method Get `
    -WebSession $session
```

### 4. Отримання інформації про поточного користувача
```powershell
Invoke-RestMethod -Uri "http://localhost:3000/auth/me" `
    -Method Get `
    -WebSession $session
```

### 5. Отримання списку всіх користувачів
```powershell
Invoke-RestMethod -Uri "http://localhost:3000/auth/users" `
    -Method Get
```

### 6. Вихід з системи
```powershell
Invoke-RestMethod -Uri "http://localhost:3000/auth/logout" `
    -Method Post `
    -WebSession $session
```

### 7. Спроба доступу до захищеного маршруту без авторизації
```powershell
# Це має повернути помилку 401
Invoke-RestMethod -Uri "http://localhost:3000/auth/protected" `
    -Method Get
```

---

## Повний сценарій тестування

```powershell
Write-Host "=== Тестування системи авторизації ===" -ForegroundColor Green

# 1. Реєстрація
Write-Host "`n1. Реєстрація користувача..." -ForegroundColor Yellow
$registerBody = @{
    email = "test@example.com"
    password = "testpass123"
    name = "Test User"
} | ConvertTo-Json

try {
    $registerResult = Invoke-RestMethod -Uri "http://localhost:3000/auth/register" `
        -Method Post `
        -Body $registerBody `
        -ContentType "application/json"
    Write-Host "✓ Реєстрація успішна: $($registerResult.message)" -ForegroundColor Green
    $registerResult | ConvertTo-Json
} catch {
    Write-Host "✗ Помилка реєстрації: $($_.Exception.Message)" -ForegroundColor Red
}

# 2. Вхід
Write-Host "`n2. Вхід користувача..." -ForegroundColor Yellow
$session = New-Object Microsoft.PowerShell.Commands.WebRequestSession
$loginBody = @{
    email = "test@example.com"
    password = "testpass123"
} | ConvertTo-Json

try {
    $loginResult = Invoke-RestMethod -Uri "http://localhost:3000/auth/login" `
        -Method Post `
        -Body $loginBody `
        -ContentType "application/json" `
        -WebSession $session `
        -SessionVariable session
    Write-Host "✓ Вхід успішний: $($loginResult.message)" -ForegroundColor Green
    $loginResult | ConvertTo-Json
} catch {
    Write-Host "✗ Помилка входу: $($_.Exception.Message)" -ForegroundColor Red
}

# 3. Доступ до захищеного маршруту
Write-Host "`n3. Доступ до захищеного маршруту..." -ForegroundColor Yellow
try {
    $protectedResult = Invoke-RestMethod -Uri "http://localhost:3000/auth/protected" `
        -Method Get `
        -WebSession $session
    Write-Host "✓ Доступ дозволено: $($protectedResult.message)" -ForegroundColor Green
    $protectedResult | ConvertTo-Json
} catch {
    Write-Host "✗ Помилка доступу: $($_.Exception.Message)" -ForegroundColor Red
}

# 4. Поточний користувач
Write-Host "`n4. Отримання інформації про користувача..." -ForegroundColor Yellow
try {
    $meResult = Invoke-RestMethod -Uri "http://localhost:3000/auth/me" `
        -Method Get `
        -WebSession $session
    Write-Host "✓ Користувач: $($meResult.user.email)" -ForegroundColor Green
    $meResult | ConvertTo-Json
} catch {
    Write-Host "✗ Помилка: $($_.Exception.Message)" -ForegroundColor Red
}

# 5. Список користувачів
Write-Host "`n5. Список всіх користувачів..." -ForegroundColor Yellow
try {
    $usersResult = Invoke-RestMethod -Uri "http://localhost:3000/auth/users" `
        -Method Get
    Write-Host "✓ Кількість користувачів: $($usersResult.users.Count)" -ForegroundColor Green
    $usersResult | ConvertTo-Json
} catch {
    Write-Host "✗ Помилка: $($_.Exception.Message)" -ForegroundColor Red
}

# 6. Вихід
Write-Host "`n6. Вихід користувача..." -ForegroundColor Yellow
try {
    $logoutResult = Invoke-RestMethod -Uri "http://localhost:3000/auth/logout" `
        -Method Post `
        -WebSession $session
    Write-Host "✓ Вихід успішний: $($logoutResult.message)" -ForegroundColor Green
    $logoutResult | ConvertTo-Json
} catch {
    Write-Host "✗ Помилка виходу: $($_.Exception.Message)" -ForegroundColor Red
}

# 7. Спроба доступу після виходу
Write-Host "`n7. Спроба доступу після виходу..." -ForegroundColor Yellow
try {
    $failedAccess = Invoke-RestMethod -Uri "http://localhost:3000/auth/protected" `
        -Method Get `
        -WebSession $session
    Write-Host "✗ Помилка: доступ не повинен бути дозволений!" -ForegroundColor Red
} catch {
    Write-Host "✓ Доступ заборонено (як і очікувалося)" -ForegroundColor Green
}

Write-Host "`n=== Тестування завершено ===" -ForegroundColor Green
```

---

## Короткі команди для швидкого тестування

### Реєстрація + Вхід + Захищений маршрут (одна послідовність)
```powershell
# Реєстрація
$body1 = @{email="user1@test.com";password="pass123";name="User 1"} | ConvertTo-Json
Invoke-RestMethod "http://localhost:3000/auth/register" -Method Post -Body $body1 -ContentType "application/json"

# Вхід
$session = New-Object Microsoft.PowerShell.Commands.WebRequestSession
$body2 = @{email="user1@test.com";password="pass123"} | ConvertTo-Json
Invoke-RestMethod "http://localhost:3000/auth/login" -Method Post -Body $body2 -ContentType "application/json" -WebSession $session -SessionVariable session

# Захищений маршрут
Invoke-RestMethod "http://localhost:3000/auth/protected" -Method Get -WebSession $session
```

### Перевірка помилок

**Реєстрація з існуючим email:**
```powershell
$body = @{email="user1@test.com";password="pass123"} | ConvertTo-Json
Invoke-RestMethod "http://localhost:3000/auth/register" -Method Post -Body $body -ContentType "application/json"
# Очікується помилка 400
```

**Вхід з неправильним паролем:**
```powershell
$body = @{email="user1@test.com";password="wrongpass"} | ConvertTo-Json
Invoke-RestMethod "http://localhost:3000/auth/login" -Method Post -Body $body -ContentType "application/json"
# Очікується помилка 401
```

**Доступ до /protected без авторизації:**
```powershell
Invoke-RestMethod "http://localhost:3000/auth/protected" -Method Get
# Очікується помилка 401
```

---

## Примітки
- Всі команди припускають, що сервер запущено на `http://localhost:3000`
- Використовуйте `-WebSession $session` для збереження cookies між запитами
- Для форматованого виводу додайте `| ConvertTo-Json` або `| Format-List`
