import mongoose from "mongoose";

const bookSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true,
    },

    price: {
      type: Number,
      required: true,
      min: 0,
    },

    category: {
      type: String,
      required: true,
      index: true, 
    },

    rating: {
      type: Number,
      required: true,
      index: true, 
    },
    popularity: {
      type: String,
      required: true,
      index: true, 
    },

    isActive: {
      type: Boolean,
      default: true, // soft delete flag
    },
  },
  { timestamps: true }
);

export default mongoose.model("Book", bookSchema);
