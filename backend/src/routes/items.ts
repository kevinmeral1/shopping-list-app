import { Router, Request, Response } from "express";
import { ShoppingItem } from "../models/ShoppingItem";

const router = Router();


router.get("/", async (_: Request, res: Response) => {
  const items = await ShoppingItem.find().sort({
    bought: 1,       
    createdAt: -1     
  });

  res.json(items);
});



router.post(
  "/",
  async (
    req: Request<{}, {}, { name?: string }>,
    res: Response
  ) => {
    const { name } = req.body;

    if (!name || name.trim() === "") {
      return res.status(400).json({ error: "Name is required" });
    }

    const item = await ShoppingItem.create({ name: name.trim() });
    res.status(201).json(item);
  }
);


router.put(
  "/:id",
  async (
    req: Request<{ id: string }, {}, { bought?: boolean }>,
    res: Response
  ) => {
    const { id } = req.params;
    const { bought } = req.body;

    if (typeof bought !== "boolean") {
      return res.status(400).json({ error: "Bought must be boolean" });
    }

    const item = await ShoppingItem.findByIdAndUpdate(
      id,
      { bought },
      { new: true }
    );

    if (!item) {
      return res.status(404).json({ error: "Item not found" });
    }

    res.json(item);
  }
);


router.delete(
  "/:id",
  async (req: Request<{ id: string }>, res: Response) => {
    const { id } = req.params;

    const item = await ShoppingItem.findByIdAndDelete(id);

    if (!item) {
      return res.status(404).json({ error: "Item not found" });
    }

    res.sendStatus(204);
  }
);

export default router;
