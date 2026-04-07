const express = require('express');
const multer = require('multer');
const path = require('path');
const fs = require('fs');
const Movie = require('../models/movieModel');
const { protect, admin } = require('../middleware/authMiddleware');
const router = express.Router();

const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, 'uploads/');
  },
  filename: (req, file, cb) => {
    cb(null, Date.now() + path.extname(file.originalname));
  },
});

const upload = multer({ storage });

router.post('/', protect, admin, upload.single('image'), async (req, res) => {
  try {
    const { title, description, rating } = req.body;
    const newMovie = new Movie({
      title,
      description,
      rating,
      image: req.file ? req.file.filename : '',
    });
    await newMovie.save();
    res.status(201).json(newMovie);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

router.get('/', async (req, res) => {
  try {
    const movies = await Movie.find().sort({ createdAt: -1 });
    res.json(movies);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

router.put('/:id', protect, admin, upload.single('image'), async (req, res) => {
  try {
    const { title, description, rating } = req.body;
    let updateData = { title, description, rating };
    if (req.file) {
      updateData.image = req.file.filename;
    }
    const updatedMovie = await Movie.findByIdAndUpdate(req.params.id, updateData, { new: true });
    res.json(updatedMovie);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

router.delete('/:id', protect, admin, async (req, res) => {
  try {
    const movie = await Movie.findById(req.params.id);
    if (movie && movie.image) {
      const imagePath = path.join(__dirname, '../uploads/', movie.image);
      if (fs.existsSync(imagePath)) fs.unlinkSync(imagePath);
    }
    await Movie.findByIdAndDelete(req.params.id);
    res.json({ message: 'Movie deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;
