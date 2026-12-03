const http = require("http");
const fs = require("fs");

const server = http.createServer((req, res) => {

    // Home Route
    if (req.url === "/") {
        fs.readFile("home.html", (err, data) => {
            res.end(data);
        });
    }

    // About Route
    else if (req.url === "/about") {
        fs.readFile("about.html", (err, data) => {
            res.end(data);
        });
    }

    // Service Route
    else if (req.url === "/service") {
        fs.readFile("service.html", (err, data) => {
            res.end(data);
        });
    }

    // Contact Route
    else if (req.url === "/contact") {
        fs.readFile("contact.html", (err, data) => {
            res.end(data);
        });
    }

    // Form Submit Route
    else if (req.url === "/submitForm" && req.method === "POST") {

        let body = [];

        req.on("data", (chunks) => {
            console.log("Received Chunks:", chunks);

            body.push(chunks);
        });

        req.on("end", () => {

            const buffer = Buffer.concat(body);

            console.log("Form Data Buffer:", buffer);

            console.log("Form Data String:", buffer.toString());

            res.end("Form Submitted Successfully!");
        });

    }

    else {
        res.end("404 Page Not Found");
    }

});

server.listen(3000, () => {
    console.log("Server running at http://localhost:3000");
});

// Topics to Learn
// show form data in json format
//buffer .toString
//buffer.from
//EventEmitter
//Stream
//Event Loop