const Borrowing = require("../models/borrowing");
const student = require("../models/student");

exports.getBorrowings = async (req, res) => {
  const borrowings = await Borrowing.find()
    .populate("studentId")
    .populate("bookId");
  res.json(borrowings);
};

exports.addBorrowing = async (req, res) => {
  const borrowing = await Borrowing.create(req.body);
  res.json(borrowing);
};

exports.updateBorrowing = async (req, res) => {
  const updated = await Borrowing.findByIdAndUpdate(req.params.id, req.body, {
    new: true,
  });
  res.json(updated);
};

exports.deleteBorrowing = async (req, res) => {
  await Borrowing.findByIdAndDelete(req.params.id);
  res.json({ message: "Deleted" });
};
