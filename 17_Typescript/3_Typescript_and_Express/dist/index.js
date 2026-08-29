"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const PORT = 8000;
const app = (0, express_1.default)();
const pets = [
    {
        name: 'DOg',
        species: 'Japan',
        adopted: false,
        age: 18
    },
    {
        name: 'Pur',
        species: "Nepal",
        adopted: true,
        age: 8
    }
];
app.get('/', (req, res) => {
    res.json(pets);
});
app.listen(PORT, () => {
    console.log("Listening on port: ", PORT);
});
