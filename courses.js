let students = JSON.parse(localStorage.getItem('students')) || [];
let selectedStudent = null;
let selectedCourse = null;

const branchCourses = {
    "Computer Engineering": [
        {name: "Data Structures & Algorithms", code: "CS101"},
        {name: "Web Development", code: "CS102"},
        {name: "Database Management", code: "CS103"},
        {name: "Machine Learning", code: "CS104"}
    ],
    "Mechanical Engineering": [
        {name: "Thermodynamics", code: "ME101"},
        {name: "Machine Design", code: "ME102"},
        {name: "Manufacturing Processes", code: "ME103"},
        {name: "CAD/CAM", code: "ME104"}
    ],
    "Electrical Engineering": [
        {name: "Circuit Analysis", code: "EE101"},
        {name: "Power Systems", code: "EE102"},
        {name: "Digital Electronics", code: "EE103"},
        {name: "Microprocessors", code: "EE104"}
    ],
    "Civil Engineering": [
        {name: "Structural Analysis", code: "CE101"},
        {name: "Construction Management", code: "CE102"},
        {name: "Transportation Engineering", code: "CE103"},
        {name: "Environmental Engineering", code: "CE104"}
    ]
};

// Get current student from login or check if already logged in
const currentStudent = JSON.parse(localStorage.getItem('currentStudent'));
if (currentStudent) {
    selectedStudent = currentStudent;
    displayStudentInfo();
} else {
    // Check if student exists in storage (already logged in)
    const loggedStudent = JSON.parse(localStorage.getItem('loggedStudent'));
    if (loggedStudent) {
        selectedStudent = loggedStudent;
        displayStudentInfo();
    } else {
        window.location.href = 'index.html';
    }
}

function displayStudentInfo() {
    document.getElementById('selectedStudentName').textContent = selectedStudent.name;
    document.getElementById('selectedStudentDetails').textContent = 
        `Student ID: ${selectedStudent.studentId} | Email: ${selectedStudent.email}`;
}

// Handle branch selection
document.getElementById('branchSelect').addEventListener('change', function() {
    const branch = this.value;
    if (branch) {
        displayBranchCourses(branch);
        document.getElementById('coursesSection').style.display = 'block';
    } else {
        document.getElementById('coursesSection').style.display = 'none';
    }
});

function displayBranchCourses(branch) {
    const courses = branchCourses[branch];
    const courseCards = document.getElementById('courseCards');
    
    courseCards.innerHTML = courses.map(course => `
        <div class="course-card" data-course="${course.name}">
            <h3>${course.name}</h3>
            <p>Course Code: ${course.code}</p>
        </div>
    `).join('');
    
    // Add click handlers to new course cards
    document.querySelectorAll('.course-card').forEach(card => {
        card.addEventListener('click', function() {
            // Clear previous selections
            document.querySelectorAll('.course-card').forEach(c => c.classList.remove('selected'));
            
            // Select current course
            this.classList.add('selected');
            selectedCourse = this.dataset.course;
            
            // Show register button
            showRegisterButton();
        });
    });
}

function showRegisterButton() {
    let registerBtn = document.getElementById('registerCourseBtn');
    if (!registerBtn) {
        registerBtn = document.createElement('button');
        registerBtn.id = 'registerCourseBtn';
        registerBtn.textContent = 'Register Course';
        registerBtn.className = 'nav-btn';
        registerBtn.style.marginTop = '20px';
        registerBtn.style.display = 'block';
        registerBtn.style.width = '200px';
        registerBtn.style.margin = '20px auto';
        
        registerBtn.addEventListener('click', registerSelectedCourse);
        document.getElementById('coursesSection').appendChild(registerBtn);
    }
    registerBtn.style.display = 'block';
}

function registerSelectedCourse() {
    if (!selectedStudent.registeredCourses) {
        selectedStudent.registeredCourses = [];
    }
    
    if (!selectedStudent.registeredCourses.includes(selectedCourse)) {
        selectedStudent.registeredCourses.push(selectedCourse);
        updateStudentInStorage();
        
        // Redirect to registered courses page
        localStorage.setItem('viewStudent', JSON.stringify(selectedStudent));
        window.location.href = 'registered.html';
    }
}

function updateStudentInStorage() {
    const index = students.findIndex(s => s.studentId === selectedStudent.studentId);
    students[index] = selectedStudent;
    localStorage.setItem('students', JSON.stringify(students));
}