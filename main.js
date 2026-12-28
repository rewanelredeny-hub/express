//assignment3
//part1
//1- Node.js Event Loop : is a mechanism in Node.js that allowsit to handle asynchronous operations without blocking the main thread
//2-Libuv is a C library used by Node.js ,It helps Node.js handle tasks like file system operation  and It provides the Event Loop and a Thread Pool
//3-Node.js uses Libuv and the Event Loop to handle asynchronous tasks without waiting for them to finish and When a task is completed, its callback is executed
//4-Call Stack:It stores and executes function calls
// Event Queue:It stores callbacks waiting to be executed
//Event Loop:It checks whether the Call Stack is empty and moves callbacks to the Call Stack for execution
//5-a group of threads used to handle tasks like file system operations and cryptography
//6-Blocking code stops other operations until it finishes
//Non-blocking code allows Node.js to continue working without waiting
////////////////////////////////////////////////////////////////////////////////
//part2
//Q1
const fs = require("fs");
const express = require("express");
const app = express();
app.use(express.json());

app.post("/users", (req, res) => {

    let users = JSON.parse(fs.readFileSync("users.json", "utf8"));

    for (let id in users) {
        if (users[id].email == req.body.email)
            return res.json({ message: "Email already exists" });
    }

    users[req.body.id] = req.body;

    fs.writeFileSync("users.json", JSON.stringify(users));

    res.json({ message: "User added successfully." });

});
app.listen(3000);

//Q2
app.patch("/users/:id", (req, res) => {

    let users = JSON.parse(fs.readFileSync("users.json", "utf8"));

    let id = req.params.id;

    if (!users[id]){
        return res.json({ message: "User not found" });
    }

users[id].name = req.body.name;
users[id].age = req.body.age;
users[id].email = req.body.email;

    fs.writeFileSync("users.json", JSON.stringify(users));

    res.json({ message: "User updated successfully." });

});

//Q3
app.delete("/users/:id", (req, res) => {

    let users = JSON.parse(fs.readFileSync("users.json", "utf8"));

    let id = req.params.id;

    if (!users[id])
        return res.json({ message: "User not found" });

    delete users[id];

    fs.writeFileSync("users.json", JSON.stringify(users));

    res.json({ message: "User deleted successfully." });

});

//Q4
app.get("/users/getByName", (req, res) => {

    let users = JSON.parse(fs.readFileSync("users.json", "utf8"));

    let name = req.query.name;

    for (let id in users) {

        if (users[id].name == name) {
            return res.json(users[id]);
        }

    }

    res.json({ message: "User not found" });

});

//Q5
app.get("/users", (req, res) => {

    let users = JSON.parse(fs.readFileSync("users.json", "utf8"));

    res.json(users);

});

//Q6
app.get("/users/filter", (req, res) => {

    let users = JSON.parse(fs.readFileSync("users.json", "utf8"));

    let minAge = Number(req.query.minAge);

    let result = {};

    for (let id in users) {

        if (users[id].age >= minAge) {
            result[id] = users[id];
        }

    }

    res.json(result);

});

//Q7
app.get("/users/:id", (req, res) => {

    let users = JSON.parse(fs.readFileSync("users.json", "utf8"));

    let id = req.params.id;

    if (!users[id])
        return res.json({ message: "User not found" });

    res.json(users[id]);

});
