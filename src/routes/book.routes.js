import express from "express";
import asyncHandler from "../middlewares/asyncHandler.js";
import {
  createBook,
  updateBook,
  deleteBook,
  getBooks,
} from "../controllers/book.controller.js";
import protect from "../middlewares/auth.middleware.js";
import authorize from "../middlewares/role.middleware.js";

const router = express.Router();

//create book - only author can do this
router.post(
  "/", 
  protect, 
  authorize("author"),
  asyncHandler(createBook)
);

//update book - only author can do this
router.put(
  "/:id",
  protect,
  authorize("author"),
  asyncHandler(updateBook)
);

//delete book - only author can do this
router.delete(
  "/:id", 
  protect,
  authorize("author"),
  asyncHandler(deleteBook)
);

//getBooks - anyone can access but need to he loggedIN
router.get(
  "/",
  protect, 
  asyncHandler(getBooks)
);

export default router;
