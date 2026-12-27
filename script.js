document.addEventListener("DOMContentLoaded", function () {

    console.log("Welcome to CareerNest!");

    // =========================================
    // 1. COMMON HELPER FUNCTIONS
    // =========================================

    function showMessage(element, message, type = "success") {
        if (!element) return;

        element.textContent = message;
        element.className = `auth-message text-${type}`;
    }

    function addListItems(element, items) {
        if (!element) return;

        element.innerHTML = "";

        items.forEach(function (item) {
            const li = document.createElement("li");
            li.textContent = item;
            element.appendChild(li);
        });
    }

    function addCourseLinks(element, courses) {
        if (!element) return;

        element.innerHTML = "";

        courses.forEach(function (course) {
            const link = document.createElement("a");

            link.href = course.url;
            link.textContent = course.name;
            link.target = "_blank";
            link.rel = "noopener noreferrer";
            link.className = "course-link";

            element.appendChild(link);
        });
    }

    // =========================================
    // 2. CAREER DETAILS
    // =========================================

    const careerData = {

        ai: {
            title: "AI & Machine Learning Engineer",
            description: "AI and Machine Learning Engineers develop intelligent systems that learn from data and help solve real-world problems.",
            skills: ["Python", "Mathematics", "Machine Learning", "Data Analysis", "Problem Solving"],
            tools: ["Python", "TensorFlow", "Scikit-learn", "Jupyter Notebook"],
            jobs: ["AI Engineer", "Machine Learning Engineer", "AI Developer"],
            roadmap: ["Learn Python", "Understand mathematics and statistics", "Study data analysis", "Learn machine learning", "Explore deep learning", "Build AI projects"]
        },

        business: {
            title: "Business Analyst",
            description: "Business Analysts study business requirements, analyse information and help organisations make better decisions.",
            skills: ["Communication", "Analytical Thinking", "Excel", "SQL", "Problem Solving"],
            tools: ["Microsoft Excel", "Power BI", "SQL", "Tableau"],
            jobs: ["Business Analyst", "Business Intelligence Analyst", "Process Analyst"],
            roadmap: ["Learn business fundamentals", "Improve Excel skills", "Learn SQL", "Study data visualisation", "Learn Power BI", "Build business analysis projects"]
        },

        cloud: {
            title: "Cloud Engineer",
            description: "Cloud Engineers design, maintain and manage computing services and applications using cloud platforms.",
            skills: ["Networking", "Linux", "Cloud Computing", "Security", "Problem Solving"],
            tools: ["AWS", "Microsoft Azure", "Google Cloud", "Docker"],
            jobs: ["Cloud Engineer", "Cloud Administrator", "Cloud Support Associate"],
            roadmap: ["Learn networking basics", "Understand Linux", "Study cloud computing", "Explore AWS or Azure", "Learn cloud security", "Build cloud projects"]
        },

        cyber: {
            title: "Cybersecurity Analyst",
            description: "Cybersecurity Analysts protect computer systems, networks and information from security threats and attacks.",
            skills: ["Networking", "Operating Systems", "Security Fundamentals", "Linux", "Critical Thinking"],
            tools: ["Wireshark", "Kali Linux", "Nmap", "Splunk"],
            jobs: ["Cybersecurity Analyst", "Security Analyst", "SOC Analyst"],
            roadmap: ["Learn networking", "Understand operating systems", "Study cybersecurity fundamentals", "Practise Linux", "Explore security tools", "Complete ethical security labs"]
        },

        data: {
            title: "Data Analyst",
            description: "Data Analysts collect, clean and interpret data to identify patterns and support business decisions.",
            skills: ["Excel", "SQL", "Python", "Statistics", "Data Visualisation"],
            tools: ["Excel", "Power BI", "Python", "Tableau"],
            jobs: ["Data Analyst", "Junior Data Analyst", "Reporting Analyst"],
            roadmap: ["Learn Excel", "Learn SQL", "Study basic statistics", "Learn Python", "Explore Power BI", "Build data analysis projects"]
        },

        database: {
            title: "Database Administrator",
            description: "Database Administrators organise, maintain, secure and manage databases used by organisations.",
            skills: ["SQL", "Database Design", "Data Security", "Problem Solving", "Backup Management"],
            tools: ["MySQL", "PostgreSQL", "Oracle", "MongoDB"],
            jobs: ["Database Administrator", "Database Developer", "SQL Developer"],
            roadmap: ["Learn database fundamentals", "Practise SQL", "Understand database design", "Learn backup and recovery", "Study database security", "Build database projects"]
        },

        devops: {
            title: "DevOps Engineer",
            description: "DevOps Engineers help development and operations teams work together through automation and continuous delivery.",
            skills: ["Linux", "Programming", "Cloud Computing", "Automation", "Networking"],
            tools: ["Git", "Docker", "Jenkins", "Kubernetes"],
            jobs: ["DevOps Engineer", "Build Engineer", "Site Reliability Engineer"],
            roadmap: ["Learn Linux", "Understand Git and GitHub", "Learn scripting", "Study CI/CD", "Explore Docker", "Learn cloud and deployment"]
        },

        consultant: {
            title: "IT Consultant",
            description: "IT Consultants help organisations choose and use technology solutions to improve their operations.",
            skills: ["Communication", "Technical Knowledge", "Problem Solving", "Project Management", "Analytical Thinking"],
            tools: ["Microsoft Office", "Jira", "Power BI", "Cloud Platforms"],
            jobs: ["IT Consultant", "Technology Consultant", "IT Business Analyst"],
            roadmap: ["Build technical fundamentals", "Understand business processes", "Improve communication", "Learn project management", "Explore enterprise technologies", "Work on case studies"]
        },

        support: {
            title: "IT Support Specialist",
            description: "IT Support Specialists help users solve hardware, software, network and technical problems.",
            skills: ["Troubleshooting", "Networking", "Operating Systems", "Communication", "Hardware Basics"],
            tools: ["Windows", "Linux", "Remote Desktop", "Ticketing Systems"],
            jobs: ["IT Support Specialist", "Technical Support Executive", "Help Desk Technician"],
            roadmap: ["Learn computer fundamentals", "Understand operating systems", "Study networking basics", "Practise troubleshooting", "Learn support tools", "Build practical experience"]
        },

        mobile: {
            title: "Mobile App Developer",
            description: "Mobile App Developers create applications for smartphones and tablets using modern development technologies.",
            skills: ["Programming", "UI Design", "Problem Solving", "APIs", "Database Basics"],
            tools: ["Android Studio", "Kotlin", "Flutter", "Firebase"],
            jobs: ["Android Developer", "Mobile App Developer", "Flutter Developer"],
            roadmap: ["Learn programming fundamentals", "Choose Android or cross-platform development", "Learn UI design", "Understand APIs", "Learn database integration", "Build mobile applications"]
        },

        network: {
            title: "Network Administrator",
            description: "Network Administrators manage and maintain computer networks to ensure reliable and secure communication.",
            skills: ["Networking", "Troubleshooting", "Network Security", "Operating Systems", "Communication"],
            tools: ["Cisco Packet Tracer", "Wireshark", "Nmap", "Linux"],
            jobs: ["Network Administrator", "Network Technician", "Network Support Engineer"],
            roadmap: ["Learn networking fundamentals", "Study TCP/IP", "Understand routers and switches", "Practise network configuration", "Learn network security", "Complete networking labs"]
        },

        software: {
            title: "Software Developer",
            description: "Software Developers design, build, test and maintain applications that solve problems for users and businesses.",
            skills: ["Programming", "Data Structures", "Databases", "Problem Solving", "Testing"],
            tools: ["Python", "Java", "Git", "VS Code"],
            jobs: ["Software Developer", "Application Developer", "Junior Programmer"],
            roadmap: ["Choose a programming language", "Learn programming fundamentals", "Study data structures", "Understand databases", "Learn software development practices", "Build projects"]
        },

        testing: {
            title: "Software Tester",
            description: "Software Testers check applications for errors and verify that software works as expected.",
            skills: ["Testing Fundamentals", "Attention to Detail", "Problem Solving", "Documentation", "Programming Basics"],
            tools: ["Selenium", "Jira", "Postman", "JMeter"],
            jobs: ["Software Tester", "QA Analyst", "Automation Tester"],
            roadmap: ["Learn software testing basics", "Understand test cases", "Study manual testing", "Learn bug reporting", "Explore automation testing", "Practise testing real applications"]
        },

        systems: {
            title: "Systems Analyst",
            description: "Systems Analysts study existing computer systems and identify ways to improve their efficiency and performance.",
            skills: ["Analytical Thinking", "Communication", "System Design", "Documentation", "Problem Solving"],
            tools: ["UML", "SQL", "Microsoft Visio", "Jira"],
            jobs: ["Systems Analyst", "IT Analyst", "Business Systems Analyst"],
            roadmap: ["Understand computer systems", "Learn system analysis", "Study databases", "Understand system design", "Learn documentation techniques", "Work on case studies"]
        },

        uiux: {
            title: "UI/UX Designer",
            description: "UI/UX Designers create attractive and user-friendly digital experiences by understanding user needs and designing interfaces.",
            skills: ["Creativity", "Wireframing", "Typography", "Colour Theory", "User Research"],
            tools: ["Figma", "Adobe XD", "Canva", "FigJam"],
            jobs: ["UI Designer", "UX Designer", "Product Designer"],
            roadmap: ["Learn design fundamentals", "Study colour and typography", "Understand user research", "Practise wireframing", "Learn Figma", "Build a design portfolio"]
        },

        web: {
            title: "Web Developer",
            description: "Web Developers create and maintain websites and web applications using frontend and backend technologies.",
            skills: ["HTML", "CSS", "JavaScript", "Responsive Design", "Problem Solving"],
            tools: ["VS Code", "Bootstrap", "GitHub", "React"],
            jobs: ["Frontend Developer", "Backend Developer", "Full Stack Developer"],
            roadmap: ["Learn HTML", "Learn CSS", "Practise JavaScript", "Explore Bootstrap", "Learn a frontend framework", "Understand backend basics", "Build and publish projects"]
        }

    };

    // =========================================
    // 3. CAREER SEARCH
    // =========================================

    const careerSearch = document.getElementById("careerSearch");

    if (careerSearch) {
        careerSearch.addEventListener("input", function () {

            const searchValue = this.value.toLowerCase().trim();
            const careerCards = document.querySelectorAll(".career-item");

            let visibleCount = 0;

            careerCards.forEach(function (card) {

                const careerName = card.dataset.name || card.textContent;
                const matches = careerName.toLowerCase().includes(searchValue);

                card.style.display = matches ? "" : "none";

                if (matches) visibleCount++;

            });

            const noResults = document.getElementById("noResults");

            if (noResults) {
                noResults.style.display = visibleCount === 0 ? "block" : "none";
            }

        });
    }

    // =========================================
    // 4. CAREER DETAILS MODAL
    // =========================================

    document.querySelectorAll("[data-career]").forEach(function (button) {

        button.addEventListener("click", function () {

            const careerKey = this.dataset.career;
            const career = careerData[careerKey];

            if (!career) return;

            const title = document.getElementById("modalTitle");
            const description = document.getElementById("modalDescription");
            const skills = document.getElementById("modalSkills");
            const tools = document.getElementById("modalTools");
            const jobs = document.getElementById("modalJobs");
            const roadmap = document.getElementById("modalRoadmap");

            if (title) title.textContent = career.title;
            if (description) description.textContent = career.description;

            addListItems(skills, career.skills);
            addListItems(tools, career.tools);
            addListItems(jobs, career.jobs);
            addListItems(roadmap, career.roadmap);

            const modalElement = document.getElementById("careerModal");

            if (modalElement && window.bootstrap) {
                bootstrap.Modal.getOrCreateInstance(modalElement).show();
            }

        });

    });

    // =========================================
    // 5. TECHNOLOGY DOMAIN INFORMATION
    // =========================================

    const domainData = {

        web: {
            title: "Web Development",
            description: "Web Development involves creating websites and web applications. It includes frontend design, backend programming and database integration.",
            skills: ["HTML", "CSS", "JavaScript", "Responsive Design", "Problem Solving"],
            tools: ["VS Code", "Bootstrap", "GitHub", "React"],
            careers: ["Web Developer", "Frontend Developer", "Backend Developer", "Full Stack Developer"],
            free: [
                { name: "freeCodeCamp – Responsive Web Design", url: "https://www.freecodecamp.org/learn/" },
                { name: "W3Schools – HTML, CSS and JavaScript", url: "https://www.w3schools.com/" },
                { name: "MDN Web Docs", url: "https://developer.mozilla.org/" }
            ],
            paid: [
                { name: "Udemy – The Complete Web Development Bootcamp", url: "https://www.udemy.com/" },
                { name: "Coursera – Web Development Courses", url: "https://www.coursera.org/" }
            ],
            roadmap: ["HTML fundamentals", "CSS and layouts", "JavaScript", "Bootstrap", "Frontend frameworks", "Backend fundamentals", "Databases", "Build complete projects"]
        },

        programming: {
            title: "Programming",
            description: "Programming is the process of writing instructions that allow computers to perform tasks and solve problems.",
            skills: ["Logic Building", "Variables and Data Types", "Loops", "Functions", "Data Structures"],
            tools: ["Python", "Java", "VS Code", "Git"],
            careers: ["Software Developer", "Python Developer", "Application Developer", "Programmer"],
            free: [
                { name: "freeCodeCamp", url: "https://www.freecodecamp.org/" },
                { name: "W3Schools – Python", url: "https://www.w3schools.com/python/" },
                { name: "GeeksforGeeks", url: "https://www.geeksforgeeks.org/" }
            ],
            paid: [
                { name: "Udemy – Programming Courses", url: "https://www.udemy.com/" },
                { name: "Coursera – Programming Courses", url: "https://www.coursera.org/" }
            ],
            roadmap: ["Choose a programming language", "Learn syntax and variables", "Practise conditions and loops", "Learn functions", "Study data structures", "Solve coding problems", "Build projects"]
        },

        analytics: {
            title: "Data Analytics",
            description: "Data Analytics is the process of collecting, cleaning and analysing data to discover useful information and support decision-making.",
            skills: ["Excel", "SQL", "Python", "Statistics", "Data Visualisation"],
            tools: ["Microsoft Excel", "Power BI", "Tableau", "Python"],
            careers: ["Data Analyst", "Business Analyst", "Business Intelligence Analyst"],
            free: [
                { name: "Kaggle – Learn Data Analytics", url: "https://www.kaggle.com/learn" },
                { name: "freeCodeCamp – Data Analysis", url: "https://www.freecodecamp.org/" },
                { name: "W3Schools – SQL", url: "https://www.w3schools.com/sql/" }
            ],
            paid: [
                { name: "Coursera – Google Data Analytics", url: "https://www.coursera.org/professional-certificates/google-data-analytics" },
                { name: "Udemy – Data Analytics Courses", url: "https://www.udemy.com/" }
            ],
            roadmap: ["Learn Excel", "Learn SQL", "Study statistics", "Learn Python", "Explore Power BI or Tableau", "Practise data cleaning", "Build analysis projects"]
        },

        ai: {
            title: "Artificial Intelligence & Machine Learning",
            description: "Artificial Intelligence and Machine Learning focus on building systems that can learn from data, recognise patterns and perform intelligent tasks.",
            skills: ["Python", "Mathematics", "Statistics", "Machine Learning", "Data Analysis"],
            tools: ["Python", "TensorFlow", "Scikit-learn", "Jupyter Notebook"],
            careers: ["AI Engineer", "Machine Learning Engineer", "Data Scientist"],
            free: [
                { name: "Google Machine Learning Crash Course", url: "https://developers.google.com/machine-learning/crash-course" },
                { name: "Kaggle Learn", url: "https://www.kaggle.com/learn" },
                { name: "freeCodeCamp", url: "https://www.freecodecamp.org/" }
            ],
            paid: [
                { name: "Coursera – Machine Learning", url: "https://www.coursera.org/specializations/machine-learning-introduction" },
                { name: "Udemy – AI and Machine Learning Courses", url: "https://www.udemy.com/" }
            ],
            roadmap: ["Learn Python", "Study mathematics and statistics", "Understand data analysis", "Learn machine learning", "Explore neural networks", "Build AI projects"]
        },

        cloud: {
            title: "Cloud Computing",
            description: "Cloud Computing provides computing resources such as storage, servers and databases over the internet.",
            skills: ["Networking", "Linux", "Cloud Fundamentals", "Security", "Deployment"],
            tools: ["AWS", "Microsoft Azure", "Google Cloud", "Docker"],
            careers: ["Cloud Engineer", "Cloud Administrator", "Cloud Support Associate"],
            free: [
                { name: "AWS Skill Builder", url: "https://skillbuilder.aws/" },
                { name: "Microsoft Learn – Azure", url: "https://learn.microsoft.com/training/azure/" },
                { name: "Google Cloud Skills Boost", url: "https://www.cloudskillsboost.google/" }
            ],
            paid: [
                { name: "Udemy – Cloud Computing Courses", url: "https://www.udemy.com/" },
                { name: "Coursera – Cloud Courses", url: "https://www.coursera.org/" }
            ],
            roadmap: ["Learn networking", "Understand Linux", "Study cloud fundamentals", "Choose AWS or Azure", "Learn cloud security", "Practise deployment", "Build cloud projects"]
        },

        cyber: {
            title: "Cybersecurity",
            description: "Cybersecurity focuses on protecting systems, networks and information from unauthorised access and digital threats.",
            skills: ["Networking", "Linux", "Security Fundamentals", "Risk Awareness", "Problem Solving"],
            tools: ["Wireshark", "Nmap", "Kali Linux", "Splunk"],
            careers: ["Cybersecurity Analyst", "SOC Analyst", "Security Administrator"],
            free: [
                { name: "Cisco Networking Academy", url: "https://www.netacad.com/" },
                { name: "TryHackMe – Learning Paths", url: "https://tryhackme.com/" },
                { name: "Microsoft Learn", url: "https://learn.microsoft.com/" }
            ],
            paid: [
                { name: "Coursera – Cybersecurity Courses", url: "https://www.coursera.org/" },
                { name: "Udemy – Cybersecurity Courses", url: "https://www.udemy.com/" }
            ],
            roadmap: ["Learn networking", "Understand operating systems", "Study security fundamentals", "Learn Linux", "Practise in legal labs", "Explore security monitoring", "Build practical skills"]
        },

        database: {
            title: "Database Management",
            description: "Database Management involves storing, organising, retrieving and maintaining information efficiently and securely.",
            skills: ["SQL", "Database Design", "Data Modelling", "Query Writing", "Data Security"],
            tools: ["MySQL", "PostgreSQL", "Oracle", "MongoDB"],
            careers: ["Database Administrator", "SQL Developer", "Database Developer"],
            free: [
                { name: "SQLBolt", url: "https://sqlbolt.com/" },
                { name: "W3Schools – SQL", url: "https://www.w3schools.com/sql/" },
                { name: "MongoDB University", url: "https://learn.mongodb.com/" }
            ],
            paid: [
                { name: "Udemy – SQL and Database Courses", url: "https://www.udemy.com/" },
                { name: "Coursera – Database Courses", url: "https://www.coursera.org/" }
            ],
            roadmap: ["Understand database concepts", "Learn SQL", "Study relational databases", "Practise joins and queries", "Learn database design", "Explore NoSQL databases", "Build database projects"]
        },

        devops: {
            title: "DevOps",
            description: "DevOps combines software development and IT operations to improve collaboration, automation and software delivery.",
            skills: ["Linux", "Git", "Scripting", "Cloud Computing", "CI/CD"],
            tools: ["GitHub", "Docker", "Jenkins", "Kubernetes"],
            careers: ["DevOps Engineer", "Site Reliability Engineer", "Build Engineer"],
            free: [
                { name: "Docker Get Started", url: "https://docs.docker.com/get-started/" },
                { name: "GitHub Skills", url: "https://skills.github.com/" },
                { name: "Microsoft Learn", url: "https://learn.microsoft.com/" }
            ],
            paid: [
                { name: "Udemy – DevOps Courses", url: "https://www.udemy.com/" },
                { name: "Coursera – DevOps Courses", url: "https://www.coursera.org/" }
            ],
            roadmap: ["Learn Linux", "Understand Git and GitHub", "Learn scripting", "Study CI/CD", "Explore Docker", "Learn cloud basics", "Understand Kubernetes", "Build deployment projects"]
        },

        mobile: {
            title: "Mobile App Development",
            description: "Mobile App Development involves designing and building applications for smartphones and tablets.",
            skills: ["Programming", "UI Design", "APIs", "Database Basics", "Testing"],
            tools: ["Android Studio", "Kotlin", "Flutter", "Firebase"],
            careers: ["Android Developer", "Mobile App Developer", "Flutter Developer"],
            free: [
                { name: "Android Developers – Training", url: "https://developer.android.com/courses" },
                { name: "Flutter Documentation", url: "https://docs.flutter.dev/" },
                { name: "freeCodeCamp", url: "https://www.freecodecamp.org/" }
            ],
            paid: [
                { name: "Udemy – Mobile App Development", url: "https://www.udemy.com/" },
                { name: "Coursera – Mobile Development", url: "https://www.coursera.org/" }
            ],
            roadmap: ["Learn programming basics", "Choose Android or Flutter", "Understand mobile UI", "Learn APIs", "Connect a database", "Test applications", "Build and publish projects"]
        }

    };

    // =========================================
    // 6. TECHNOLOGY SEARCH
    // =========================================

    const technologySearch = document.getElementById("technologySearch");

    if (technologySearch) {
        technologySearch.addEventListener("input", function () {

            const searchValue = this.value.toLowerCase().trim();

            // Filter the complete technology card, not only its button.
            const cards = document.querySelectorAll(".technology-item");

            let visibleCount = 0;

            cards.forEach(function (card) {

                const matches = card.textContent.toLowerCase().includes(searchValue);

                card.style.display = matches ? "" : "none";

                if (matches) visibleCount++;

            });

            const noResults = document.getElementById("noTechnologyResults");

            if (noResults) {
                noResults.style.display = visibleCount === 0 ? "block" : "none";
            }

        });
    }

    // =========================================
    // 7. TECHNOLOGY DETAILS MODAL
    // =========================================

    document.querySelectorAll("[data-tech]").forEach(function (button) {

        button.addEventListener("click", function () {

            const techKey = this.dataset.tech;
            const tech = domainData[techKey];

            if (!tech) return;

            const title = document.getElementById("techTitle");
            const description = document.getElementById("techDescription");

            if (title) title.textContent = tech.title;
            if (description) description.textContent = tech.description;

            addListItems(document.getElementById("techSkills"), tech.skills);
            addListItems(document.getElementById("techTools"), tech.tools);
            addListItems(document.getElementById("techCareers"), tech.careers);
            addListItems(document.getElementById("techRoadmap"), tech.roadmap);

            addCourseLinks(document.getElementById("freeCourses"), tech.free);
            addCourseLinks(document.getElementById("paidCourses"), tech.paid);

            const modalElement = document.getElementById("technologyModal");

            if (modalElement && window.bootstrap) {
                bootstrap.Modal.getOrCreateInstance(modalElement).show();
            }

        });

    });

    // =========================================
    // 8. ROADMAP IMAGE ENLARGEMENT
    // =========================================

    const roadmapImages = document.querySelectorAll(".roadmap-image");

    if (roadmapImages.length > 0) {

        const preview = document.createElement("div");

        preview.className = "image-preview";
        preview.innerHTML = `
            <button type="button" aria-label="Close image preview">&times;</button>
            <img src="" alt="Enlarged roadmap image">
        `;

        document.body.appendChild(preview);

        const previewImage = preview.querySelector("img");
        const closeButton = preview.querySelector("button");

        roadmapImages.forEach(function (image) {

            image.addEventListener("click", function (event) {

                event.preventDefault();

                previewImage.src = this.src;
                previewImage.alt = this.alt || "Roadmap image";

                preview.classList.add("active");

            });

        });

        function closePreview() {
            preview.classList.remove("active");
            previewImage.src = "";
        }

        closeButton.addEventListener("click", closePreview);

        preview.addEventListener("click", function (event) {
            if (event.target === preview) {
                closePreview();
            }
        });

        document.addEventListener("keydown", function (event) {
            if (event.key === "Escape") {
                closePreview();
            }
        });

    }

    // =========================================
    // 9. PASSWORD VISIBILITY
    // =========================================

    function setupPasswordToggle(buttonId, inputId) {

        const toggleButton = document.getElementById(buttonId);
        const passwordInput = document.getElementById(inputId);

        if (!toggleButton || !passwordInput) return;

        toggleButton.addEventListener("click", function () {

            const isHidden = passwordInput.type === "password";

            passwordInput.type = isHidden ? "text" : "password";
            toggleButton.textContent = isHidden ? "Hide" : "Show";

        });

    }

    setupPasswordToggle("toggleLoginPassword", "loginPassword");
    setupPasswordToggle("toggleSignupPassword", "signupPassword");
    setupPasswordToggle("toggleConfirmPassword", "confirmPassword");

    // =========================================
    // 10. SIGNUP FORM VALIDATION
    // =========================================

    const signupForm = document.getElementById("signupForm");

    // SHA-256 is used only for this local browser demonstration.
    // Real authentication requires a secure backend and server-side password hashing.
    async function hashPassword(password) {

        const bytes = new TextEncoder().encode(password);
        const digest = await crypto.subtle.digest("SHA-256", bytes);

        return Array.from(new Uint8Array(digest))
            .map(function (byte) {
                return byte.toString(16).padStart(2, "0");
            })
            .join("");

    }

    if (signupForm) {

        signupForm.addEventListener("submit", async function (event) {

            event.preventDefault();

            const name = document.getElementById("signupName").value.trim();
            const email = document.getElementById("signupEmail").value.trim();
            const password = document.getElementById("signupPassword").value;
            const confirmPassword = document.getElementById("confirmPassword").value;
            const message = document.getElementById("signupMessage");

            if (!name || !email || !password || !confirmPassword) {
                showMessage(message, "Please fill in all the fields.", "danger");
                return;
            }

            const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

            if (!emailPattern.test(email)) {
                showMessage(message, "Please enter a valid email address.", "danger");
                return;
            }

            if (password.length < 6) {
                showMessage(message, "Password must contain at least 6 characters.", "danger");
                return;
            }

            if (password !== confirmPassword) {
                showMessage(message, "Passwords do not match.", "danger");
                return;
            }

            try {

                const savedProfile = localStorage.getItem("careerNestProfile");

                if (savedProfile) {

                    const existing = JSON.parse(savedProfile);

                    if (existing.email && existing.email.toLowerCase() === email.toLowerCase()) {
                        showMessage(message, "An account with this email already exists. Please log in.", "danger");
                        return;
                    }

                }

                const passwordHash = await hashPassword(password);

                localStorage.setItem("careerNestProfile", JSON.stringify({
                    name: name,
                    email: email,
                    passwordHash: passwordHash
                }));

                localStorage.removeItem("careerNestLoggedIn");

                showMessage(message, "Account created successfully! You can now log in.", "success");

                signupForm.reset();

            } catch (error) {

                showMessage(message, "Could not create your account. Please open CareerNest using Live Server.", "danger");

            }

        });

    }

    // =========================================
    // 11. LOGIN FORM VALIDATION
    // =========================================

    const loginForm = document.getElementById("loginForm");

    if (loginForm) {

        loginForm.addEventListener("submit", async function (event) {

            event.preventDefault();

            const email = document.getElementById("loginEmail").value.trim();
            const password = document.getElementById("loginPassword").value;
            const message = document.getElementById("loginMessage");

            if (!email || !password) {
                showMessage(message, "Please enter your email and password.", "danger");
                return;
            }

            const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

            if (!emailPattern.test(email)) {
                showMessage(message, "Please enter a valid email address.", "danger");
                return;
            }

            const savedProfile = localStorage.getItem("careerNestProfile");

            if (!savedProfile) {
                showMessage(message, "Please create your demo profile first using Sign Up.", "danger");
                return;
            }

            try {

                const profile = JSON.parse(savedProfile);

                if (!profile.email || profile.email.toLowerCase() !== email.toLowerCase()) {
                    showMessage(message, "No account found with this email. Please sign up first.", "danger");
                    return;
                }

                if (!profile.passwordHash) {
                    showMessage(message, "This older demo account has no saved password. Please sign up again.", "danger");
                    return;
                }

                const enteredHash = await hashPassword(password);

                if (enteredHash !== profile.passwordHash) {
                    showMessage(message, "Incorrect password. Please try again.", "danger");
                    return;
                }

                localStorage.setItem("careerNestLoggedIn", "true");

                showMessage(message, "Welcome back, " + profile.name + "! Redirecting to your dashboard...", "success");

                setTimeout(function () {
                    window.location.href = "dashboard.html";
                }, 900);

            } catch (error) {

                showMessage(message, "Unable to log in. Please open CareerNest using Live Server.", "danger");

            }

        });

    }

    // =========================================
    // 12. DASHBOARD PROFILE INFORMATION
    // =========================================

    const dashboardName = document.getElementById("dashboardName");
    const profileName = document.getElementById("profileName");
    const dashboardEmail = document.getElementById("dashboardEmail");

    const savedProfile = localStorage.getItem("careerNestProfile");

    const isDashboardPage = Boolean(document.getElementById("logoutButton"));

    // Protect the dashboard from users who are not logged in.
    if (isDashboardPage && (localStorage.getItem("careerNestLoggedIn") !== "true" || !savedProfile)) {

        window.location.replace("login.html");
        return;

    }

    if (savedProfile) {

        try {

            const profile = JSON.parse(savedProfile);

            if (dashboardName) {
                dashboardName.textContent = profile.name;
            }

            if (profileName) {
                profileName.textContent = profile.name;
            }

            if (dashboardEmail) {
                dashboardEmail.textContent = profile.email;
            }

        } catch (error) {

            localStorage.removeItem("careerNestLoggedIn");

            if (isDashboardPage) {
                window.location.replace("login.html");
            }

        }

    }

    // =========================================
    // 13. DEMO LOGOUT
    // =========================================

    const logoutButton = document.getElementById("logoutButton");

    if (logoutButton) {

        logoutButton.addEventListener("click", function () {

            localStorage.removeItem("careerNestLoggedIn");

            window.location.href = "login.html";

        });

    }

    console.log("CareerNest JavaScript loaded successfully!");

});