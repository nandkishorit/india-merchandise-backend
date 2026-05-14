const conn = require('../config/db');
const date = require('date-and-time');
var waterfall = require('async-waterfall');
var CryptoJS = require("crypto-js");

module.exports = {
   
    userListing:(data,callBack) =>{
        console.log('service_user_listing');
        // let offset = 0;
        // if (currentPage > 1) {
        //     offset = (currentPage - 1) * [limit];
        // }

        let listquery = 'select * from admins';
       
        // if(search.search){
        //             listquery += ' AND first_name LIKE "%' + search.search + '%" OR';
        //             listquery += ' last_name LIKE "%' + search.search + '%" OR';
        //             listquery += ' username LIKE "%' + search.search + '%" OR';
        //             listquery += ' email LIKE "%' + search.search + '%"';
        // }
        // listquery += 'ORDER BY id DESC ';
        // listquery += 'LIMIT ? OFFSET ?';
        
        conn.query(listquery,  (err, results) => {
            if (err) {
                console.log('e...', err);
                return callBack(err);
            }
            let finalResults = {
                // totalResults: results.length,
                // currentPage: currentPage,
                // limit: limit,
                users: results
            }
            //console.log('fresult....',finalResults);
            return callBack(null, finalResults)
    })
    },
    
    getSingleUser : (username, callBack) =>{
       
        let listquery = "SELECT * FROM users WHERE username = ?";
        console.log('Executing query:', listquery, [username]);
        conn.query(listquery, [username], (error, results, fields) => {
          
            if (error) {
                return callBack(error)
            }
            return callBack(null, results)
        }
        );
    },
    /****************Get User from frontend**************** */
    getRoleUser: (email, callBack) => {
        let listquery = "SELECT * FROM users WHERE email = ? ";
        console.log('Executing query:', listquery, [email]);
        
        conn.query(listquery, [email], (error, results) => {
        if (error) return callBack(error);
        return callBack(null, results)
    });
}
}
