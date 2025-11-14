import express from "express";
import cors from "cors";
import { connectToDB } from "./mongo";
import authRoutes from "./routes/auth";
import productsRoutes from "./routes/products";
import cartRoutes from "./routes/cart";

const app = express();

// Middlewares
app.use(cors());
app.use(express.json());

// Middleware para detectar JSON inválido (requisito de la práctica)
app.use((err: any, _req: any, res: any, next: any) => {
  if (err instanceof SyntaxError && "body" in err) {
    return res.status(400).json({ message: "Invalid JSON body" });
  }
  next(err);
});

// Rutas
app.use("/api/auth", authRoutes);
app.use("/api/products", productsRoutes);
app.use("/api/cart", cartRoutes);

// Ruta de prueba
app.get("/", (_req, res) => {
  res.json({ message: "API funcionando" });
});

// 404
app.use((_req, res) => {
  res.status(404).json({ message: "Not found" });
});

// Error handler global
app.use((err: any, _req: any, res: any, _next: any) => {
  console.error("GLOBAL ERROR:", err);
  res.status(500).json({ message: "Internal server error", error: err });
});

// Arrancar servidor
connectToDB().then(() => {
  console.log("Iniciando Express…");
  app.listen(3000, "0.0.0.0", () => {
    console.log("Servidor escuchando en 0.0.0.0:3000");
  });
});
