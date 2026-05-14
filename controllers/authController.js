const { getRoleUser } = require('../models/userModel');
const { compareSync } = require('bcrypt');
const jwt = require('jsonwebtoken');

module.exports = {
  login: (req, res) => {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({
        status: 0,
        message: 'Email and password are required'
      });
    }

    getRoleUser(email, (err, results) => {
      if (err) {
        return res.status(500).json({
          status: 0,
          message: "OOP's something went wrong"
        });
      }

      if (!results || results.length === 0) {
        return res.status(401).json({
          status: 0,
          message: 'Invalid email or password'
        });
      }

      const user = results[0];
      const passwordMatches = compareSync(password, user.password);

      if (!passwordMatches) {
        return res.status(401).json({
          status: 0,
          message: 'Invalid email or password'
        });
      }

      user.password = undefined;
      const accessToken = jwt.sign(
        { id: user.id, email: user.email, roles: user.roles }, 
        process.env.KEY,
        { expiresIn: '1h' }
      );

      return res.status(200).json({
        status: 1,
        message: 'Login successful',
        data: {
          id: user.id,
          email: user.email,
          roles: user.roles,
          accessToken
        }
      });
    });
  }
};
