import { Schema } from "mongoose";
import { EmailSchema } from "src/app-modules/users/schemas/email.schema/email.schema";

export const StoreSchema = new Schema({
    __v: { type: Number, select: false },

    name: {
        type: String,
        required: [true, 'MISSING_FIELD__name'],
    },

    description: {
        type: String,
    },

    owner: {
        type: String
    },

    // contactEmail: {
    //     type: EmailSchema,
    //     required: [true, 'MISSING_FIELD__email'],
    // },
    address: {

        type: String
    },

    timestamp: {
        createdAt: { type: Number, default: Date.now },
        updatedAt: { type: Number, default: Date.now },
    },
});
