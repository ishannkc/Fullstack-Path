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
CHALLENGE: Complete the `/:id` route!
1. Type req, res, and callback's return value
2. Pull the `id` from the path params
3. Find the pet that matches said `id`
4. Send back said pet with `res.json()`
       
Don't worry about non-existent IDs or other TypeScript yet
*/
app.get('/:id', (req, res) => {
    //what now?
    const { id } = req.params;
    const matchingPet = pets_1.pets.find(pet => Number(id) === pet.id);
    res.json(matchingPet);
});
app.use((req, res) => {
    res.status(404).json({ message: "No endpoint found" });
});
app.listen(PORT, () => {
    console.log("Listening on port: ", PORT);
});
