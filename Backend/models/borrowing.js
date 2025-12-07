const mongoose = require("mongoose");
const Student = require("../models/student");
const Book = require("../models/book");
const borrowingSchema = new mongoose.Schema({
  studentId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: Student,
    required: true,
  },
  bookId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: Book,
    required: true,
  },
  BorrowedDate: {
    type: Date,
    required:true
  },
  ReturnedDate: {
    type: Date,
  },
});

module.exports = mongoose.model("Borrowing", borrowingSchema);
