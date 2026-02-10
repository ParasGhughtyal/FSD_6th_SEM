const http = require('http');
const fs = require('fs')

const server = http.createServer((req, res) => {
    if (req.url === '/') {
        fs.readFile('index.html', 'utf-8', (err, htmlContente) => {
            if (err) {
                res.statusCode = 500;
                res.end('Inernal Server Error');
                return;
            }
            res.setHeader('Content-Type', 'text/html');
            res.end(htmlContent);
        });
    } else if (req.url === '/style.css') {
        fs.readFile('style.css', 'utf-8', (err, cssContent) => {
            if (err) {
                res.statusCode = 500;
                res.end('Internal Server Error');
                return;
            }
            res.setHeader('Content-Type', 'text/css');
            res.end(cssContent);
        });
    } else {
        res.statusCode = 404;
        res.end('Not End');
    }
});

const port = 3000;
server.listen((port), ()=> {
    console.log("The Server is running");
})