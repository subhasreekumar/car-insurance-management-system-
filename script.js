document.getElementById('policyForm').addEventListener('submit', async function (event) {
    event.preventDefault();

    const policyData = {
        customerName: document.getElementById('customerName').value,
        policyType: document.getElementById('policyType').value,
        coverageAmount: Number(document.getElementById('coverageAmount').value),
        deductible: Number(document.getElementById('deductible').value),
        startDate: document.getElementById('startDate').value,
        endDate: document.getElementById('endDate').value,
        premiumAmount: Number(document.getElementById('premiumAmount').value),
    };

    const response = await fetch('http://localhost:5000/api/policies', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify(policyData),
    });

    if (response.ok) {
        alert('Policy added successfully!');
        loadPolicies(); // Reload policies after successful submission
    } else {
        const errorResponse = await response.json();
        alert(`Failed to add policy: ${errorResponse.message}`);
    }
});

// Load policies and display them
async function loadPolicies() {
    const response = await fetch('http://localhost:5000/api/policies');
    const policies = await response.json();

    const policyList = document.getElementById('policyList');
    policyList.innerHTML = ''; // Clear existing policies

    if (policies.length === 0) {
        policyList.innerHTML = '<li>No policies available.</li>';
    } else {
        policies.forEach(policy => {
            const li = document.createElement('li');
            li.textContent = `${policy.customerName} - ${policy.policyType} - Coverage: $${policy.coverageAmount}`;
            policyList.appendChild(li);
        });
    }
}

// Load policies on page load
loadPolicies();
