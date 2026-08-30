"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.petRouter = void 0;
const express_1 = require("express");
const pets_controller_1 = require("../controllers/pets.controller");
exports.petRouter = (0, express_1.Router)();
exports.petRouter.get('/', pets_controller_1.getPets);
exports.petRouter.get('/:id', pets_controller_1.getPetById);
