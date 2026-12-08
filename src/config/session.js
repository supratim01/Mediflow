const session = require("express-session");
const mysqlSessionStore = require("express-mysql-session")(session);
const {env} =  require("node:process");

const store = new mysqlSessionStore({
    host: env.DATABASE_HOST,
    user: env.DATABASE_USER,
    password: env.DATABASE_PASSWORD,
    database: env.DATABASE,
    expiration: 1000 * 60 * 60 * 12,
    disableTouch: true,
    checkExpirationInterval: 1000 * 60 * 30,
    createDatabaseTable: true
});

const sessionCreate = ()=>{
    return session({
        secret: env.SESSION_SECRET_KEY,
        resave: false,
        saveUninitialized: false,
        rolling: false,
        store: store,
        cookie:{
            maxAge: 1000 * 60 * 60 * 12
        }
    });
}

module.exports = sessionCreate;