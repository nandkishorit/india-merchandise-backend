const conn = require('../config/db');
const date = require('date-and-time');
var waterfall = require('async-waterfall');
var CryptoJS = require("crypto-js");

module.exports = {
   
    sellerListing:(data,callBack) =>{
        let listquery = 'select facilities from seller_details';
        console.log('lq...',listquery);
        conn.query(listquery,  (err, results) => {
            //console.log('json11.......', JSON.parse(JSON.stringify(results)));
            if (err) {
               return callBack(err);
            }
            let finalResults = JSON.parse(JSON.stringify(results));
            let facilitiesData = finalResults[0]['facilities'];
            // let finalResults = {
            //     seller: JSON.parse(JSON.stringify(results))
            // }

            console.log('fresult....', facilitiesData);
            for (let key in facilitiesData) {
 
                // Console logs all the 
                // values in the objArr Array:
                console.log(facilitiesData);
            }
            //console.log(a);
            //console.log('nA...',nameArray);
            return callBack(null, finalResults);
    })
    },
}
