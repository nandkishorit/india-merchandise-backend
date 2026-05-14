require("dotenv").config();
var createError = require('http-errors');
var express = require('express');
var path = require('path');
var cookieParser = require('cookie-parser');
var logger = require('morgan');
const cors = require('cors');

require('dotenv').config();

var app = express();
app.set('views', path.join(__dirname, 'views/admin'));
app.set('view engine', 'ejs');

app.use(cors());
app.use(logger('dev'));
app.use(express.json());
app.use(express.urlencoded({ extended: false }));
app.use(cookieParser());
app.use(express.static(path.join(__dirname + '/public/admin')));

app.use('/uploads', express.static('uploads'));
app.use('/tinymce', express.static(path.join(__dirname, 'node_modules', 'tinymce')));



const userRoutes = require('./routes/userRoutes.js');
app.use("/admin", userRoutes);

const dashboardRoutes = require('./routes/dashboardRoutes.js');
app.use("/admin/dashboard", dashboardRoutes);

const sellerRoutess = require('./routes/mainRoutes.js');
app.use("/admin/seller", sellerRoutess);

const categoryRoutes = require('./routes/categoryRoutes.js');
app.use("/admin/category", categoryRoutes); 

const subcategoryRoutes = require('./routes/subcategoryRoutes.js');
app.use("/admin/subcategory", subcategoryRoutes);

const blogRoutes = require('./routes/blogRoutes.js');
app.use("/admin/blog", blogRoutes);

const stateRoutes = require('./routes/stateRoutes.js');
app.use("/admin/state", stateRoutes);

const productRoutes = require('./routes/productRoute.js');
app.use("/admin/product", productRoutes);

const companyRoutes = require('./routes/companyRoutes.js');
app.use("/admin/company", companyRoutes);

const reportRoutes = require('./routes/reportRoutes.js');
app.use("/admin/report", reportRoutes);

const logoutRoutes = require('./routes/logoutRoutes');
app.use('/logout', logoutRoutes);

app.use(function(req, res, next) {
  next();
  
});


/************************Auth Routes For Frontend*************/
const authRoutes = require('./routes/authRoutes.js'); 
app.use('/auth',authRoutes);

/*************************Seller Routes for Frontend**********/
const sellerRoutes = require('./routes/seller/sellerRoutes.js'); 
app.use('/seller',sellerRoutes);

/***************************Admin Routes for******************************** */
const adminRoutes = require('./routes/seller/adminRoutes.js'); 
app.use('/admin',adminRoutes);

 /**************************Enquiries Routes from frontend*********************************/
const enquiryRoutes = require('./routes/enquiry/enquiryRoutes.js');
app.use('/api', enquiryRoutes);



app.listen(3005, () => {
  console.log('Server is runing on port ...', 3005);
})
module.exports = app;
