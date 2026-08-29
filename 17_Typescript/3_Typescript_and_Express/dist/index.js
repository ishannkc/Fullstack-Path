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
/*
CHALLENGE: Filter the pets by incoming species query and respond with the filtered list
1. Grab the `species` query parameter
2. Create a variable (and type it) to house filtered pets
3. Filter the pets by said parameter (and type the callback)
   (Make sure the strings you're comparing are lowercase!)
4. Send filtered data back via `res.json()`

Example API call: http://localhost:8000/&species=cat

Don't worry about any additional TypeScript yet.
You'll get an error if you try to run this. Don't worry, we'll handle it soon!
*/
app.get('/', (req, res) => {
    const { species } = req.query;
    if (!species) {
        return res.json(pets_1.pets);
    }
    const filteredSpecies = pets_1.pets.filter((pet) => (pet.species.toLowerCase() === species.toLowerCase()));
    res.json(filteredSpecies);
});
app.get('/:id', (req, res) => {
    const { id } = req.params;
    const pet = pets_1.pets.find((pet) => pet.id.toString() === id);
    if (pet) {
        res.json(pet);
    }
    else {
        res.status(404).json({ message: "No pet with that ID" });
    }
});
app.use((req, res) => {
    res.status(404).json({ message: "No endpoint found" });
});
app.listen(PORT, () => {
    console.log("Listening on port: ", PORT);
});
