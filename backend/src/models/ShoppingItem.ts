import { Schema, model } from "mongoose";

const ShoppingItemSchema = new Schema(
  {
    name: { type: String, required: true },
    bought: { type: Boolean, default: false }
  },
  { timestamps: { createdAt: true } }
);

export const ShoppingItem = model("ShoppingItem", ShoppingItemSchema);
