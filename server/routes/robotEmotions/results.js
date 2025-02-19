const express = require('express');
const router = express.Router();
const jwt = require('jsonwebtoken');

// Get membership status for a user in a club
router.put('/robotEmotions/:id', async (req, res) => {
  const { gamer_id } = req.params;
  const { session_id } = req;
  const db = router.locals.db;

  try {
    // Fetch user ID based on session ID
    const user = await db('Users')
      .select('user_id')
      .where({ session_id })
      .first();

    if (!user) {
      return res
        .status(404)
        .json({ success: false, message: 'User not found' });
    }

    const user_results = await db('game_results')
      .insert('results')
      .where({ gamer_id, user_id: user.user_id })
      .first();

    if (!user_results) {
      return res.status(404).json({
        success: false,
        message: 'No user_results found for the specified game and user',
      });
    }

    res.status(200).json({
      success: true,
      data: {
        status: user_results.status,
      },
    });
  } catch (err) {
    console.error('Error fetching user_results status:', err);
    res
      .status(500)
      .json({ success: false, message: 'Error fetching user_results' });
  }
});

module.exports = {
  path: '/user/game/results',
  router,
};
