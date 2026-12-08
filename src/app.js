const express = require('express');
const morgan = require('morgan');
const path = require('path');

const session = require("./config/session");

const app = express();

app.use(morgan('dev'));

app.set('view engine','ejs');
app.set('views', path.join(__dirname,'views'));

app.use(session());

app.use(express.json());
app.use(express.urlencoded({extended:true}));

app.use(express.static(path.join(__dirname,'pubilc')));


module.exports = app;