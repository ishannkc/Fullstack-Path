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
CHALLENGE: Type and complete the `/:id` route
    1. Type everything in the `.find()` callback function
    2. Type the `pet` variable (keeping in mind that
       we might not find a pet with that ID)
    3. Handle what happens if we don't find a
       pet with the provided ID
    4. Type the Response generic
*/
app.get('/:id', (req, res) => {
    const { id } = req.params;
    const pet = pets_1.pets.find((pet) => pet.id.toString() === id);
    if (!pet) {
        res.status(404).json({ message: `Pet for ${id} doesn't exist` });
    }
    else {
        res.json(pet);
    }
});
app.use((req, res) => {
    res.status(404).json({ message: "No endpoint found" });
});
app.listen(PORT, () => {
    console.log("Listening on port: ", PORT);
});
