const pool = require('../config/db');

// @desc    Search movies by title or genre with sorting and filtering
// @route   GET /api/search
// @access  Public
const searchMovies = async (req, res) => {
  try {
    const { q, genre, sort = 'popularity', limit = 20 } = req.query;

    if (!q) {
      return res.status(400).json({ message: 'Search query is required' });
    }

    const searchQuery = `%${q}%`;
    let sql = 'SELECT * FROM movies WHERE (title LIKE ? OR genre LIKE ?)';
    let params = [searchQuery, searchQuery];

    if (genre && genre !== 'All') {
      sql += ' AND genre = ?';
      params.push(genre);
    }

    if (sort === 'rating') {
      sql += ' ORDER BY rating DESC';
    } else if (sort === 'latest') {
      sql += ' ORDER BY release_year DESC';
    } else {
      sql += ' ORDER BY views DESC';
    }

    sql += ' LIMIT ?';
    params.push(parseInt(limit));

    const [movies] = await pool.query(sql, params);

    res.json(movies);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
};

module.exports = {
  searchMovies,
};
