import { Router } from "express";
import { getDB } from "../mongo";
import { verifyToken } from "../middleware/authMiddleware";
import { ObjectId } from "mongodb";

const router = Router();

/* ===============================
   GET PUBLIC → listar productos
================================= */
router.get("/", async (_req, res) => {
  try {
    const products = await getDB().collection("products").find().toArray();
    res.status(200).json(products);
  } catch (err) {
    res.status(500).json({ message: "Server error", error: err });
  }
});

/* ===============================
   GET POR ID PUBLIC
================================= */
router.get("/:id", async (req, res) => {
  try {
    const id = req.params.id;

    const product = await getDB()
      .collection("products")
      .findOne({ _id: new ObjectId(id) });

    if (!product) {
      return res.status(404).json({ message: "Product not found" });
    }

    res.status(200).json(product);
  } catch (err) {
    res.status(400).json({ message: "Invalid ID", error: err });
  }
});

/* ===============================
   POST (privado → necesita token)
================================= */
router.post("/", verifyToken, async (req, res) => {
  try {
    const { name, description, price, stock } = req.body;

    if (!name || !price || stock === undefined) {
      return res.status(400).json({ message: "Missing fields" });
    }

    if (price <= 0) {
      return res.status(400).json({ message: "Invalid price" });
    }

    if (stock < 0) {
      return res.status(400).json({ message: "Invalid stock" });
    }

    const newProduct = {
      name,
      description: description || "",
      price,
      stock,
      createdAt: new Date(),
    };

    const result = await getDB().collection("products").insertOne(newProduct);

    res.status(201).json(result);
  } catch (err) {
    res.status(500).json({ message: "Server error", error: err });
  }
});

/* ===============================
   PUT (privado)
================================= */
router.put("/:id", verifyToken, async (req, res) => {
  try {
    const id = req.params.id;
    const { name, description, price, stock } = req.body;

    const updateData: any = {};
    if (name) updateData.name = name;
    if (description) updateData.description = description;
    if (price !== undefined) updateData.price = price;
    if (stock !== undefined) updateData.stock = stock;

    const result = await getDB()
      .collection("products")
      .updateOne(
        { _id: new ObjectId(id) },
        { $set: updateData }
      );

    if (result.matchedCount === 0) {
      return res.status(404).json({ message: "Product not found" });
    }

    res.status(200).json({ message: "Product updated" });
  } catch (err) {
    res.status(400).json({ message: "Invalid ID", error: err });
  }
});

/* ===============================
   DELETE (privado)
================================= */
router.delete("/:id", verifyToken, async (req, res) => {
  try {
    const id = req.params.id;

    const result = await getDB()
      .collection("products")
      .deleteOne({ _id: new ObjectId(id) });

    if (result.deletedCount === 0) {
      return res.status(404).json({ message: "Product not found" });
    }

    res.status(200).json({ message: "Product deleted" });
  } catch (err) {
    res.status(400).json({ message: "Invalid ID", error: err });
  }
});

export default router;
