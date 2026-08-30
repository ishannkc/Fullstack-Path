"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.validateNumericId = void 0;
const validateNumericId = (req, res, next) => {
    const { id } = req.params;
    if (!/^\d+$/.test(id)) {
        res.status(400).json({ message: "Pet ID must be a number" });
    }
    else {
        next();
    }
};
exports.validateNumericId = validateNumericId;
