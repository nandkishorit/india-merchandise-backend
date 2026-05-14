const mysql = require('mysql');
conn = mysql.createConnection({
    host: 3306,
    user: 'root',
    password:'',
    database:'india_merchandise'
});
conn.connect((err) => {
    if (err) throw err
    console.log('Mysql connected with app');
})
module.exports = conn;