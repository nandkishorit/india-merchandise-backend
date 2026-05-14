const {DashboardDetails} = require('./dashboard.service');
const { check, validationResult } = require('express-validator');
const jwt = require('jsonwebtoken');
const { json } = require('body-parser');
var CryptoJS = require("crypto-js");

module.exports = {
    DashboardDetails:(req,res)=>{
        const getHeader = JSON.stringify(req.headers);
        const headerData = JSON.parse(getHeader);
        const token = headerData.authorization;
        const getToken = token.slice(7);
        const decodeToken = jwt.decode(getToken);
        const decodedID = decodeToken.result[0].id;

        DashboardDetails( decodedID,(err, results) => {
           console.log(results, 'FINAL');
            if (err) {
                return res.status(500).json({
                    success: 0,
                    message: err
                })
            }
            if('status' in results){
                return res.status(200).json({
                    status: 0,
                    message: results.message
                })
            }else{
                if (results) {
                    return res.status(200).json({
                        status: 1,
                        data: results
                    })
                }else{
                    return res.status(200).json({
                        status: 1,
                        data: []
                    })
                }
            }
           
        });
    }
}
