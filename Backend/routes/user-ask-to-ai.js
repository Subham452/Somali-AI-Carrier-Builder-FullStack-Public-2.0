const express = require('express');
const protectRoute = require('../middlwares/protect-route');
const ask = require('../controller/ask');
const buildResume = require('../controller/buildResume');
const interview = require('../controller/interview');

const router = express.Router();

router.get('/test', (req, res)=>{
    res.send("server is running");
})


router.post('/ask' ,ask);
router.post('/build-resume', buildResume);
router.post('/interview', interview);

module.exports = router;
