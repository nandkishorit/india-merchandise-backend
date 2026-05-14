const conn = require('../config/db');
const date = require('date-and-time');
var waterfall = require('async-waterfall');
var CryptoJS = require("crypto-js");

module.exports = {
    createCategory: (data, callBack) => { 
        const now = new Date();
        conn.query(
            `INSERT INTO categories(category_name, status, created_at, updated_at)  values(?,?,?,?)`,
            [
                data.category_name,
                data.status,
                date.format(now, 'YYYY/MM/DD HH:mm:ss'),
                date.format(now, 'YYYY/MM/DD HH:mm:ss')
            ],
            (error , results, fields) => {
                if(error) {
                    return callBack(error);
                }
                return callBack(null, results)
            }
        );
    },
    categoryListing:(data,callBack) =>{
         console.log('category...........');
         let listquery = 'select * from categories';
         conn.query(listquery,  (err, results) => {
            if (err) {
                console.log('e...', err);
                return callBack(err);
            }
            let finalResults = {
              users: results
            }
          
        return callBack(null, finalResults)
    })
    },
}
