import mongoose, { Schema, Document, Model } from 'mongoose'

interface IWaitlistDocument extends Document {
  email: string
  source: string
  createdAt: Date
}

const WaitlistSchema = new Schema<IWaitlistDocument>(
  {
    email: {
      type: String,
      required: [true, 'Email is required'],
      unique: true,
      lowercase: true,
      trim: true,
      match: [/^\S+@\S+\.\S+$/, 'Please enter a valid email'],
    },
    source: { type: String, default: 'landing-page' },
  },
  { timestamps: true }
)

const Waitlist: Model<IWaitlistDocument> =
  mongoose.models.Waitlist ?? mongoose.model<IWaitlistDocument>('Waitlist', WaitlistSchema)

export default Waitlist
