const { addReportLogs,reportListing } = require('../models/reportModel');
const { genSaltSync, hashSync, compareSync } = require("bcrypt");
const jwt = require('jsonwebtoken');
const { json } = require('body-parser');
const { check, validationResult } = require('express-validator');
var CryptoJS = require("crypto-js");
module.exports = {
    addReportLogs: (req, res) => {
        
        const reportData = req.body;
        console.log('reportData...', reportData);
        addReportLogs(reportData, (err, result) => {
            if (!reportData ) {
                return res.status(400).json({ message: 'Missing Data' });
            }
            
            res.status(200).json({
                success: true,
                message: 'Report added successfully!',
                data: reportData
            });
        });
    },
    reportListing: (req, res) => {
        const body = req.query;
        reportListing(body, (err, result) => {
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
                    message: 'Pdf Report has been created successfully',
                    data: result.pdfReport
                });

            } else {
                res.render('report/lists', {
                    status: 1,
                    message: 'Pdf Report has been created successfully',
                    data: result.pdfReport
                });
            }
        })
    }
}
