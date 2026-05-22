// routes/bookRoutes.js — All CRUD routes for the Book resource
const express = require('express');
const mongoose = require('mongoose');
const Book = require('../models/Book');

const router = express.Router();

// ─────────────────────────────────────────────────────────────
// @route   GET /items
// @desc    Fetch all books
// @access  Public
// ─────────────────────────────────────────────────────────────
router.get('/', async (req, res) => {
  try {
    const books = await Book.find();
    res.status(200).json({
      count: books.length,
      data: books
    });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// ─────────────────────────────────────────────────────────────
// @route   GET /items/:id
// @desc    Fetch one book by its ID
// @access  Public
// ─────────────────────────────────────────────────────────────
router.get('/:id', async (req, res) => {
  try {
    // Validate the ID format before querying — avoids unnecessary 500s
    if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
      return res.status(404).json({ message: 'Invalid book ID format' });
    }

    const book = await Book.findById(req.params.id);

    if (!book) {
      return res.status(404).json({ message: 'Book not found' });
    }

    res.status(200).json({ data: book });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// ─────────────────────────────────────────────────────────────
// @route   POST /items
// @desc    Create a new book
// @access  Public
// ─────────────────────────────────────────────────────────────
router.post('/', async (req, res) => {
  try {
    const { title, author, genre, publishedYear, price, inStock } = req.body;

    // Basic required-field check (Mongoose will also enforce this)
    if (!title || !author || price === undefined) {
      return res.status(400).json({
        message: 'Please provide title, author, and price'
      });
    }

    const newBook = await Book.create({
      title,
      author,
      genre,
      publishedYear,
      price,
      inStock
    });

    // 201 Created is the correct status for successful resource creation
    res.status(201).json({
      message: 'Book created successfully',
      data: newBook
    });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// ─────────────────────────────────────────────────────────────
// @route   PUT /items/:id
// @desc    Update an existing book by ID
// @access  Public
// ─────────────────────────────────────────────────────────────
router.put('/:id', async (req, res) => {
  try {
    if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
      return res.status(404).json({ message: 'Invalid book ID format' });
    }

    // { new: true } returns the updated document instead of the old one
    // runValidators ensures schema validation runs on update
    const updatedBook = await Book.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );

    if (!updatedBook) {
      return res.status(404).json({ message: 'Book not found' });
    }

    res.status(200).json({
      message: 'Book updated successfully',
      data: updatedBook
    });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// ─────────────────────────────────────────────────────────────
// @route   DELETE /items/:id
// @desc    Delete a book by ID
// @access  Public
// ─────────────────────────────────────────────────────────────
router.delete('/:id', async (req, res) => {
  try {
    if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
      return res.status(404).json({ message: 'Invalid book ID format' });
    }

    const deletedBook = await Book.findByIdAndDelete(req.params.id);

    if (!deletedBook) {
      return res.status(404).json({ message: 'Book not found' });
    }

    res.status(200).json({
      message: 'Book deleted successfully',
      data: deletedBook
    });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

module.exports = router;
