const express = require('express');
const router = express.Router();
const { createSubject,getSubject } = require('../controllers/subjectController');


router.post('/', createSubject);
router.get('/', getSubject); // Get all subjects{


module.exports = router;