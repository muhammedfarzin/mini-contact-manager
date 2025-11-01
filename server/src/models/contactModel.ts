import mongoose, { Document, Schema } from "mongoose";

export interface Contact {
  user: mongoose.Schema.Types.ObjectId;
  firstName: string;
  lastName?: string;
  email?: string;
  phone?: string;
}

export type ContactDocument = Contact & Document;

const contactSchema: Schema = new Schema<Contact>(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      required: true,
      ref: "User",
    },
    firstName: {
      type: String,
      required: [true, "Please add a first name"],
    },
    lastName: {
      type: String,
    },
    email: {
      type: String,
    },
    phone: {
      type: String,
    },
  },
  {
    timestamps: true,
  }
);

export default mongoose.model<Contact>("Contact", contactSchema);
