const conn = require('../config/db');
const date = require('date-and-time');
var waterfall = require('async-waterfall');
var CryptoJS = require("crypto-js");

module.exports = {

    // addReportLogs: (data, callBack) => {
    //     console.log('data...',  data);
    //     const query = `
    //     INSERT INTO pdf_click_logs 
    //     (title, link, browser_info,counter, ip_address, status)
    //     VALUES (?, ?, ?, ?, ?,?)
    //     `;

    //     const values = [
    //         data.title,
    //         data.link,
    //         data.browser_info,
    //         data.counter,
    //         data.ip_address,
    //         data.status 
    //     ];

    //     conn.query(query, values, (err, results) => {
    //         if (err) {
    //             console.error('Error inserting click log:', err);
    //             return callBack(err);
    //         }
    //         return callBack(null, results);
    //     });
    // },
    addReportLogs: (data, callback) => {
        console.log('data.....',data);
        const { title, link, browser_info, ip_address, status } = data;
        console.log('title.....',title);
        // Check if record exists for same title+link+ip_address
        const selectQuery = `
            SELECT id, counter FROM pdf_click_logs
            WHERE title = ? AND link = ? AND ip_address = ?
        `;
        conn.query(selectQuery, [title, link, ip_address], (err, results) => {
            if (err) return callback(err);

            if (results.length > 0) {
                // Exists: increment counter
                const id = results[0].id;
                console.log('id......',id);
                const newCounter = results[0].counter + 1;

                const updateQuery = `UPDATE pdf_click_logs SET counter = ?, browser_info = ?, status = ?, created_at = NOW()
                WHERE id = ?`;
                console.log('query....', updateQuery);
                conn.query(updateQuery, [newCounter, browser_info, status, id], (err,results) => {
                    if (err) return callback(err);
                    return callback(null, { message: 'Counter incremented', counter: newCounter });
                });
            } else {
                // Insert new record with counter = 1
                const insertQuery = `INSERT INTO pdf_click_logs (title, link, browser_info,counter, ip_address, status)
                VALUES (?, ?, ?, 1, ?, ?)`;

                conn.query(insertQuery, [title, link, browser_info, ip_address, status], (err,results) => {
                    if (err) return callback(err);
                    return callback(null, { message: 'New record inserted', counter: 1 });
                    //res.json({ message: 'New record inserted', counter: 1 });
                });
            }
        });

    },
    reportListing: (data, callBack) => {
        let listquery = 'select * from pdf_click_logs';
        conn.query(listquery, (err, results) => {
            if (err) {
                console.log('e...', err);
                return callBack(err);
            }
            let finalResults = {
                pdfReport: results
            }
            console.log('fresult....', finalResults);
            return callBack(null, finalResults)
        })
    },
}
