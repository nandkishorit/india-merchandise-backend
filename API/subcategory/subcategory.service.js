const conn = require('../../config/db');
const date = require('date-and-time');
var waterfall = require('async-waterfall');
var CryptoJS = require("crypto-js");

module.exports = {
    // create: (data, callBack) => { 
    //     const now = new Date();
    //     conn.query(
    //         `INSERT INTO mtsl_users(role_id, first_name, last_name, username, email, password, profile_img, last_login, status, created_at, updated_at)  values(?,?,?,?,?,?,?,?,?,?,?)`,
    //         [
    //             data.role_id,
    //             data.first_name,
    //             data.last_name,
    //             data.username,
    //             data.email,
    //             data.password,
    //             data.profile_img,
    //             data.last_login,
    //             data.status,
    //             date.format(now, 'YYYY/MM/DD HH:mm:ss'),
    //             date.format(now, 'YYYY/MM/DD HH:mm:ss')
    //         ],
    //         (error , results, fields) => {
    //             if(error) {
    //                 return callBack(error);
    //             }
    //             return callBack(null, results)
    //         }
    //     );
    // },
    subcategoryListing:(data,callBack) =>{
        console.log('service_user_listing');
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
            //console.log('fresult....',finalResults);
            return callBack(null, finalResults)
    })
    },
}
