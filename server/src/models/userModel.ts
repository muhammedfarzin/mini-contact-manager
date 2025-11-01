import mongoose, { Document, Schema } from "mongoose";

export interface User {
  name: string;
  email: string;
  passwordHash: string;
}

export type UserDocument = User & Document;

const userSchema: Schema = new Schema<User>(
  {
    name: {
      type: String,
      required: [true, "Please add a name"],
    },
    email: {
      type: String,
      required: [true, "Please add an email"],
      unique: true,
      match: [/.+\@.+\..+/, "Please fill a valid email address"],
    },
    passwordHash: {
      type: String,
      required: [true, "Please add a password"],
    },
  },
  {
    timestamps: true,
  }
);

export default mongoose.model<User>("User", userSchema);
