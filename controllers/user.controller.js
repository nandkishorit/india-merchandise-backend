const { create, getUsersById, getSingleUser, getOldPassword, changePassword, 
    updateProfile, testUpload,eventManagerList,userDetailById,eventAdminAdd,
    eventAdminEdit
} = require('./user.service');
const { genSaltSync, hashSync, compareSync} = require("bcrypt");
const jwt = require('jsonwebtoken');
const { json } = require('body-parser');
const { check, validationResult } = require('express-validator');
var CryptoJS = require("crypto-js");

module.exports = {
    createUser: (req, res) => { 
        const body = req.body;
        const salt = genSaltSync(10);
        body.password = hashSync(body.password, salt);
        
        create(body, (err, result) =>{
            if(err) {
                return res.status(500).json({
                    success : 0,
                    message : "OOP's something went wrong"
                })
            }
            return res.status(200).json({
                status : 1,
                message : 'User has been created successfully',
                data : result
            })
        })
    },
    login :  (req, res) => {
        const body = req.body; 
        const errors = validationResult(req);
        if (!errors.isEmpty()) {
           
        return res.status(200).json(
            { 
                status: 0, 
                message: null, 
                errors: errors.array() 
            });
        }
        getSingleUser(body.username, (err, results) => {
            if(err) {
                return res.json({
                    status : 0,
                    data : "OOP's something went wrong"
                })
            }
            if(results.length == 0) {
                return res.json({
                    status : 0,
                    message : 'Credentials not valid'
                })
            } else {
                const result = compareSync(body.password, results[0].password);
                console.log('com...',result);
                if(result) {
                    results[0].password = undefined;
                    const jsonwebtoken = jwt.sign({result : [{'id' : results[0].id, 'username' :results[0].username }]}, process.env.KEY, /* {
                        expiresIn :""
                    } */)
                    console.log('webtoken...',jsonwebtoken);
                    return res.json({
                        status : 1,
                        message : "Login successfully",
                        token : jsonwebtoken
                    })
                }
                else {
                    return res.json({
                        status : 0,
                        message : "Invalid username or password"
                    })
                }
            }
        });
    },
    getProfile : (req, res) => {
        const getHeader = JSON.stringify(req.headers);
        const headerData = JSON.parse(getHeader);
        const token = headerData.authorization;
        const getToken = token.slice(7);
        const decodeToken = jwt.decode(getToken)
        // const tokenData = JSON.stringify(decodeToken);
        const decodedData = decodeToken.result[0].id;

        getUsersById(decodedData, (err, results) => {
            // console.log(results.length);
            if(err) {
                return res.json({
                    status : 0,
                    data : "OOP's something went wrong"
                })
            } else {
                return res.json({
                    status : 1,
                    data : results[0],
                })
            }
        });
    },
    changePass : (req, res) => {
        const error = validationResult(req);
        if(!error.isEmpty()){
            return res.status(200).json({
                status : 0,
                message : null,
                errors : error.array()
            });
        }
        const getHeader = JSON.stringify(req.headers);
        const headerData = JSON.parse(getHeader);
        const token = headerData.authorization;
        const getToken = token.slice(7);
        const decodeToken = jwt.decode(getToken)
        // const tokenData = JSON.stringify(decodeToken);
        const decodedID = decodeToken.result[0].id;
        
        
        // conn.query
        getOldPassword(decodedID, (err, results) => {
            // console.log(results.length);
            if(err) {
                return res.json({
                    status : 0,
                    message : "OOP's something went wrong"
                })
            } else {
                const old_pass = req.body.old_password;
                
                const oldPassCompare = compareSync(old_pass, results[0].password);
                if(oldPassCompare){
                    // const salt = genSaltSync(10);
                    const newPass = req.body.new_password;
                    // console.log(newPass)
                    const confirmPass = req.body.confirm_new_password;
                    // console.log(confirmPass)
                    // const newPassCompare = compareSync(req.body.new_password, req.body.confirm_new_password);
                    // console.log(newPassCompare)
                    if(newPass === confirmPass) {
                        const salt = genSaltSync(10);
                        const hashNewPass = hashSync(newPass, salt);
                        console.log(hashNewPass)
                        changePassword(hashNewPass, decodedID, (err, resutls) => {
                            if (err) {
                                return res.json({
                                    status : 0,
                                    message : "OOP's something went wrong"
                                })
                            }
                            return res.json({
                                status : 1,
                                message : "Password has been updated successfully."
                            })
                        })
                        
                    } else {
                        return res.json({
                            status : 0,
                            message : "New password not matched with confirm password."
                        })
                    }
                    
                }else {
                    return res.json({
                        status : 0,
                        message : "Old password not matched."
                    })
                }
            }
            
        });


    },
    updateProfile : (req, res) => {
        const error = validationResult(req);
        if(!error.isEmpty()){
            return res.status(200).json({
                status : 0,
                message : null,
                errors : error.array()
            });
        }
        const getHeader = JSON.stringify(req.headers);
        const headerData = JSON.parse(getHeader);
        const token = headerData.authorization;
        const getToken = token.slice(7);
        const decodeToken = jwt.decode(getToken)
        // const tokenData = JSON.stringify(decodeToken);
        const decodedID = decodeToken.result[0].id;

        const body = req.body;
        try{
            updateProfile(body, decodedID, (err, results) => {
                if (err) {
                    return res.json({
                        status : 0,
                        message : "OOP's something went wrong"
                    })
                }
                return res.json({
                    status : 1,
                    message : 'Profile has been updated successfully.',
                    data : results
                })
            })
        }catch(e){
            console.log(e.message);
            return res.json({
                status : 0,
                message : e.message
            })
            
        }
    },
    testUpload : (req, res) => {
        console.log(req.body);
        const error = validationResult(req);
        if(!error.isEmpty()){
            return res.status(200).json({
                status : 0,
                message : null,
                errors : error.array()
            });
        }
        
        return res.json({
            status : 1,
            data : req.body,
            file : req.files
        })
    },
    eventManagerList:(req, res) =>{
        const getHeader = JSON.stringify(req.headers);
        const headerData = JSON.parse(getHeader);
        const token = headerData.authorization;
        const getToken = token.slice(7);
        const decodeToken = jwt.decode(getToken)
        const decodedID = decodeToken.result[0].id;
        console.log('de...',decodedID);
        const body = req.query;
        console.log('bd...',body);
        const currentPage = parseInt(body.currentPage);
        const limit = parseInt(body.limit);
        if (!currentPage) {
            return res.json({
                status: 0,
                message: "Page number is missing."
            })
        }
        if (!limit) {
            return res.json({
                status: 0,
                message: "limit is missing."
            })
        }
        
        console.log('s...',body);
        eventManagerList(currentPage, limit,body,(err, results) => {
            console.log('cp',currentPage);
            console.log('lt',limit);
            if (err) {
                return res.json({
                    status: 0,
                    message: err
                })
            }
            if (results) {
                return res.json({
                    status: 1,
                    data: results
                })
            }
        })
    },
    userDetailById:(req, res) =>{
        const getHeader = JSON.stringify(req.headers);
        const headerData = JSON.parse(getHeader);
        const token = headerData.authorization;
        const getToken = token.slice(7);
        const decodeToken = jwt.decode(getToken)
        const decodedData = decodeToken.result[0].id;

        const { id } = req.body;
        if (!id) {
            return res.json({
                status: 0,
                message: "Id not found."
            })
        }
        const error = validationResult(req);
        if (!error.isEmpty()) {
            return res.status(200).json({
                status: 0,
                message: null,
                errors: error.array()
            });
        }

        var bytes = CryptoJS.AES.decrypt(id, process.env.CRYPTO_JS_SECRET_KEY);
        console.log("bytes", bytes);
        var decryptedId = JSON.parse(bytes.toString(CryptoJS.enc.Utf8));
        console.log(decryptedId)

        userDetailById(decryptedId, (err, results) => {
          
            if(err) {
                return res.json({
                    status : 0,
                    data : "OOP's something went wrong"
                })
            } else {
                return res.json({
                    status : 1,
                    data : results[0],
                })
            }
            
        });


    },
    eventAdminAdd:(req, res) =>{
        const body = req.body;
        const salt = genSaltSync(10);
        body.password = hashSync(body.password, salt);
        console.log('b...',body);
        const error = validationResult(req);
        if (!error.isEmpty()) {
            return res.status(200).json({
                status: 0,
                message: null,
                errors: error.array()
            });
        }

        eventAdminAdd(body, (err, results) => {
          
            if(err) {
                return res.json({
                    status : 0,
                    data : "OOP's something went wrong"
                })
            } else {
                return res.json({
                    status : 1,
                    message: "Admin has been created successfully",
                    data : results,
                })
            }
            
        });
    },
    eventAdminEdit:(req, res) =>{
        const body = req.body;
        const salt = genSaltSync(10);
        body.password = hashSync(body.password, salt);
        console.log('b...',body);
        const error = validationResult(req);
        if (!error.isEmpty()) {
            return res.status(200).json({
                status: 0,
                message: null,
                errors: error.array()
            });
        }
        
        eventAdminEdit(body, (err, results) => {
            if(err) {
                return res.json({
                    status : 0,
                    data : "OOP's something went wrong"
                })
            } else {
                return res.json({
                    status : 1,
                    message: "Admin has been updated successfully",
                    data : results,
                })
            }
            
        });
    },
}