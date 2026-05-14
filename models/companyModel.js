const conn = require('../config/db');
const date = require('date-and-time');
var waterfall = require('async-waterfall');
var CryptoJS = require("crypto-js");


module.exports = {
    companyListing:(data, callBack) => {
        let listQuery = 'select *from company_details where id=1';
        conn.query(listQuery, (err,results) => {
         
            if(err){
                return callBack(err);
            }
            let finalResults  ={
                companyData: results
            }
            return callBack(null,finalResults );
        })
    },

    // updateCompany: (id, data, callBack) =>{
    //     const query = "UPDATE company_details SET location = ? WHERE id = ?";
    //     const values = [data.location, id];
        
    //     conn.query(query, values, (err, results) => {
    //         if (err) {
    //             console.error('Error updating company:', err);
    //             return callBack(err);
    //         }
    //         return callBack(null, results);
    //     });
    // }
    updateCompany: (id, data, callBack) => {
    
        const fields = [];
        const values = [];
        
        for (let key in data) {
            fields.push(`${key} = ?`);
            values.push(data[key]);
        }
        
        if (fields.length === 0) {
            return callBack(new Error("No fields to update"));
        }
        
        // Add id to values array for WHERE clause
        values.push(id);
        
        // Construct query dynamically
        const query = `UPDATE company_details SET ${fields.join(', ')} WHERE id = ?`;
        
        conn.query(query, values, (err, results) => {
            if (err) {
                console.error('Error updating company:', err);
                return callBack(err);
            }
            return callBack(null, results);
        });
}

}