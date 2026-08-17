const http = require("http");

const server = http.createServer((req,res) => {
    res.end("Hello from green field");
});

server.listen(3000);