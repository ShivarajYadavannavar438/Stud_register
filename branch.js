let students = JSON.parse(localStorage.getItem('students')) || [];

// Get current student from login
const currentStudent = JSON.parse(localStorage.getItem('currentStudent'));
if (currentStudent) {
    displayStudentInfo();
} else {
    window.location.href = 'index.html';
}

function displayStudentInfo() {
    document.getElementById('studentName').textContent = currentStudent.name;
    document.getElementById('studentDetails').textContent = 
        `Student ID: ${currentStudent.studentId} | Email: ${currentStudent.email}`;
}

// Handle branch card clicks
document.querySelectorAll('.branch-card').forEach(card => {
    card.addEventListener('click', function() {
        const branch = this.dataset.branch;
        
        // Store selected branch and redirect to courses
        localStorage.setItem('selectedBranch', branch);
        window.location.href = 'courses.html';
    });
});