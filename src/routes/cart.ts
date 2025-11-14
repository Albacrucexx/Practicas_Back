import { Router } from "express";
import { getDB } from "../mongo";
import { verifyToken } from "../middleware/authMiddleware";
import { ObjectId } from "mongodb";

const router = Router();

/* ===============================
   GET /api/cart  (privado)
   Devuelve el carrito del usuario
================================= */
router.get("/", verifyToken, async (req, res) => {
  try {
    const userId = new ObjectId((req as any).user.id);

    const cart = await getDB().collection("carts").findOne({ userId });

    if (!cart) {
      return res.status(200).json({ items: [] });
    }

    res.status(200).json(cart);
  } catch (err) {
    res.status(500).json({ message: "Server error", error: err });
  }
});


/* ===============================
   PUT /api/cart/add  (privado)
   Añade productos al carrito
================================= */
router.put("/add", verifyToken, async (req, res) => {
  try {
    const userId = new ObjectId((req as any).user.id);
    const { productId, quantity } = req.body;

    if (!productId || !quantity) {
      return res.status(400).json({ message: "Missing fields" });
    }

    const product = await getDB()
      .collection("products")
      .findOne({ _id: new ObjectId(productId) });

    if (!product) {
      return res.status(404).json({ message: "Product not found" });
    }

    if (product.stock < quantity) {
      return res.status(400).json({ message: "Insufficient stock" });
    }

    // Buscar carrito existente
    let cart = await getDB().collection("carts").findOne({ userId });

if (!cart) {
  const newCart = {
    userId,
    items: [{ productId: new ObjectId(productId), quantity }]
  };

  const result = await getDB().collection("carts").insertOne(newCart);

  return res.status(200).json({
    _id: result.insertedId,
    ...newCart
  });
}




    // Si ya existe carrito, actualizar
    cart.items = cart.items || []; // asegura que siempre existe

const existingItem = cart.items.find(
  (item: any) => item.productId.toString() === productId
);


if (existingItem) {
  const newQuantity = existingItem.quantity + quantity;

  if (newQuantity > product.stock) {
    return res.status(400).json({ message: "Insufficient stock" });
  }

  existingItem.quantity = newQuantity;
} else {
  if (quantity > product.stock) {
    return res.status(400).json({ message: "Insufficient stock" });
  }

  cart.items.push({
    productId: new ObjectId(productId),
    quantity
  });
}


    await getDB()
      .collection("carts")
      .updateOne({ userId }, { $set: { items: cart.items } });

    res.status(200).json(cart);
  } catch (err) {
  console.error("CART ERROR:", err);
  res.status(500).json({ message: "Server error" });
}

});

export default router;
