"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const cors_1 = __importDefault(require("cors"));
const dotenv_1 = __importDefault(require("dotenv"));
const cookie_parser_1 = __importDefault(require("cookie-parser"));
const auth_routes_1 = __importDefault(require("./routes/auth.routes"));
const task_routes_1 = __importDefault(require("./routes/task.routes"));
dotenv_1.default.config();
const app = (0, express_1.default)();

/*  Proper CORS Configuration */
app.use((0, cors_1.default)({
    origin: "http://localhost:3000", // frontend URL
    credentials: true, // allow cookies
}));

/*  Middlewares */
app.use(express_1.default.json());
app.use((0, cookie_parser_1.default)());

/*  Routes */
app.use("/api/auth", auth_routes_1.default);
app.use("/api/tasks", task_routes_1.default);

/*  Start server */
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
