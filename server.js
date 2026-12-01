import express from "express";

import { routeHello, routeAPINames } from "./routes.js";

const server = express();
const port = 3000;

server.get("/hello", function (req, res) {
    const response = routeHello();
    res.send(response);
});

server.get("/api/names", async function (req, res) {
    try {
        const response = await routeAPINames();

        const output = response.map(user =>
            `id: ${user.id}, name: ${user.name}`
        ).join("\n");

        res.type("text/plain").send(output);

    } catch (err) {
        console.log(err);
        res.status(500).send("Server Error");
    }
});

server.listen(port, function () {
    console.log("Listening on " + port);

    console.log("--------------------------------");
    console.log("Available Links:");
    console.log("--------------------------------");

    console.log(`Hello: http://localhost:${port}/hello`);

    console.log(`Names: http://localhost:${port}/api/names`);

    console.log("--------------------------------");
});