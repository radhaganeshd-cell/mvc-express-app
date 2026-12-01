import mongoose from "mongoose";
import Movie from "../models/movieModel.js";

const memoryMovies = [
  {
    _id: new mongoose.Types.ObjectId().toString(),
    title: "Inception",
    director: "Christopher Nolan",
    category: "Sci-Fi",
    year: 2010,
  },
  {
    _id: new mongoose.Types.ObjectId().toString(),
    title: "The Dark Knight",
    director: "Christopher Nolan",
    category: "Action",
    year: 2008,
  },
];

const isDbConnected = () => mongoose.connection.readyState === 1;

//CRUD
//Create
const createMovie = (req, res) => {
  if (isDbConnected()) {
    const newMovie = new Movie(req.body);
    return newMovie
      .save()
      .then((result) => {
        res
          .status(201)
          .json({ message: "Movie created successfully", data: result });
      })
      .catch((err) => {
        res
          .status(500)
          .json({ message: "Problem while creating movie", error: err.message });
      });
  }
  const { title, director, category, year } = req.body;
  if (!title || !category || year === undefined) {
    return res.status(400).json({
      message: "Problem while creating movie",
      error: "title, category, and year are required",
    });
  }
  const created = {
    _id: new mongoose.Types.ObjectId().toString(),
    title,
    director,
    category,
    year: Number(year),
  };
  memoryMovies.push(created);
  res.status(201).json({ message: "Movie created successfully", data: created });
};

const readMovies = (req, res) => {
  const { category } = req.query;
  if (isDbConnected()) {
    const filter = category ? { category } : {};
    return Movie.find(filter)
      .then((result) => {
        res
          .status(200)
          .json({ message: "Movies retrieved successfully", data: result });
      })
      .catch((err) => {
        res.status(500).json({
          message: "Problem while retrieving movies",
          error: err.message,
        });
      });
  }
  const result = category
    ? memoryMovies.filter((m) => m.category === category)
    : memoryMovies;
  res.status(200).json({ message: "Movies retrieved successfully", data: result });
};

const readMovieById = (req, res) => {
  const { id } = req.params;
  if (isDbConnected()) {
    return Movie.findById(id)
      .then((result) => {
        if (!result) {
          const error = new Error("Movie not found");
          error.status = 404;
          throw error;
        }
        res
          .status(200)
          .json({ message: "Movie retrieved successfully", data: result });
      })
      .catch((err) => {
        res.status(err.status || 500).json({
          message: "Problem while retrieving movie",
          error: err.message,
        });
      });
  }
  const result = memoryMovies.find((m) => m._id === id);
  if (!result) {
    return res.status(404).json({ message: "Movie not found" });
  }
  res.status(200).json({ message: "Movie retrieved successfully", data: result });
};

const updateMovieById = (req, res) => {
  const { id } = req.params;
  const updateData = req.body;
  if (isDbConnected()) {
    return Movie.findByIdAndUpdate(id, updateData, { new: true })
      .then((result) => {
        if (!result) {
          const error = new Error("Movie not found");
          error.status = 404;
          throw error;
        }
        res
          .status(200)
          .json({ message: "Movie updated successfully", data: result });
      })
      .catch((err) => {
        res
          .status(err.status || 500)
          .json({ message: "Problem while updating movie", error: err.message });
      });
  }
  const idx = memoryMovies.findIndex((m) => m._id === id);
  if (idx === -1) {
    return res.status(404).json({ message: "Movie not found" });
  }
  memoryMovies[idx] = { ...memoryMovies[idx], ...updateData, _id: id };
  res
    .status(200)
    .json({ message: "Movie updated successfully", data: memoryMovies[idx] });
};

const deleteMovieById = (req, res) => {
  const { id } = req.params;
  if (isDbConnected()) {
    return Movie.findByIdAndDelete(id)
      .then((result) => {
        if (!result) {
          const error = new Error("Movie not found");
          error.status = 404;
          throw error;
        }
        res
          .status(200)
          .json({ message: "Movie deleted successfully", data: result });
      })
      .catch((err) => {
        res
          .status(err.status || 500)
          .json({ message: "Problem while deleting movie", error: err.message });
      });
  }
  const idx = memoryMovies.findIndex((m) => m._id === id);
  if (idx === -1) {
    return res.status(404).json({ message: "Movie not found" });
  }
  const deleted = memoryMovies.splice(idx, 1)[0];
  res
    .status(200)
    .json({ message: "Movie deleted successfully", data: deleted });
};

export {
  createMovie,
  readMovieById,
  readMovies,
  updateMovieById,
  deleteMovieById,
};
