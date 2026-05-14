var express  = require('express');
const { addReportLogs,reportListing } = require('../controllers/reportController');

var router = express.Router();
const app = express();

app.use(express.json());

router.get('/listing',reportListing);
router.post('/add',addReportLogs);
module.exports = router;
