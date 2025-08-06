const http = require ('http');
const fs = require('fs')


const server = http.createServer((req,res) => {
    const url = req.url;
    const method = req.method;
    if (url === '/'){
        res.setHeader('Content-Type','text/html');
    res.write('<html>');
    res.write('<head><title>enter message</title><head>');
    res.write('<body><form action="/massage"method="POST"><input type="text"name="message"><button type="submit">send</button></body></form>');
    res.write('</html>');
    return res.end();
    }
    if (url === '/massage' && method === 'POST') {
        fs.writeFileSync('message.txt','DUMMY');
        res.statusCode = 302;
        res.setHeader('Location', '/');
        return res.end();
    }

    res.setHeader('Content-Type','text/html');
    res.write('<html>');
    res.write('<head><title>My first page</title><head>');
    res.write('<body><h1>Helo from my node.js<h1></body>');
    res.write('</html>');
    res.end();
});

server.listen(3000);