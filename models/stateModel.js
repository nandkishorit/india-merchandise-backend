const conn = require('../config/db');
const date = require('date-and-time');
var waterfall = require('async-waterfall');
var CryptoJS = require("crypto-js");

module.exports = {
    stateListing:(data,callBack) =>{
        console.log('state_listing');
        // let offset = 0;
        // if (currentPage > 1) {
        //     offset = (currentPage - 1) * [limit];
        // }

        let listquery = 'SELECT ct.id,ct.city,st.name FROM cities ct INNER JOIN states st ON ct.state_id = st.id';
       
        // if(search.search){
        //             listquery += ' AND first_name LIKE "%' + search.search + '%" OR';
        //             listquery += ' last_name LIKE "%' + search.search + '%" OR';
        //             listquery += ' username LIKE "%' + search.search + '%" OR';
        //             listquery += ' email LIKE "%' + search.search + '%"';
        // }
        // listquery += 'ORDER BY id DESC ';
        // listquery += 'LIMIT ? OFFSET ?';
        
        conn.query(listquery,  (err, results) => {
            console.log('res....t',results);
            if (err) {
                console.log('e...', err);
                return callBack(err);
            }
            let finalResults = {
                // totalResults: results.length,
                // currentPage: currentPage,
                // limit: limit,
                states: results
            }
            console.log('fresult....',finalResults);
            return callBack(null, finalResults)
    })
    },
}
