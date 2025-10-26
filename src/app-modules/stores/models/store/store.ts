import { Document } from "mongoose";
import { Email } from "src/app-modules/users/models/email/email";

export class Store extends Document {
    storeId: string;

    name: string;

    description?: string;

    owner?: string;

    // contactEmail?: Email;

    address?: string;

    timestamp: { createdAt: number; updatedAt: number };
}