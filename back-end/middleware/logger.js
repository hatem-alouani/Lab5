// middleware/logger.js
const loggerMiddleware = (req, res, next) => {
    const date = new Date().toLocaleString();
    console.log(`[${date}] ${req.method} requête reçue sur l'URL : ${req.url}`);
    
    // Indispensable pour passer à l'étape suivante (Route ou Middleware suivant)
    next();
};

module.exports = loggerMiddleware;