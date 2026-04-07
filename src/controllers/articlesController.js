// Контролер для управління статтями

// GET /articles - Отримати всі статті (EJS)
const getArticles = (req, res) => {
    res.render('articles.ejs', {
        title: 'Список статей'
    });
};

// POST /articles - Створити нову статтю
const createArticle = (req, res) => {
    res.send('Post articles route');
};

// GET /articles/:articleId - Отримати статтю за ID (EJS)
const getArticleById = (req, res) => {
    const { articleId } = req.params;
    // Дані для демонстрації
    const articleTitles = {
        1: "Як працює Express",
        2: "Вступ до Node.js",
        3: "Шаблонізатори в Express",
        4: "MVC патерн"
    };
    const articleAuthors = {
        1: "Іван Петренко",
        2: "Марія Коваленко",
        3: "Олександр Шевченко",
        4: "Оксана Бондаренко"
    };
    // Форматування дати на сервері
    let pubDate;
    try {
        pubDate = new Date().toLocaleDateString('uk-UA');
    } catch (e) {
        pubDate = new Date().toLocaleDateString();
    }
    res.render('article-detail.ejs', {
        title: `Деталі статті #${articleId}`,
        articleId,
        articleTitles,
        articleAuthors,
        pubDate
    });
};

// PUT /articles/:articleId - Оновити статтю за ID
const updateArticle = (req, res) => {
    const { articleId } = req.params;
    res.send(`Put article by Id route: ${articleId}`);
};

// DELETE /articles/:articleId - Видалити статтю за ID
const deleteArticle = (req, res) => {
    const { articleId } = req.params;
    res.send(`Delete article by Id route: ${articleId}`);
};

module.exports = {
    getArticles,
    createArticle,
    getArticleById,
    updateArticle,
    deleteArticle
};
