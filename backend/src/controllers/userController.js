const pool = require('../config/db');

// @desc    Get user's watch history
// @route   GET /api/user/history
// @access  Private
const getWatchHistory = async (req, res) => {
  try {
    const userId = req.user.id;

    const [history] = await pool.query(
      `SELECT m.*, wh.watched_at 
       FROM watch_history wh 
       JOIN movies m ON wh.movie_id = m.id 
       WHERE wh.user_id = ? 
       ORDER BY wh.watched_at DESC`,
      [userId]
    );

    res.json(history);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
};

// @desc    Add movie to watch history
// @route   POST /api/user/history
// @access  Private
const addToWatchHistory = async (req, res) => {
  try {
    const userId = req.user.id;
    const { movieId } = req.body;

    if (!movieId) {
      return res.status(400).json({ message: 'Movie ID is required' });
    }

    // Check if already in history recently (e.g. update watched_at instead of duplicating if we wanted, but let's just insert or update)
    // To keep it simple, we'll insert a new record or update the timestamp if it exists. Let's just insert for now as a log.
    // Actually, updating the timestamp if it exists is cleaner for a "Recently Watched" list.
    const [existing] = await pool.query(
      'SELECT id FROM watch_history WHERE user_id = ? AND movie_id = ?',
      [userId, movieId]
    );

    if (existing.length > 0) {
      // Update watched_at
      await pool.query(
        'UPDATE watch_history SET watched_at = CURRENT_TIMESTAMP WHERE id = ?',
        [existing[0].id]
      );
    } else {
      // Insert new
      await pool.query(
        'INSERT INTO watch_history (user_id, movie_id) VALUES (?, ?)',
        [userId, movieId]
      );
    }

    res.status(200).json({ message: 'Added to watch history' });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
};

// @desc    Get user's favorite movies
// @route   GET /api/user/favorites
// @access  Private
const getFavorites = async (req, res) => {
  try {
    const userId = req.user.id;

    const [favorites] = await pool.query(
      `SELECT m.* 
       FROM favorites f 
       JOIN movies m ON f.movie_id = m.id 
       WHERE f.user_id = ? 
       ORDER BY f.created_at DESC`,
      [userId]
    );

    res.json(favorites);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
};

// @desc    Toggle movie in favorites
// @route   POST /api/user/favorites
// @access  Private
const toggleFavorite = async (req, res) => {
  try {
    const userId = req.user.id;
    const { movieId } = req.body;

    if (!movieId) {
      return res.status(400).json({ message: 'Movie ID is required' });
    }

    const [existing] = await pool.query(
      'SELECT id FROM favorites WHERE user_id = ? AND movie_id = ?',
      [userId, movieId]
    );

    if (existing.length > 0) {
      // Remove from favorites
      await pool.query('DELETE FROM favorites WHERE id = ?', [existing[0].id]);
      res.status(200).json({ message: 'Removed from favorites', isFavorite: false });
    } else {
      // Add to favorites
      await pool.query(
        'INSERT INTO favorites (user_id, movie_id) VALUES (?, ?)',
        [userId, movieId]
      );
      res.status(200).json({ message: 'Added to favorites', isFavorite: true });
    }
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
};

module.exports = {
  getWatchHistory,
  addToWatchHistory,
  getFavorites,
  toggleFavorite,
};
