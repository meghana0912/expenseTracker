// controllers/transactionController.js
const Transaction = require("../models/Transaction");

exports.addTransaction = async (req, res) => {
  const transaction = await Transaction.create({
    ...req.body,
    userId: req.userId
  });
  res.json(transaction);
};

exports.getTransactions = async (req, res) => {
  const { page = 1, limit = 10, search, category } = req.query;

  let query = { userId: req.userId };

  if (search)
    query.title = { $regex: search, $options: "i" };

  if (category)
    query.category = category;

  const transactions = await Transaction.find(query)
    .sort({ date: -1 })
    .skip((page - 1) * limit)
    .limit(Number(limit));

  res.json(transactions);
};

exports.updateTransaction = async (req, res) => {
  const updated = await Transaction.findByIdAndUpdate(
    req.params.id,
    req.body,
    { new: true }
  );
  res.json(updated);
};

exports.deleteTransaction = async (req, res) => {
  await Transaction.findByIdAndDelete(req.params.id);
  res.json({ msg: "Deleted" });
};