"use strict";
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.postData = exports.getData = void 0;
const db_1 = require("./db");
// Controlador para obtener datos
const getData = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const result = yield db_1.pool.query("SELECT * FROM usuarios");
        res.json(result.rows);
    }
    catch (error) {
        res.status(500).json({ message: "Error obteniendo datos", error });
    }
});
exports.getData = getData;
// Controlador para insertar datos
const postData = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const { nombre, correo } = req.body;
        yield db_1.pool.query("INSERT INTO usuarios (nombre, correo) VALUES ($1, $2)", [nombre, correo]);
        res.json({ message: "Datos insertados correctamente" });
    }
    catch (error) {
        res.status(500).json({ message: "Error insertando datos", error });
    }
});
exports.postData = postData;
//# sourceMappingURL=controllers.js.map