import express from "express";
import authRoutes from "./routes/auth.routes.js";
import bookRoutes from "./routes/book.routes.js";
import errorHandler from "./middlewares/error.middleware.js";

const app = express();

app.use(express.json());

app.use("/api/auth", authRoutes);
app.use("/api/book", bookRoutes);

app.get("/health", (req, res) => {
    res.status(200).json({ message: "Server is healthy" });
});


app.use(errorHandler);

export default app;