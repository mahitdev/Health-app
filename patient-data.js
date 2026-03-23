// This function converts a file to a Base64 string
function fileToBase64(file) {
    return new Promise((resolve, reject) => {
        const reader = new FileReader();
        reader.readAsDataURL(file);
        reader.onload = () => resolve(reader.result);
        reader.onerror = error => reject(error);
    });
}

// This function runs when the patient intake form is submitted
function handleIntakeForm() {
    const form = document.getElementById('patient-intake-form');
    if (!form) return;

    form.addEventListener('submit', async function(event) {
        event.preventDefault();

        if (!form.checkValidity()) {
            form.reportValidity();
            return;
        }

        const reportInput = document.getElementById('healthReport');
        const reportFile = reportInput.files[0];
        let reportData = null;

        if (reportFile) {
            try {
                reportData = await fileToBase64(reportFile);
            } catch (error) {
                console.error("Error reading file:", error);
                alert("Sorry, there was an error uploading your report.");
                return;
            }
        }

        const patientData = {
            fullName: document.getElementById('fullName').value,
            dob: document.getElementById('dob').value,
            gender: document.getElementById('gender').value,
            phone: document.getElementById('phone').value,
            address: document.getElementById('address').value,
            primaryCondition: document.getElementById('primaryCondition').value,
            primaryDiagnosisDate: document.getElementById('primaryDiagnosisDate').value,
            secondaryCondition: document.getElementById('secondaryCondition').value,
            secondaryDiagnosisDate: document.getElementById('secondaryDiagnosisDate').value,
            allergies: document.getElementById('allergies').value,
            emergencyName: document.getElementById('emergencyName').value,
            emergencyPhone: document.getElementById('emergencyPhone').value,
            healthReport: reportData,
            reportFileName: reportFile ? reportFile.name : null
        };

        localStorage.setItem('patientData', JSON.stringify(patientData));
        window.location.href = 'dashboard.html';
    });
}

// This function loads the patient data from local storage and populates the page
function loadPatientData() {
    const patientDataString = localStorage.getItem('patientData');
    if (!patientDataString) return;

    const patientData = JSON.parse(patientDataString);

    const getAge = (dateString) => {
        const today = new Date();
        const birthDate = new Date(dateString);
        let age = today.getFullYear() - birthDate.getFullYear();
        const m = today.getMonth() - birthDate.getMonth();
        if (m < 0 || (m === 0 && today.getDate() < birthDate.getDate())) {
            age--;
        }
        if (age < 0) age = 0;
        return age;
    };
    
    // Helper function to format dates
    const formatDate = (dateString) => {
        if (!dateString) return 'N/A';
        // IMPROVEMENT: Added a try-catch block to prevent crashing on invalid dates
        try {
            const options = { day: 'numeric', month: 'short', year: 'numeric' };
            return new Date(dateString).toLocaleDateString('en-GB', options).replace(/ /g, ' ');
        } catch (error) {
            console.error("Could not format date:", dateString, error);
            return 'Invalid Date'; // Return a safe value instead of crashing
        }
    };

    const age = getAge(patientData.dob);
    const patientMeta = `${patientData.gender} - ${age} Years`;

    document.querySelectorAll('.patient-name').forEach(el => el.textContent = patientData.fullName);
    document.querySelectorAll('.patient-meta').forEach(el => el.textContent = patientMeta);
    
    document.querySelectorAll('.patient-name-select').forEach(select => {
        select.innerHTML = `<option>${patientData.fullName}</option>`;
    });

    if (document.getElementById('primary-condition')) {
        document.getElementById('primary-condition').textContent = patientData.primaryCondition || 'N/A';
        document.getElementById('primary-diag-date').textContent = formatDate(patientData.primaryDiagnosisDate);
        document.getElementById('secondary-condition').textContent = patientData.secondaryCondition || 'N/A';
        document.getElementById('secondary-diag-date').textContent = formatDate(patientData.secondaryDiagnosisDate);
        document.getElementById('allergies-info').textContent = patientData.allergies || 'None';
    }

    if (document.getElementById('detail-dob')) {
        document.getElementById('detail-dob').textContent = formatDate(patientData.dob);
        document.getElementById('detail-gender').textContent = patientData.gender;
        document.getElementById('detail-phone').textContent = patientData.phone;
        document.getElementById('detail-address').textContent = patientData.address;
        document.getElementById('detail-emergency-name').textContent = patientData.emergencyName;
        document.getElementById('detail-emergency-phone').textContent = patientData.emergencyPhone;
    }

    const reportContainer = document.getElementById('health-report-container');
    if (reportContainer && patientData.healthReport) {
        const link = document.createElement('a');
        link.href = patientData.healthReport;
        link.textContent = 'View / Download Report';
        link.download = patientData.reportFileName || 'Health-Report';
        link.style.fontWeight = '500';
        link.style.color = 'var(--primary-color)';
        
        reportContainer.innerHTML = '';
        reportContainer.appendChild(link);
    }
    
}

// Run the correct function based on which page is loaded
document.addEventListener('DOMContentLoaded', () => {
    if (document.getElementById('patient-intake-form')) {
        handleIntakeForm();
    } else {
        loadPatientData();
    }
});
