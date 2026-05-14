const { createSubCategory, subcategoryListing
} = require('../models/subcategoryModel');

const {categoryListing} = require('../models/categoryModel');
const { genSaltSync, hashSync, compareSync } = require("bcrypt");
const jwt = require('jsonwebtoken');
const { json } = require('body-parser');
const { check, validationResult } = require('express-validator');
var CryptoJS = require("crypto-js");

module.exports = {

    createSubCategory: (req, res) => { 
        const body = req.body;
        console.log('bd...',body);
        // const salt = genSaltSync(10);
        // body.password = hashSync(body.password, salt);

        createSubCategory(body, (err, result) =>{
            if(err) {
                return res.status(500).json({
                    success : 0,
                    message : "OOP's something went wrong"
                })
            }
            // return res.status(200).json({
            //     status : 1,
            //     message : 'Subcategory has been created successfully',
            //     data : result
            // })
            res.redirect('/admin/subcategory/listing');
        })
    },
   
    subcategoryListing: (req, res) => {

        const body = req.query;
        //console.log('body...',body);
        // const salt = genSaltSync(10);
        // body.password = hashSync(body.password, salt);

        subcategoryListing(body, (err, result) => {
            // console.log('results',res.json(result.users));
            if (err) {
                return res.status(500).json({
                    success: 0,
                    message: "OOP's something went wrong"
                })
            }
            const wantsJSON = req.xhr || req.headers.accept.includes('application/json');
            if(wantsJSON){
                res.json({
                    status:1,
                    message: 'Sub Category has been created successfully',
                    data: result.users
                })
            } else {
            res.render('subcategory/lists', {
                status: 1,
                message: 'Category has been created successfully',
                data: result.users
            });
            // res.json({
            //     status:1,
            //     message: 'Sub Category has been created successfully',
            //     data: result.users
            // })
            }
        })
    },

    categoryListing: (req, res) => {
        console.log(req,'req................');
        const body = req.query;
        categoryListing(body, (err, result) => {
            if (err) {
                return res.status(500).json({
                    success: 0,
                    message: "OOP's something went wrong"
                })
            }
           
            // return res.json({
            //     status: 1,
            //     data: result.users
            //     //data : JSON.stringify(result.users)
            // });
            
            return {data:result.users}
            //res.redirect('/admin/subcategory/add', {data:result.users});
            //console.log('fdata....',{data:result.users});
        })
    },
}
