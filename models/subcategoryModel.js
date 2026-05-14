const conn = require('../config/db');
const date = require('date-and-time');
var waterfall = require('async-waterfall');
var CryptoJS = require("crypto-js");

module.exports = {
    createSubCategory: (data, callBack) => { 
        console.log('d...',data);
        const now = new Date();
        conn.query(
            `INSERT INTO subcategories(subcategory_name,parent_category_id, status, created_at, updated_at)  values(?,?,?,?,?)`,
            [
                data.subcategory_name,
                data.parent_category_id,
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
    subcategoryListing:(data,callBack) =>{
       
        // let offset = 0;
        // if (currentPage > 1) {
        //     offset = (currentPage - 1) * [limit];
        // }

        let listquery = 'select c.category_name, sc.* from subcategories sc inner join categories c on c.id = sc.parent_category_id';
       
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
            console.log('fresult....',finalResults);
            return callBack(null, finalResults)
    })
    },
}
