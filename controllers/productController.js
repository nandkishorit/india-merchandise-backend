const { productListing ,productFilter} = require('../models/productModel');
const { genSaltSync, hashSync, compareSync } = require("bcrypt");
const jwt = require('jsonwebtoken');
const { json } = require('body-parser');
const { check, validationResult } = require('express-validator');
var CryptoJS = require("crypto-js");


module.exports = {
   
    productListing:  (req,res) => { 
        const body = req.query;
        productListing(body, (err,result) => {
            if(err){
                return res.status(500).json({
                    success :0,
                    message: "OOP's went wrong !"
                })    
            }
            // const wantsJSON = req.xhr || req.headers.accept.includes('application/json');
            // if(wantsJSON){
                res.json({
                    status: 1,
                    message :'Products has been created successfully',
                    data : result.products
                })
           // } 
            // else{
            //     res.render('product/lists',{
            //         status: 1,
            //         message: 'Category has been created successfully',
            //         data: result.users
            //     })
            // }
        })
    },
    productFilter: (req,res)=>{
        //const body = req.params.name;
        const {category,location} = req.query;
        productFilter(req.query, (err,result)=>{
            if(err){
                return res.status(500).json({
                    success :0,
                    message: "OOP's went wrong !"
                })    
            }
            res.json({
                status: 1,
                message :'Products has been fetched successfully',
                data : result.products
            })
        })
    }
}