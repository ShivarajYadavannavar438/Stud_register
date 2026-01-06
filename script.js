let students = JSON.parse(localStorage.getItem('students')) || [];

// Login form handler
document.getElementById('studentLogin').addEventListener('submit', function(e) {
    e.preventDefault();
    
    const studentId = document.getElementById('loginStudentId').value;
    const email = document.getElementById('loginEmail').value;
    
    const student = students.find(s => s.studentId === studentId && s.email === email);
    
    if (student) {
        localStorage.setItem('currentStudent', JSON.stringify(student));
        localStorage.setItem('loggedStudent', JSON.stringify(student));
        window.location.href = 'courses.html';
    } else {
        alert('Invalid credentials. Please check your Student ID and Email.');
    }
});

// Signup form handler
document.getElementById('studentSignup').addEventListener('submit', function(e) {
    e.preventDefault();
    
    const studentId = document.getElementById('studentId').value;
    const email = document.getElementById('email').value;
    
    // Check if student already exists
    const existingStudent = students.find(s => s.studentId === studentId || s.email === email);
    
    if (existingStudent) {
        alert('Student with this ID or Email already exists. Please login instead.');
        return;
    }
    
    const student = {
        id: Date.now(),
        name: document.getElementById('name').value,
        email: email,
        studentId: studentId
    };
    
    students.push(student);
    localStorage.setItem('students', JSON.stringify(students));
    
    // Auto login after signup
    localStorage.setItem('currentStudent', JSON.stringify(student));
    localStorage.setItem('loggedStudent', JSON.stringify(student));
    window.location.href = 'courses.html';
});

// Toggle between login and signup
function showSignup() {
    document.getElementById('loginForm').style.display = 'none';
    document.getElementById('signupForm').style.display = 'block';
}

function showLogin() {
    document.getElementById('signupForm').style.display = 'none';
    document.getElementById('loginForm').style.display = 'block';
}