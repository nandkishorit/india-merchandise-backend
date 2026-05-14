const conn = require('../config/db');
const date = require('date-and-time');
var waterfall = require('async-waterfall');
var CryptoJS = require("crypto-js");

module.exports = {
    productListing:(data, callBack) => {
        console.log('data....',data);
        let listQuery = 'select *from products ';
        conn.query(listQuery, (err,results) => {
            console.log('listQuery.....', results);
            if(err){
                return callBack(err);
            }
            let finalResults  ={
                products: results
            }
            return callBack(null,finalResults );
        })
    },

    productFilter:(data, callBack) => {
        console.log('dt.........',data);
        let listQuery = `select *from products where city="${data.location}" and product_type LIKE "%${data.category}"`;
        conn.query(listQuery, (err,results) => {
            console.log('listQuery.....', results);
            if(err){
                return callBack(err);
            }
            let finalResults  ={
                products: results
            }
            return callBack(null,finalResults );
        })
    }
}