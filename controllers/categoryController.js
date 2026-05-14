const { createCategory, categoryListing
} = require('../models/categoryModel');
const { genSaltSync, hashSync, compareSync } = require("bcrypt");
const jwt = require('jsonwebtoken');
const { json } = require('body-parser');
const { check, validationResult } = require('express-validator');
var CryptoJS = require("crypto-js");

module.exports = {
    createCategory: async (req, res) => {
        console.log('req...',req.body.category_name);
        const body = req.body;
        // const salt = genSaltSync(10);
        // body.password = hashSync(body.password, salt);
        
        createCategory(body, (err, result) =>{
            if(err) {
                return res.status(500).json({
                    success : 0,
                    message : "OOP's something went wrong"
                })
            }
            
            // return res.status(200).json({
            //     status : 1,
            //     message : 'Category has been created successfully',
            //     data : result
            // })
            res.redirect('/admin/category/listing');
        })
    },
    
    categoryListing: (req, res) => {
        const body = req.query;
        categoryListing(body, (err, result) => {
            if (err) {
                return res.status(500).json({
                    success: 0,
                    message: "OOP's something went wrong"
                })
            }
            const wantsJSON = req.xhr || req.headers.accept.includes('application/json');
            
            if(wantsJSON){
                res.json({
                    status: 1,
                    message: 'Category has been created successfully',
                    data: result.users
                });
            } else{
                res.render('category/lists', {
                    status: 1,
                    message: 'Category has been created successfully',
                    data: result.users
                   
                });
            }

        })
    },
}
