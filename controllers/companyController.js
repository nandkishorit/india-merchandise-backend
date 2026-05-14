const { companyListing, updateCompany } = require('../models/companyModel');
const { genSaltSync, hashSync, compareSync } = require("bcrypt");
const jwt = require('jsonwebtoken');
const { json } = require('body-parser');
const { check, validationResult } = require('express-validator');
var CryptoJS = require("crypto-js");

module.exports = {
    companyListing: (req, res) => {
        const body = req.query;
        console.log('bdy....', body);
        companyListing(body, (err, result) => {
            console.log('result...', result);
            if (err) {
                return res.status(500).json({
                    success: 0,
                    message: "OOP's went wrong !"
                })
            }
            // const wantsJSON = req.xhr || req.headers.accept.includes('application/json');
            // if(wantsJSON){
            res.json({
                status: 1,
                message: 'Company has been created successfully',
                data: result.companyData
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

    updateCompany: (req, res) => {
        const  id  = req.params.id;
        const companyData = req.body;
        updateCompany(id, companyData, (err, result) => {
            if (!companyData || !companyData.location) {
                return res.status(400).json({ message: 'Missing name or location' });
            }
            
            res.status(200).json({
                success: true,
                message: 'Data updated successfully!',
                data: companyData.location
            });
        });
    }
}