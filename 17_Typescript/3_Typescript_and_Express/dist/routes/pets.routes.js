"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.petRouter = void 0;
const express_1 = require("express");
const pets_controller_1 = require("../controllers/pets.controller");
const pets_middleware_1 = require("../middleware/pets.middleware");
exports.petRouter = (0, express_1.Router)();
exports.petRouter.get('/', pets_middleware_1.pleaseAuth, pets_controller_1.getPets);
exports.petRouter.get('/:id', pets_middleware_1.pleaseAuth, pets_middleware_1.validateNumericId, pets_controller_1.getPetById);
