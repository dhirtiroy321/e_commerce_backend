import { Document } from "mongoose";

export class Product extends Document {
  productId: string;

  name: string;

  description?: string;

  price: number;

  storeId: string;

  timestamp: { createdAt: number; updatedAt: number };
}
