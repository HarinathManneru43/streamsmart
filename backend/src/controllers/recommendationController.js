const pool = require('../config/db');

// @desc    Get recommended movies for user
// @route   GET /api/recommendations
// @access  Private
const getRecommendations = async (req, res) => {
  try {
    const userId = req.user.id;

    // 1. Get user's most watched genres
    const [history] = await pool.query(
      `SELECT m.genre, COUNT(*) as count 
       FROM watch_history wh 
       JOIN movies m ON wh.movie_id = m.id 
       WHERE wh.user_id = ? 
       GROUP BY m.genre 
       ORDER BY count DESC 
       LIMIT 3`,
      [userId]
    );

    let recommendedMovies = [];

    if (history.length > 0) {
      // User has history, recommend based on top genres
      const topGenres = history.map(h => h.genre);
      
      const placeholders = topGenres.map(() => '?').join(',');
      const query = `
        SELECT * FROM movies 
        WHERE genre IN (${placeholders}) 
        AND id NOT IN (SELECT movie_id FROM watch_history WHERE user_id = ?)
        ORDER BY rating DESC, views DESC 
        LIMIT 20
      `;
      
      const params = [...topGenres, userId];
      const [movies] = await pool.query(query, params);
      recommendedMovies = movies;
    }

    // 2. If no history or not enough recommendations, pad with trending/popular movies
    if (recommendedMovies.length < 10) {
      const limit = 20 - recommendedMovies.length;
      
      // Exclude already recommended movies and watched movies
      let excludeQuery = 'SELECT movie_id FROM watch_history WHERE user_id = ?';
      const excludeParams = [userId];

      if (recommendedMovies.length > 0) {
        const recommendedIds = recommendedMovies.map(m => m.id);
        const placeholders = recommendedIds.map(() => '?').join(',');
        excludeQuery += ` UNION SELECT id as movie_id FROM movies WHERE id IN (${placeholders})`;
        excludeParams.push(...recommendedIds);
      }

      const [trending] = await pool.query(
        `SELECT * FROM movies 
         WHERE id NOT IN (${excludeQuery}) 
         ORDER BY views DESC, rating DESC 
         LIMIT ?`,
        [...excludeParams, limit]
      );
      
      recommendedMovies = [...recommendedMovies, ...trending];
    }

    res.json(recommendedMovies);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
};

module.exports = {
  getRecommendations,
};
