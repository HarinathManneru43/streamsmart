const express = require('express');
const { getWatchHistory, addToWatchHistory, getFavorites, toggleFavorite } = require('../controllers/userController');
const { protect } = require('../middleware/authMiddleware');

const router = express.Router();

router.route('/history')
  .get(protect, getWatchHistory)
  .post(protect, addToWatchHistory);

router.route('/favorites')
  .get(protect, getFavorites)
  .post(protect, toggleFavorite);

module.exports = router;
