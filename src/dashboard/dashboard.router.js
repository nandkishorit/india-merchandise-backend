const router = require("express").Router();
const { checkToken } = require("../../Middleware/checkToken");
const { 
    DashboardDetails
} = require('./dashboard.controller');


router.get('/',checkToken,DashboardDetails);
module.exports = router;