const mongoose = require('mongoose');

const policySchema = new mongoose.Schema({
    customerName: { type: String, required: true },
    policyType: { type: String, required: true },
    coverageAmount: { type: Number, required: true },
    deductible: { type: Number, required: true },
    startDate: { type: Date, required: true },
    endDate: { type: Date, required: true },
    premiumAmount: { type: Number, required: true },
});

module.exports = mongoose.model('Policy', policySchema);
