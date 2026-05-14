const conn = require('../../Config/db');
const date = require('date-and-time');
const csvtojson = require('csvtojson');
var waterfall = require('async-waterfall');
let csvToJson = require('convert-csv-to-json');
const XLSX = require("xlsx");
const e = require('connect-flash');
const { getRole } = require('../helpers/login.user.role');
module.exports = {
    DashboardDetails: (decodedID,callBack) => {
        //console.log('dd..',decodedID);
        let role = 0;
        getRole(decodedID).then((data) => {
            if(data.status){
                role = data.role;
            }
        });
        new Promise(function(resolve, reject){
                conn.query('SELECT count(*) as totalEvents from mtsl_events',
                (error, results) => {
                    console.log(error, 'err');
                    if(error){
                        return reject(new Error('Opps! Something went wrong.'));
                    }
                    resolve(results[0].totalEvents);
                })
           
           
        }).then(function(result){
            /* if(role == process.env.SUPER_ADMIN){
                let new_result = {
                    "totalEvents" : result,
                }
                return callBack(null, new_result) 
            } */
            return new Promise(function(resolve, reject){
                
                conn.query('select id from mtsl_events where userId=?',[decodedID],(err,q_result) =>{
                    if(err){
                        return reject(new Error('Opps! Something went wrong.'))
                    }
                    let new_result = {};
                    if(q_result.length > 0){
                        new_result = {
                            "totalEvents" : result,
                            "event_id" : q_result[0].id
                        }
                    }else{
                        new_result = {
                            "totalEvents" : result,
                            "event_id" : 0
                        }
                    }
                    
                    resolve(new_result);
                })
            });
        }).then(function(result){
        
            return new Promise(function(resolve, reject){
                let event_id = result.event_id;
                //console.log(event_id, 'E');
                let totalGuests = 0;
                let totalTemplates = 0;
                if(!event_id){
                    let new_result = {
                        "event_id" : result.event_id,
                        "totalEvents" : result.totalEvents,
                        "totalGuests" : 0
                    }
                    resolve(new_result);
                }else{
                    conn.query('SELECT count(*) as totalGuests from mtsl_event_guests where event_id=?',[event_id], (error, guestsData) => {
                        if (error) {
                            return reject(new Error('Opps! Something went wrong.'))
                        }
                        let new_result = {
                            "event_id" : result.event_id,
                            "totalEvents" : result.totalEvents,
                            "totalGuests" : guestsData[0]
                        }
                        resolve(new_result);
                        
                    })
                }
               
               
            });
        }).then(function(result){
           
            return new Promise(function(resolve, reject){
                let event_id = result.event_id;
                if(!event_id){
                    let new_result = {
                        "totalEvents" : result.totalEvents,
                        "totalGuests" : result.totalGuests,
                        "totalTemplates" :  0
                    }
                    resolve(new_result);
                }else{
                    conn.query('select count(*) as totalTemplates from mtsl_events_templates where event_id=?',[event_id],
                    (error, templatesData) => {
                        if (error) {
                            return reject(new Error('Opps! Something went wrong.'))
                        }
                        let new_result = {
                            "totalEvents" : result.totalEvents,
                            "totalGuests" : result.totalGuests,
                            "totalTemplates" :  templatesData[0]
                        }
                        resolve(new_result);
                        
                    })
                }
                
            });
            
            
        }).then(function(result){
            
            let final_result = {};
            if(role == process.env.SUPER_ADMIN){
                console.log(result, 'FINALRESULTA');

                final_result = {
                    "totalEvents" : result.totalEvents,
                }

               // final_result = Object.assign({}, result.totalEvents)
                
            }else{
                console.log(result, 'FINALRESULTSUB');
                final_result = {
                    "totalEvents" : result.totalEvents,
                    "totalGuests" : result.totalGuests.totalGuests,
                    "totalTemplates" :  result.totalTemplates.totalTemplates
                }

                //final_result = Object.assign({}, result.totalGuests, result.totalTemplates)
            }
            console.log(final_result, 'RES');
            return callBack(null, final_result) 
        }).catch((error) => {
            
            let final_result = {
                status : 0,
                message : error.message
            }
            return callBack(null, final_result) 
        });
    },

}

