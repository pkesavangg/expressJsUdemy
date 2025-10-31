const http = require('http');

const host = 'localhost';
const port = 3000;

const requestListener = function (req, res) {
    
    console.log(req, "request");
    res.setHeader('Content-Type', 'application/json');
    // res.writeHead(200);
    const data = { message: 'Hello World' };
    res.write(JSON.stringify(data));
    res.end("JSON.stringify(data)");
    console.log(data, "data");
};

const server = http.createServer(requestListener);
server.listen(port, host, () => {
    console.log(`Server is running on http://${host}:${port}`);
});