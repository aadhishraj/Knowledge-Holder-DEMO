import mongoose, { Schema, Document, Model } from 'mongoose'
import { IItem } from '@/lib/types'

export interface IItemDocument extends Omit<IItem, '_id'>, Document {}

const ItemSchema = new Schema<IItemDocument>(
  {
    title: {
      type: String,
      required: [true, 'Title is required'],
      trim: true,
      maxlength: [300, 'Title cannot exceed 300 characters'],
    },
    type: {
      type: String,
      enum: ['article', 'youtube', 'product', 'note'],
      required: [true, 'Type is required'],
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
      enum: ['saved', 'want_to_buy', 'comparing', 'purchased'],
      default: 'saved',
    },
    note: {
      type: String,
      maxlength: [2000, 'Note cannot exceed 2000 characters'],
    },
    collection: {
      type: String,
      default: 'All Items',
    },
  },
  {
    timestamps: true,
    toJSON: {
      transform(_doc, ret) {
        ret._id = ret._id.toString()
        return ret
      },
    },
  }
)

// Prevent model recompilation in dev hot-reloads
const Item: Model<IItemDocument> =
  mongoose.models.Item ?? mongoose.model<IItemDocument>('Item', ItemSchema)

export default Item
