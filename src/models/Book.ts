import mongoose, { Document, Schema } from 'mongoose';

export interface IBook extends Document {
  title: string;
  author: {
    name: string;
    country: string;
  };
}

const BookSchema: Schema = new Schema({
  title: { type: String, required: true, unique: true },
  author: {
    name: { type: String, required: true, unique: true },
    country: { type: String, required: true }
  },
});

export default mongoose.model<IBook>('Book', BookSchema);