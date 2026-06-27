import mongoose, { Schema, Model, HydratedDocument } from "mongoose";
import { IItem } from "@/lib/types";

export type IItemDocument = HydratedDocument<IItem>;

const ItemSchema = new Schema<IItem>(
  {
    title: {
      type: String,
      required: [true, "Title is required"],
      trim: true,
      maxlength: [300, "Title cannot exceed 300 characters"],
    },

    type: {
      type: String,
      enum: ["article", "youtube", "product", "note"],
      required: [true, "Type is required"],
    },

    url: {
      type: String,
      trim: true,
    },

    tags: {
      type: [String],
      default: [],
    },

    status: {
      type: String,
      enum: ["saved", "want_to_buy", "comparing", "purchased"],
      default: "saved",
    },

    note: {
      type: String,
      maxlength: [2000, "Note cannot exceed 2000 characters"],
    },

    collection: {
      type: String,
      default: "All Items",
    },
  },
  {
    timestamps: true,

    toJSON: {
      transform(_doc, ret) {
        ret._id = ret._id.toString();
        return ret;
      },
    },
  }
);

const Item =
  (mongoose.models.Item as Model<IItem>) ||
  mongoose.model<IItem>("Item", ItemSchema);

export default Item;
