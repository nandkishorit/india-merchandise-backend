const { createCategory, categoryListing
} = require('./category.service');
const { genSaltSync, hashSync, compareSync } = require("bcrypt");
const jwt = require('jsonwebtoken');
const { json } = require('body-parser');
const { check, validationResult } = require('express-validator');
var CryptoJS = require("crypto-js");

module.exports = {
    createCategory: (req, res) => { 
        //console.log('category_add...');
        const body = req.body;
       // console.log('category_add.111..',req.body);
        // const salt = genSaltSync(10);
        // body.password = hashSync(body.password, salt);
        res.render('category/add', {
            status : 1,
            message : 'Category has been created successfully',
            //data : result
        })
        createCategory(body, (err, result) =>{
            console.log('result...', result)
            if(err) {
                return res.status(500).json({
                    success : 0,
                    message : "OOP's something went wrong"
                })
            }
            res.render('category/add', {
                status : 1,
                message : 'Category has been created successfully',
                //data : result
            })
        })
    },
    // login :  (req, res) => {
    //     const body = req.body; 
    //     const errors = validationResult(req);
    //     if (!errors.isEmpty()) {

    //     return res.status(200).json(
    //         { 
    //             status: 0, 
    //             message: null, 
    //             errors: errors.array() 
    //         });
    //     }
    //     getSingleUser(body.username, (err, results) => {
    //         if(err) {
    //             return res.json({
    //                 status : 0,
    //                 data : "OOP's something went wrong"
    //             })
    //         }
    //         if(results.length == 0) {
    //             return res.json({
    //                 status : 0,
    //                 message : 'Credentials not valid'
    //             })
    //         } else {
    //             const result = compareSync(body.password, results[0].password);
    //             console.log('com...',result);
    //             if(result) {
    //                 results[0].password = undefined;
    //                 const jsonwebtoken = jwt.sign({result : [{'id' : results[0].id, 'username' :results[0].username }]}, process.env.KEY, /* {
    //                     expiresIn :""
    //                 } */)
    //                 console.log('webtoken...',jsonwebtoken);
    //                 return res.json({
    //                     status : 1,
    //                     message : "Login successfully",
    //                     token : jsonwebtoken
    //                 })
    //             }
    //             else {
    //                 return res.json({
    //                     status : 0,
    //                     message : "Invalid username or password"
    //                 })
    //             }
    //         }
    //     });
    // },

    categoryListing: (req, res) => {

        const body = req.query;
        //console.log('body...',body);
        // const salt = genSaltSync(10);
        // body.password = hashSync(body.password, salt);

        categoryListing(body, (err, result) => {
            // console.log('results',res.json(result.users));
            if (err) {
                return res.status(500).json({
                    success: 0,
                    message: "OOP's something went wrong"
                })
            }

            res.render('category/lists', {
                status: 1,
                message: 'Category has been created successfully',
                data: result.users
                //data : JSON.stringify(result.users)
            });

        })
    },
}
