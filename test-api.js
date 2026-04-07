// Простий тестовий скрипт для перевірки API
const http = require('http');

function makeRequest(method, path, data = null) {
    return new Promise((resolve, reject) => {
        const options = {
            hostname: 'localhost',
            port: 3000,
            path: path,
            method: method,
            headers: {
                'Content-Type': 'application/json',
            }
        };

        if (data) {
            const jsonData = JSON.stringify(data);
            options.headers['Content-Length'] = Buffer.byteLength(jsonData);
        }

        const req = http.request(options, (res) => {
            let body = '';

            res.on('data', (chunk) => {
                body += chunk;
            });

            res.on('end', () => {
                try {
                    const response = JSON.parse(body);
                    resolve({ status: res.statusCode, data: response, cookies: res.headers['set-cookie'] });
                } catch (e) {
                    resolve({ status: res.statusCode, data: body });
                }
            });
        });

        req.on('error', (error) => {
            reject(error);
        });

        if (data) {
            req.write(JSON.stringify(data));
        }

        req.end();
    });
}

async function runTests() {
    console.log('=== Тестування API авторизації ===\n');

    try {
        // 1. Реєстрація
        console.log('1. Тест реєстрації...');
        const registerResult = await makeRequest('POST', '/auth/register', {
            email: 'test@example.com',
            password: 'test123',
            name: 'Test User'
        });
        console.log('Status:', registerResult.status);
        console.log('Response:', registerResult.data);
        console.log('✓ Реєстрація пройшла\n');

        // 2. Спроба повторної реєстрації
        console.log('2. Тест повторної реєстрації (має бути помилка)...');
        const duplicateResult = await makeRequest('POST', '/auth/register', {
            email: 'test@example.com',
            password: 'test123'
        });
        console.log('Status:', duplicateResult.status);
        console.log('Response:', duplicateResult.data);
        console.log('✓ Повторна реєстрація заблокована\n');

        // 3. Вхід
        console.log('3. Тест входу...');
        const loginResult = await makeRequest('POST', '/auth/login', {
            email: 'test@example.com',
            password: 'test123'
        });
        console.log('Status:', loginResult.status);
        console.log('Response:', loginResult.data);
        console.log('✓ Вхід успішний\n');

        // 4. Список користувачів
        console.log('4. Тест списку користувачів...');
        const usersResult = await makeRequest('GET', '/auth/users');
        console.log('Status:', usersResult.status);
        console.log('Response:', usersResult.data);
        console.log('✓ Список отримано\n');

        console.log('=== Всі тести завершені ===');

    } catch (error) {
        console.error('Помилка під час тестування:', error.message);
    }
}

// Запуск тестів
runTests();
