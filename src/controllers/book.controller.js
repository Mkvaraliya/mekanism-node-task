import Book from "../models/book.model.js"
import sendResponse from "../utils/apiResponse.js";
import throwError from "../utils/throwError.js";


export const createBook = async (req, res) => {
  const { name, price, category, rating, popularity } = req.body;

  const book = await Book.create({
    name,
    price,
    category,
    rating,
    popularity
  });

  sendResponse(res, 201, "Book created", book);
};

export const getBooks = async (req, res) => {
  const {
    page = 1,
    limit = 10,
    category,
    rating,
    popularity
  } = req.query;

  const query = { isActive: true };

  //category
  if (category) {
    query.category = category;
  }

  //rating
  if (rating) {
    query.rating = rating;
  }

  //popularity
  if (popularity) {
    query.popularity = popularity;
  }

  // pagination logic
  const skip = (page - 1) * limit;

  const books = await Book.find(query)
    .skip(skip)
    .limit(Number(limit));

  const total = await Book.countDocuments(query);

  sendResponse(res, 200, "Books fetched", {
    total,
    page: Number(page),
    limit: Number(limit),
    books,
  });
};


export const updateBook = async (req, res) => {
  const { id } = req.params;

  const book = await Book.findByIdAndUpdate(
    id,
    req.body,
    { new: true }
  );

  if (!book) throwError(404, "Book not found");

  sendResponse(res, 200, "Book updated", book);
};

export const deleteBook = async (req, res) => {
  const { id } = req.params;

  const book = await Book.findByIdAndUpdate(
    id,
    { isActive: false },
    { new: true }
  );

  if (!book) throwError(404, "Book not found");

  sendResponse(res, 200, "Book deleted");
};

