const pool = require('../config/db');

// @desc    Get all movies (with pagination & filters)
// @route   GET /api/movies
// @access  Public
const getMovies = async (req, res) => {
  try {
    const { genre, year, rating, limit = 20, offset = 0 } = req.query;
    let query = 'SELECT * FROM movies WHERE 1=1';
    const params = [];

    if (genre) {
      query += ' AND genre = ?';
      params.push(genre);
    }
    if (year) {
      query += ' AND release_year = ?';
      params.push(parseInt(year));
    }
    if (rating) {
      query += ' AND rating >= ?';
      params.push(parseFloat(rating));
    }

    query += ' ORDER BY created_at DESC LIMIT ? OFFSET ?';
    params.push(parseInt(limit), parseInt(offset));

    const [movies] = await pool.query(query, params);
    
    // Get total count for pagination
    const [countResult] = await pool.query('SELECT COUNT(*) as total FROM movies WHERE 1=1');
    
    res.json({
      movies,
      total: countResult[0].total
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
};

// @desc    Get movie by ID
// @route   GET /api/movies/:id
// @access  Public
const getMovieById = async (req, res) => {
  try {
    const [movies] = await pool.query('SELECT * FROM movies WHERE id = ?', [req.params.id]);
    
    if (movies.length === 0) {
      return res.status(404).json({ message: 'Movie not found' });
    }

    // Increment views asynchronously
    pool.query('UPDATE movies SET views = views + 1 WHERE id = ?', [req.params.id]).catch(err => console.error(err));

    res.json(movies[0]);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
};

// @desc    Create a movie
// @route   POST /api/movies
// @access  Private/Admin
const createMovie = async (req, res) => {
  try {
    const { title, description, genre, rating, release_year, thumbnail_url } = req.body;

    const [result] = await pool.query(
      'INSERT INTO movies (title, description, genre, rating, release_year, thumbnail_url) VALUES (?, ?, ?, ?, ?, ?)',
      [title, description, genre, rating, release_year, thumbnail_url]
    );

    res.status(201).json({ message: 'Movie created', id: result.insertId });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
};

// @desc    Update a movie
// @route   PUT /api/movies/:id
// @access  Private/Admin
const updateMovie = async (req, res) => {
  try {
    const { title, description, genre, rating, release_year, thumbnail_url } = req.body;

    const [result] = await pool.query(
      'UPDATE movies SET title=?, description=?, genre=?, rating=?, release_year=?, thumbnail_url=? WHERE id=?',
      [title, description, genre, rating, release_year, thumbnail_url, req.params.id]
    );

    if (result.affectedRows === 0) {
      return res.status(404).json({ message: 'Movie not found' });
    }

    res.json({ message: 'Movie updated' });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
};

// @desc    Delete a movie
// @route   DELETE /api/movies/:id
// @access  Private/Admin
const deleteMovie = async (req, res) => {
  try {
    const [result] = await pool.query('DELETE FROM movies WHERE id=?', [req.params.id]);

    if (result.affectedRows === 0) {
      return res.status(404).json({ message: 'Movie not found' });
    }

    res.json({ message: 'Movie removed' });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
};

module.exports = {
  getMovies,
  getMovieById,
  createMovie,
  updateMovie,
  deleteMovie,
};
