"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const cors_1 = __importDefault(require("cors"));
const pets_1 = require("./data/pets");
const PORT = 8000;
const app = (0, express_1.default)();
app.use((0, cors_1.default)());
app.get('/', (req, res) => {
    res.json(pets_1.pets);
});
/*
CHALLENGE: Make the Response type more specific
           for this `/` route!
TIP: You may need to export and import a custom type
*/
app.use((req, res) => {
    res.status(404).json({ message: 'End point not found. different ' });
});
app.listen(PORT, () => {
    console.log("Listening on port: ", PORT);
});
