const mysql = require('mysql2');


const connection_pool = mysql.createPool({
    host: process.env.DATABASE_HOST,
    user: process.env.DATABASE_USER,
    password: process.env.DATABASE_PASSWORD,
    database: process.env.DATABASE,
    dateStrings: true,
    waitForConnections: true
});


module.exports = connection_pool.promise();
