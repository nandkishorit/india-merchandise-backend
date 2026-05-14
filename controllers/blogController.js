const { createBlog, blogListing
} = require('../models/blogModel');
const { genSaltSync, hashSync, compareSync } = require("bcrypt");
const jwt = require('jsonwebtoken');
const { json } = require('body-parser');
const { check, validationResult } = require('express-validator');
var CryptoJS = require("crypto-js");
module.exports = {
    createBlog: async (req, res) => {
        const body = req.body;
        //const filePath = Date.now()+'_'+req.file.originalname;
        const filePath = req.file.originalname;
        // const salt = genSaltSync(10);
        // body.password = hashSync(body.password, salt);
        
        createBlog(body,filePath, (err, result) =>{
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
            res.redirect('/admin/blog/listing');
        })
    },
    blogListing: (req, res) => {
        const body = req.query;
        blogListing(body, (err, result) => {
            if (err) {
                return res.status(500).json({
                    success: 0,
                    message: "OOP's something went wrong"
                })
            }
            const wantsJSON = req.xhr || req.headers.accept.includes('application/json');
           
            if (wantsJSON) {
                res.json({
                    status: 1,
                    message: 'Blogs has been created successfully',
                    data: result.blogs
                  });
                
            } else  {
                res.render('blog/lists', {
                    status: 1,
                    message: 'Blogs has been created successfully',
                    data: result.blogs
                  });
              } 
        })
    },
}
