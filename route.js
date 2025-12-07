const express = require('express');
const router = express.Router();
const { addPolicy, getPolicies } = require('../controllers/policyController');

// Route to add a new policy
router.post('/', addPolicy);

// Route to get all policies
router.get('/', getPolicies);

module.exports = router;
