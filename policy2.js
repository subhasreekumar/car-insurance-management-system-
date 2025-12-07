const Policy = require('../models/Policy');

exports.addPolicy = async (req, res) => {
    try {
        const newPolicy = new Policy(req.body);
        await newPolicy.save();
        res.status(201).json(newPolicy);
    } catch (error) {
        console.error(error);
        res.status(400).json({ message: 'Error saving policy', error });
    }
};

exports.getPolicies = async (req, res) => {
    try {
        const policies = await Policy.find();
        res.status(200).json(policies);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Error retrieving policies', error });
    }
};
