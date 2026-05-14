// routes/logoutRoutes.js
const express = require('express');
const router = express.Router();

router.get('/', (req, res) => {
    // Perform logout logic here (e.g., destroy session)
    // Redirect to the logout page
    res.render('login');
});

module.exports = router;