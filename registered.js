let students = JSON.parse(localStorage.getItem('students')) || [];
let currentDisplayedStudent = null;

const branchCourses = {
    "Computer Engineering": ["Data Structures & Algorithms", "Web Development", "Database Management", "Machine Learning"],
    "Mechanical Engineering": ["Thermodynamics", "Machine Design", "Manufacturing Processes", "CAD/CAM"],
    "Electrical Engineering": ["Circuit Analysis", "Power Systems", "Digital Electronics", "Microprocessors"],
    "Civil Engineering": ["Structural Analysis", "Construction Management", "Transportation Engineering", "Environmental Engineering"]
};

const courseDetails = {
    "Data Structures & Algorithms": {
        subjects: ["Arrays", "Linked Lists", "Trees", "Graphs", "Sorting", "Searching", "Dynamic Programming", "Recursion"],
        description: "Core programming concepts and problem-solving techniques",
        icon: "💻"
    },
    "Web Development": {
        subjects: ["HTML", "CSS", "JavaScript", "React", "Node.js", "MongoDB", "Express", "REST APIs"],
        description: "Full-stack web application development",
        icon: "🌐"
    },
    "Database Management": {
        subjects: ["SQL", "NoSQL", "Database Design", "Normalization", "Indexing", "Transactions", "Backup", "Security"],
        description: "Database design, implementation, and management",
        icon: "🗄️"
    },
    "Machine Learning": {
        subjects: ["Python", "Statistics", "Linear Algebra", "Neural Networks", "Deep Learning", "NLP", "Computer Vision", "TensorFlow"],
        description: "AI and machine learning algorithms and applications",
        icon: "🤖"
    },
    "Thermodynamics": {
        subjects: ["Heat Transfer", "Energy Systems", "Entropy", "Cycles", "Properties", "Laws", "Applications", "Efficiency"],
        description: "Heat, work, and energy in mechanical systems",
        icon: "🔥"
    },
    "Machine Design": {
        subjects: ["CAD", "Materials", "Stress Analysis", "Fatigue", "Bearings", "Gears", "Shafts", "Joints"],
        description: "Design and analysis of mechanical components",
        icon: "⚙️"
    },
    "Manufacturing Processes": {
        subjects: ["Machining", "Casting", "Welding", "Forming", "Quality Control", "Automation", "CNC", "Lean Manufacturing"],
        description: "Production methods and manufacturing techniques",
        icon: "🏭"
    },
    "CAD/CAM": {
        subjects: ["AutoCAD", "SolidWorks", "3D Modeling", "Simulation", "CNC Programming", "Rapid Prototyping", "FEA", "Design Optimization"],
        description: "Computer-aided design and manufacturing",
        icon: "📐"
    },
    "Circuit Analysis": {
        subjects: ["Ohm's Law", "Kirchhoff's Laws", "AC/DC Circuits", "Capacitors", "Inductors", "Transformers", "Filters", "Network Theorems"],
        description: "Analysis of electrical circuits and networks",
        icon: "⚡"
    },
    "Power Systems": {
        subjects: ["Generation", "Transmission", "Distribution", "Protection", "Grid", "Renewable Energy", "Load Flow", "Stability"],
        description: "Electrical power generation and distribution",
        icon: "🔌"
    },
    "Digital Electronics": {
        subjects: ["Logic Gates", "Boolean Algebra", "Flip-Flops", "Counters", "Multiplexers", "ADC/DAC", "Memory", "Microcontrollers"],
        description: "Digital circuits and logic design",
        icon: "💾"
    },
    "Microprocessors": {
        subjects: ["8086", "Assembly Language", "Instruction Set", "Memory", "I/O", "Interrupts", "Interfacing", "Embedded Systems"],
        description: "Microprocessor architecture and programming",
        icon: "🖥️"
    },
    "Structural Analysis": {
        subjects: ["Statics", "Dynamics", "Beams", "Trusses", "Frames", "Deflection", "Stress", "Strain"],
        description: "Analysis of structural elements and systems",
        icon: "🏗️"
    },
    "Construction Management": {
        subjects: ["Project Planning", "Scheduling", "Cost Estimation", "Quality Control", "Safety", "Contracts", "Materials", "Equipment"],
        description: "Management of construction projects",
        icon: "👷"
    },
    "Transportation Engineering": {
        subjects: ["Highway Design", "Traffic Engineering", "Pavement", "Bridges", "Railways", "Airports", "Urban Planning", "Sustainability"],
        description: "Design and planning of transportation systems",
        icon: "🚧"
    },
    "Environmental Engineering": {
        subjects: ["Water Treatment", "Air Pollution", "Waste Management", "Sustainability", "Environmental Impact", "Remediation", "Green Technology", "Regulations"],
        description: "Environmental protection and sustainability",
        icon: "🌱"
    }
};

// Check for student from course registration or get from URL
const viewStudent = JSON.parse(localStorage.getItem('viewStudent'));
if (viewStudent) {
    currentDisplayedStudent = viewStudent;
    displayStudentCourses(viewStudent);
    localStorage.removeItem('viewStudent');
} else {
    // Try to get current logged-in student
    const currentStudent = JSON.parse(localStorage.getItem('currentStudent'));
    if (currentStudent) {
        const student = students.find(s => s.studentId === currentStudent.studentId);
        if (student) {
            currentDisplayedStudent = student;
            displayStudentCourses(student);
        } else {
            window.location.href = 'index.html';
        }
    } else {
        window.location.href = 'index.html';
    }
}

// Handle branch filter
document.getElementById('branchFilter').addEventListener('change', function() {
    const selectedBranch = this.value;
    filterCoursesByBranch(selectedBranch);
});

function filterCoursesByBranch(branch) {
    if (!currentDisplayedStudent || !currentDisplayedStudent.registeredCourses) return;
    
    let coursesToShow = currentDisplayedStudent.registeredCourses;
    
    if (branch) {
        // Filter courses by selected branch
        const branchCourseList = branchCourses[branch];
        coursesToShow = currentDisplayedStudent.registeredCourses.filter(course => 
            branchCourseList.includes(course)
        );
    }
    
    displayCourseDetails(coursesToShow);
}

function displayStudentCourses(student) {
    currentDisplayedStudent = student;
    document.getElementById('studentName').textContent = student.name;
    document.getElementById('studentDetails').textContent = 
        `Student ID: ${student.studentId} | Email: ${student.email}`;
    
    if (student.registeredCourses && student.registeredCourses.length > 0) {
        displayCourseDetails(student.registeredCourses);
        document.getElementById('registeredCourses').style.display = 'block';
        document.getElementById('noCourses').style.display = 'none';
    } else {
        document.getElementById('registeredCourses').style.display = 'none';
        document.getElementById('noCourses').style.display = 'block';
    }
}

function displayCourseDetails(courses) {
    const coursesList = document.getElementById('coursesList');
    
    coursesList.innerHTML = courses.map(course => {
        const details = courseDetails[course];
        return `
            <div class="course-details-card">
                <h3>
                    <span class="course-icon">${details.icon}</span>
                    ${course}
                </h3>
                <p>${details.description}</p>
                <div class="subjects-grid">
                    ${details.subjects.map(subject => 
                        `<div class="subject-badge">${subject}</div>`
                    ).join('')}
                </div>
            </div>
        `;
    }).join('');
}