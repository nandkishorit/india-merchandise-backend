const { sellerListing
} = require('../models/sellerModel');
const { genSaltSync, hashSync, compareSync } = require("bcrypt");
const jwt = require('jsonwebtoken');
const { json } = require('body-parser');
const { check, validationResult } = require('express-validator');
var CryptoJS = require("crypto-js");
module.exports = {
    
    sellerListing: (req, res) => {
        const body = req.query;
        sellerListing(body, (err, result) => {
            if (err) {
                return res.status(500).json({
                    success: 0,
                    message: "OOP's something went wrong"
                })
            }

            res.render('seller/lists', {
                status: 1,
                data: result.seller
                //data : JSON.stringify(result.users)
            });
            
        })
    },
}
