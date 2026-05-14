const { stateListing
} = require('../models/stateModel');
const { genSaltSync, hashSync, compareSync } = require("bcrypt");
const jwt = require('jsonwebtoken');
const { json } = require('body-parser');
const { check, validationResult } = require('express-validator');
var CryptoJS = require("crypto-js");
module.exports = {
    
    stateListing: (req, res) => {
        const body = req.query;
        stateListing(body, (err, result) => {
            console.log('res....',result);
            if (err) {
                return res.status(500).json({
                    success: 0,
                    message: "OOP's something went wrong"
                })
            }

            res.render('state/lists', {
                status: 1,
                message: 'States has been created successfully',
                data: result.states
                //data : JSON.stringify(result.users)
            });
        })
    },
}
