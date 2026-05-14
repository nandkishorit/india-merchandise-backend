const conn = require('../config/db');
const date = require('date-and-time');
var waterfall = require('async-waterfall');
var CryptoJS = require("crypto-js");

module.exports = {
    createBlog: (data,filePath, callBack) => { 
       
        const now = new Date();
        conn.query(
            `INSERT INTO blogs(title,description,image_path,status, created_at, updated_at)  values(?,?,?,?,?,?)`,
            [
                data.title,
                data.description,
                filePath,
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
    blogListing:(data,callBack) =>{
        console.log('blog_listing');
        // let offset = 0;
        // if (currentPage > 1) {
        //     offset = (currentPage - 1) * [limit];
        // }

        let listquery = 'select * from blogs';
       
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
                blogs: results
            }
            console.log('fresult....',finalResults);
            return callBack(null, finalResults)
    })
    },
}
