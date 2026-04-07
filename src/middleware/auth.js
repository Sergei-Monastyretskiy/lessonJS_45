// Middleware для перевірки авторизації
function isAuthenticated(req, res, next) {
    if (req.isAuthenticated()) {
        return next();
    }

    res.status(401).json({
        success: false,
        message: 'Доступ заборонено. Необхідна авторизація.'
    });
}

module.exports = { isAuthenticated };
