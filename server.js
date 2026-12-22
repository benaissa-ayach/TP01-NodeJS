const http = require('http');
const products = [
 { id: 1, name: 'Ordinateur', price: 5000 },
 { id: 2, name: 'Souris', price: 100 },
 { id: 3, name: 'Clavier', price: 250 }
];

const server = http.createServer((req, res) => {
    if (req.url === '/') {
        res.end('Page accueil');
    } else if (req.url === '/products') {
        res.setHeader('Content-Type', 'application/json');
        res.end(JSON.stringify(products));
    } else if (req.url === '/users') {
        res.end('Liste des utilisateurs');
    } else {
        res.statusCode = 404;
        res.end('Page introuvable');
    }
});
const PORT = Number(process.env.PORT || 3000);
server.listen(PORT, () => {
    console.log(`Serveur : ${PORT}`);
});
