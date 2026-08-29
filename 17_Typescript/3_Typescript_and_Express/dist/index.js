"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const pets_1 = require("./data/pets");
const PORT = 8000;
const app = (0, express_1.default)();
/*
CHALLENGE: Use the newly imported Request and Response types
           to type the `req` and `res` parameters
*/
app.get('/', (req, res) => {
    res.json(pets_1.pets);
});
app.listen(PORT, () => {
    console.log("Listening on port: ", PORT);
});
