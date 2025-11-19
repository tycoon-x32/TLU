// Course Data
const courses = [
    {
        id: 'html-free',
        title: 'HTML Essentials',
        description: 'Master the foundation of web development. Learn HTML from scratch with hands-on projects.',
        price: 'FREE',
        duration: '5 Topics + Final Project',
        isFree: true,
        category: 'web',
        weeks: [
            {
                id: 'topic-1',
                title: 'Introduction to HTML',
                lessons: [
                    {
                        id: 'lesson-1',
                        title: 'What HTML Does',
                        theory: `HTML (HyperText Markup Language) is the standard language for creating web pages. It describes the structure of a web page and consists of a series of elements that tell the browser how to display content.

Think of HTML as the skeleton of a website - it provides the structure, but not the styling (that's CSS) or interactivity (that's JavaScript).

Key concepts:
- HTML uses "tags" to mark up content
- Tags are enclosed in angle brackets: <tagname>
- Most tags come in pairs: <tagname> content </tagname>
- The browser reads HTML and renders it as a web page`,
                        practical: 'Create a simple HTML file with a heading and paragraph. Save it as "index.html" and open it in your browser.'
                    },
                    {
                        id: 'lesson-2',
                        title: 'How Browsers Read HTML',
                        theory: `When you visit a website, here's what happens:

1. Your browser requests the HTML file from a server
2. The browser receives the HTML code
3. The browser parses (reads) the HTML from top to bottom
4. The browser constructs a DOM (Document Object Model)
5. The browser renders (displays) the page

The basic structure of every HTML page:
<!DOCTYPE html> - tells the browser this is HTML5
<html> - root element of the page
<head> - contains metadata (title, links to CSS, etc.)
<body> - contains the visible content`,
                        practical: 'Create a complete HTML page with proper structure: DOCTYPE, html, head, and body tags. Add a title tag in the head section.'
                    }
                ],
                project: 'Create your first complete HTML page with proper structure including a title, heading, and at least three paragraphs about yourself.'
            },
            {
                id: 'topic-2',
                title: 'Basic Tags',
                lessons: [
                    {
                        id: 'lesson-3',
                        title: 'Headings and Paragraphs',
                        theory: `Headings and paragraphs are the most common HTML elements:

Headings (<h1> to <h6>):
- <h1> is the most important (usually page title)
- <h6> is the least important
- Use them in order - don't skip levels
- Only one <h1> per page is recommended

Paragraphs (<p>):
- Used for blocks of text
- Browser automatically adds space before and after
- Line breaks inside are ignored (use <br> for manual breaks)`,
                        practical: 'Build a page with a main heading, two subheadings, and a paragraph under each subheading describing your hobbies.'
                    },
                    {
                        id: 'lesson-4',
                        title: 'Links and Images',
                        theory: `Links and images make the web interactive and visual:

Links (<a>):
- The "anchor" tag creates hyperlinks
- href attribute specifies the destination
- <a href="https://example.com">Click here</a>

Images (<img>):
- Self-closing tag (no closing tag needed)
- src attribute specifies the image location
- alt attribute describes the image
- <img src="photo.jpg" alt="Description">`,
                        practical: 'Create a bio page with your photo, a heading with your name, a paragraph about yourself, and links to 3 of your favorite websites.'
                    }
                ]
            },
            {
                id: 'topic-3',
                title: 'Lists & Tables',
                lessons: [
                    {
                        id: 'lesson-5',
                        title: 'Lists',
                        theory: `Lists help organize information. Unordered lists (<ul>) create bullet points, ordered lists (<ol>) create numbered lists. Each item uses the <li> tag.`,
                        practical: 'Create two lists: an unordered list of your favorite foods and an ordered list of your daily routine.'
                    },
                    {
                        id: 'lesson-6',
                        title: 'Tables',
                        theory: `Tables display data in rows and columns using <table>, <tr> (rows), <th> (headers), and <td> (data cells). Perfect for schedules and data comparisons.`,
                        practical: 'Create a weekly timetable showing your schedule from Monday to Friday with at least 4 time slots per day.'
                    }
                ]
            },
            {
                id: 'topic-4',
                title: 'Forms',
                lessons: [
                    {
                        id: 'lesson-7',
                        title: 'Form Elements',
                        theory: `Forms collect user input using <form>, <input>, <textarea>, and <select> elements. Each input should have a name attribute and associated label.`,
                        practical: 'Create a contact form with fields for name, email, and a message textarea. Add a submit button.'
                    },
                    {
                        id: 'lesson-8',
                        title: 'Advanced Forms',
                        theory: `Advanced form elements include checkboxes (multiple selection), radio buttons (single selection), dropdowns, and file uploads.`,
                        practical: 'Build a registration form with name, email, password, gender (radio), interests (checkboxes), and country (dropdown).'
                    }
                ]
            },
            {
                id: 'topic-5',
                title: 'Semantic HTML',
                lessons: [
                    {
                        id: 'lesson-9',
                        title: 'Semantic Tags',
                        theory: `Semantic HTML uses meaningful tags: <header>, <nav>, <main>, <article>, <section>, <aside>, <footer>. Better for SEO, accessibility, and code clarity.`,
                        practical: 'Create a page structure using semantic tags: header with navigation, main content with sections, sidebar, and footer.'
                    },
                    {
                        id: 'lesson-10',
                        title: 'Page Structure',
                        theory: `A complete webpage structure combines all semantic elements into a logical, accessible layout that works well with CSS.`,
                        practical: 'Build a one-page portfolio with header (name + nav), main section (about, skills, projects), and footer.'
                    }
                ],
                project: 'Create a complete one-page website for a business or portfolio using semantic HTML. Include all sections!'
            }
        ]
    },
    {
        id: 'css-weekly',
        title: 'CSS Mastery',
        description: 'Transform your HTML into beautiful, responsive designs. Master modern CSS including Flexbox and Grid.',
        price: 'KES 400/week',
        duration: '5 Weeks',
        isFree: false,
        category: 'web',
        weeks: [
            {
                id: 'week-1',
                title: 'Week 1: Selectors, Colors, Fonts & Spacing',
                lessons: [
                    { id: 'css-l1', title: 'CSS Selectors & Box Model', theory: 'Learn selectors and the box model.', practical: 'Style a webpage using selectors.' },
                    { id: 'css-l2', title: 'Colors & Typography', theory: 'Master colors and fonts.', practical: 'Create a typography showcase.' }
                ]
            },
            {
                id: 'week-2',
                title: 'Week 2: Flexbox & Responsive Layout',
                lessons: [
                    { id: 'css-l3', title: 'Flexbox', theory: 'Learn Flexbox layout.', practical: 'Build a navigation and card layout.' },
                    { id: 'css-l4', title: 'Responsive Design', theory: 'Media queries and responsive units.', practical: 'Make projects responsive.' }
                ]
            }
        ]
    },
    {
        id: 'javascript-weekly',
        title: 'JavaScript Track',
        description: 'From basics to APIs. Build real interactive web applications with JavaScript.',
        price: 'KES 500/week',
        duration: '5 Weeks',
        isFree: false,
        category: 'web',
        weeks: [
            {
                id: 'js-week-1',
                title: 'Week 1: JavaScript Basics',
                lessons: [
                    { id: 'js-l1', title: 'Variables & Data Types', theory: 'Learn variables and data types.', practical: 'Create a calculator program.' },
                    { id: 'js-l2', title: 'Functions & Control Flow', theory: 'Master functions and loops.', practical: 'Build a quiz app.' }
                ]
            }
        ]
    },
    {
        id: 'fullstack-weekly',
        title: 'Full Stack Pro',
        description: 'Master Node.js, Express, databases, authentication, and deploy complete SaaS applications.',
        price: 'KES 1,000/week',
        duration: '5 Weeks',
        isFree: false,
        category: 'fullstack',
        weeks: [
            {
                id: 'fs-week-1',
                title: 'Week 1: Node.js Basics',
                lessons: [
                    { id: 'fs-l1', title: 'Introduction to Node.js', theory: 'Learn Node.js fundamentals.', practical: 'Create an HTTP server.' },
                    { id: 'fs-l2', title: 'NPM & Packages', theory: 'Master package management.', practical: 'Build a CLI tool.' }
                ]
            }
        ]
    },
    {
        id: 'ai-prompt-weekly',
        title: 'AI Prompt Engineering',
        description: 'Master AI tools and prompt engineering to 10x your productivity and income.',
        price: 'KES 400/week',
        duration: '4 Weeks',
        isFree: false,
        category: 'matrix',
        weeks: [
            {
                id: 'ai-week-1',
                title: 'Week 1: AI Fundamentals',
                lessons: [
                    { id: 'ai-l1', title: 'Understanding AI', theory: 'Learn about AI and LLMs.', practical: 'Experiment with ChatGPT.' },
                    { id: 'ai-l2', title: 'Prompt Engineering', theory: 'Master prompt writing.', practical: 'Create a prompt library.' }
                ]
            }
        ]
    },
    {
        id: 'digital-monetization',
        title: 'Digital Monetization Blueprint',
        description: 'Learn how to make money online through content, freelancing, and digital products.',
        price: 'KES 500/week',
        duration: '4 Weeks',
        isFree: false,
        category: 'matrix',
        weeks: [
            {
                id: 'dm-week-1',
                title: 'Week 1: Finding Your Niche',
                lessons: [
                    { id: 'dm-l1', title: 'Profitable Niche', theory: 'Discover your niche.', practical: 'Research 5 potential niches.' },
                    { id: 'dm-l2', title: 'Personal Branding', theory: 'Build your brand.', practical: 'Create brand package.' }
                ]
            }
        ]
    }
];

// Navigation Functions
function showSection(sectionId) {
    const sections = document.querySelectorAll('.section');
    sections.forEach(section => section.classList.remove('active'));
    
    const targetSection = document.getElementById(sectionId);
    if (targetSection) {
        targetSection.classList.add('active');
        window.scrollTo(0, 0);
    }
    
    // Initialize section content
    if (sectionId === 'courses') {
        loadCoursesPage();
    } else if (sectionId === 'dashboard') {
        loadDashboard();
    }
}

function toggleMobileMenu() {
    const mobileMenu = document.getElementById('mobileMenu');
    mobileMenu.classList.toggle('active');
}

// Course Functions
function getCourseById(id) {
    return courses.find(course => course.id === id);
}

function showCourse(courseId) {
    const course = getCourseById(courseId);
    if (!course) return;
    
    showSection('courseView');
    loadCourseView(course);
}

function loadCoursesPage() {
    const webCourses = courses.filter(c => c.category === 'web');
    const fullstackCourses = courses.filter(c => c.category === 'fullstack');
    const matrixCourses = courses.filter(c => c.category === 'matrix');
    
    renderCourseGrid('webCourses', webCourses);
    renderCourseGrid('fullstackCourses', fullstackCourses);
    renderCourseGrid('matrixCourses', matrixCourses);
}

function renderCourseGrid(containerId, courseList) {
    const container = document.getElementById(containerId);
    if (!container) return;
    
    container.innerHTML = courseList.map(course => `
        <div class="card" onclick="showCourse('${course.id}')">
            <div class="card-header">
                <span class="card-badge">${course.isFree ? 'FREE' : 'PAID'}</span>
                <span style="color: var(--grey-tan); font-size: 0.9rem;">
                    ${course.duration}
                </span>
            </div>
            <h3 class="card-title">${course.title}</h3>
            <p class="card-description">${course.description}</p>
            <div style="display: flex; justify-content: space-between; align-items: center; margin-top: 1rem;">
                <div class="card-price">${course.price}</div>
                <div style="color: var(--orange-primary); font-size: 0.9rem;">Start →</div>
            </div>
        </div>
    `).join('');
}

// Dashboard Functions
function loadDashboard() {
    const progress = getAllProgress();
    const activeCourses = Object.keys(progress).length;
    const completedLessons = Object.values(progress).reduce((sum, p) => sum + p.completedLessons.length, 0);
    const weekStreak = Math.floor(completedLessons / 7);
    
    document.getElementById('activeCourses').textContent = activeCourses;
    document.getElementById('completedLessons').textContent = completedLessons;
    document.getElementById('weekStreak').textContent = weekStreak;
    
    // Render active courses
    const activeCoursesList = document.getElementById('activeCoursesList');
    if (activeCourses > 0) {
        activeCoursesList.innerHTML = Object.entries(progress).map(([courseId, progressData]) => {
            const course = getCourseById(courseId);
            if (!course) return '';
            
            const totalLessons = course.weeks.reduce((sum, week) => sum + week.lessons.length, 0);
            const completionPercent = Math.round((progressData.completedLessons.length / totalLessons) * 100);
            
            return `
                <div class="card" onclick="showCourse('${courseId}')">
                    <div class="card-header">
                        <span class="card-badge" style="background-color: rgba(255, 107, 53, 0.2);">IN PROGRESS</span>
                        <span style="color: var(--grey-tan);">${completionPercent}%</span>
                    </div>
                    <h3 class="card-title">${course.title}</h3>
                    <p class="card-description">${course.description}</p>
                    <div class="progress-container">
                        <div class="progress-bar" style="width: ${completionPercent}%;"></div>
                    </div>
                    <div style="display: flex; justify-content: space-between; align-items: center; margin-top: 1rem; font-size: 0.85rem;">
                        <span style="color: var(--grey-tan);">${progressData.completedLessons.length} / ${totalLessons} lessons</span>
                        <span style="color: var(--orange-primary);">Continue →</span>
                    </div>
                </div>
            `;
        }).join('');
    } else {
        activeCoursesList.innerHTML = `
            <div style="grid-column: 1 / -1; text-align: center; padding: 3rem; background: rgba(255, 107, 53, 0.05); border: 1px solid rgba(255, 107, 53, 0.2); border-radius: 1rem;">
                <h3 style="color: var(--grey-tan); margin-bottom: 1rem;">No Active Courses Yet</h3>
                <p style="color: var(--grey-tan); margin-bottom: 1.5rem;">Start your learning journey today!</p>
                <button class="btn-primary" onclick="showSection('courses')">Browse Courses</button>
            </div>
        `;
    }
    
    // Render all courses
    const allCoursesList = document.getElementById('allCoursesList');
    allCoursesList.innerHTML = courses.map(course => {
        const isActive = progress[course.id] !== undefined;
        return `
            <div class="card" onclick="showCourse('${course.id}')">
                <div class="card-header">
                    <span class="card-badge">${course.isFree ? 'FREE' : isActive ? 'IN PROGRESS' : course.price}</span>
                    <span style="color: var(--grey-tan); font-size: 0.85rem;">${course.duration}</span>
                </div>
                <h3 class="card-title">${course.title}</h3>
                <p class="card-description">${course.description}</p>
                <div style="color: var(--orange-primary); margin-top: 1rem;">${isActive ? 'Continue' : 'Start'} Learning →</div>
            </div>
        `;
    }).join('');
}

// Course View Functions
let currentCourse = null;
let currentLesson = null;

function loadCourseView(course) {
    currentCourse = course;
    
    // Set header info
    document.getElementById('currentCourseName').textContent = course.title;
    document.getElementById('courseTitle').textContent = course.title;
    document.getElementById('courseDescription').textContent = course.description;
    document.getElementById('coursePrice').textContent = course.price;
    
    const totalLessons = course.weeks.reduce((sum, week) => sum + week.lessons.length, 0);
    document.getElementById('courseWeeks').textContent = `${course.weeks.length} ${course.isFree ? 'Topics' : 'Weeks'}`;
    document.getElementById('courseLessons').textContent = `${totalLessons} Lessons`;
    
    // Calculate progress
    const progress = getCourseProgress(course.id);
    const completionPercent = Math.round((progress.completedLessons.length / totalLessons) * 100);
    document.getElementById('courseProgress').textContent = `${completionPercent}%`;
    document.getElementById('courseProgressBar').style.width = `${completionPercent}%`;
    
    // Render curriculum
    renderCurriculum(course, progress);
    
    // Show payment box for paid courses
    const paymentBox = document.getElementById('paymentBox');
    if (!course.isFree) {
        paymentBox.classList.remove('hidden');
        document.getElementById('paymentPrice').textContent = course.price;
    } else {
        paymentBox.classList.add('hidden');
    }
    
    // Auto-select first lesson
    if (course.weeks[0]?.lessons[0]) {
        selectLesson(course.weeks[0].id, course.weeks[0].lessons[0].id);
    }
}

function renderCurriculum(course, progress) {
    const curriculum = document.getElementById('courseCurriculum');
    curriculum.innerHTML = course.weeks.map((week, weekIndex) => {
        const weekCompleted = week.lessons.every(l => progress.completedLessons.includes(l.id));
        const isLocked = !course.isFree && weekIndex > 0;
        
        return `
            <div class="week-item">
                <div class="week-header" onclick="toggleWeek('${week.id}')">
                    <div style="flex: 1;">
                        <div style="display: flex; align-items: center; gap: 0.5rem; margin-bottom: 0.25rem;">
                            ${weekCompleted ? '✓' : isLocked ? '🔒' : '○'}
                            <span style="font-size: 0.9rem;">${week.title}</span>
                        </div>
                        <div style="font-size: 0.75rem; color: var(--grey-tan);">
                            ${week.lessons.filter(l => progress.completedLessons.includes(l.id)).length} / ${week.lessons.length} lessons
                        </div>
                    </div>
                    <span id="chevron-${week.id}">▼</span>
                </div>
                <div class="week-lessons" id="week-${week.id}">
                    ${week.lessons.map(lesson => {
                        const isCompleted = progress.completedLessons.includes(lesson.id);
                        return `
                            <div class="lesson-item" onclick="${isLocked ? '' : `selectLesson('${week.id}', '${lesson.id}')`}" ${isLocked ? 'style="opacity: 0.5; cursor: not-allowed;"' : ''}>
                                <span>${isCompleted ? '✓' : isLocked ? '🔒' : '▶'}</span>
                                <span style="font-size: 0.9rem;">${lesson.title}</span>
                            </div>
                        `;
                    }).join('')}
                    ${week.project ? `
                        <div style="padding: 0.75rem 1rem 0.75rem 3rem; background-color: rgba(147, 51, 234, 0.1); color: var(--orange-secondary); font-size: 0.85rem; border-top: 1px solid var(--medium-grey);">
                            📁 Project: ${week.project.substring(0, 50)}...
                        </div>
                    ` : ''}
                </div>
            </div>
        `;
    }).join('');
}

function toggleWeek(weekId) {
    const weekLessons = document.getElementById(`week-${weekId}`);
    const chevron = document.getElementById(`chevron-${weekId}`);
    
    if (weekLessons.classList.contains('active')) {
        weekLessons.classList.remove('active');
        chevron.textContent = '▼';
    } else {
        weekLessons.classList.add('active');
        chevron.textContent = '▲';
    }
}

function selectLesson(weekId, lessonId) {
    if (!currentCourse) return;
    
    const week = currentCourse.weeks.find(w => w.id === weekId);
    const lesson = week?.lessons.find(l => l.id === lessonId);
    
    if (!lesson) return;
    
    currentLesson = { weekId, lessonId, lesson, week };
    
    // Update active state
    document.querySelectorAll('.lesson-item').forEach(item => {
        item.classList.remove('active');
    });
    event?.target?.closest('.lesson-item')?.classList.add('active');
    
    // Render lesson content
    renderLessonContent(lesson, week);
}

function renderLessonContent(lesson, week) {
    const progress = getCourseProgress(currentCourse.id);
    const isCompleted = progress.completedLessons.includes(lesson.id);
    
    const lessonContent = document.getElementById('lessonContent');
    lessonContent.innerHTML = `
        <div style="margin-bottom: 1.5rem;">
            <div style="font-size: 0.85rem; color: var(--grey-tan); margin-bottom: 0.5rem;">${week.title}</div>
            <h2 style="font-size: 2rem; color: var(--orange-primary); margin-bottom: 1rem;">${lesson.title}</h2>
            
            <button class="btn-${isCompleted ? 'secondary' : 'primary'}" onclick="toggleLessonComplete('${lesson.id}')" style="display: inline-flex; align-items: center; gap: 0.5rem;">
                ${isCompleted ? '✓' : '○'} ${isCompleted ? 'Completed' : 'Mark as Complete'}
            </button>
        </div>

        <div class="lesson-section">
            <h3>
                <svg class="icon" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M18,2H12V9L9.5,7.5L7,9V2H6A2,2 0 0,0 4,4V20A2,2 0 0,0 6,22H18A2,2 0 0,0 20,20V4A2,2 0 0,0 18,2Z"/>
                </svg>
                Theory
            </h3>
            <div class="content-box">${lesson.theory}</div>
        </div>

        <div class="lesson-section">
            <h3>
                <svg class="icon" viewBox="0 0 24 24" fill="currentColor" style="color: #a855f7;">
                    <path d="M12,2A10,10 0 0,1 22,12A10,10 0 0,1 12,22A10,10 0 0,1 2,12A10,10 0 0,1 12,2M12,4A8,8 0 0,0 4,12A8,8 0 0,0 12,20A8,8 0 0,0 20,12A8,8 0 0,0 12,4M11,16.5L18,12L11,7.5V16.5Z"/>
                </svg>
                Practical Exercise
            </h3>
            <div class="content-box" style="background-color: rgba(147, 51, 234, 0.05); border-color: rgba(147, 51, 234, 0.2);">${lesson.practical}</div>
        </div>

        ${week.project && week.lessons[week.lessons.length - 1].id === lesson.id ? `
            <div class="lesson-section">
                <h3>
                    <svg class="icon" viewBox="0 0 24 24" fill="currentColor" style="color: #10b981;">
                        <path d="M20,12A8,8 0 0,0 12,4A8,8 0 0,0 4,12A8,8 0 0,0 12,20A8,8 0 0,0 20,12M22,12A10,10 0 0,1 12,22A10,10 0 0,1 2,12A10,10 0 0,1 12,2A10,10 0 0,1 22,12M15.5,8C16.3,8 17,8.7 17,9.5C17,10.3 16.3,11 15.5,11C14.7,11 14,10.3 14,9.5C14,8.7 14.7,8 15.5,8M10,9.5C10,10.3 9.3,11 8.5,11C7.7,11 7,10.3 7,9.5C7,8.7 7.7,8 8.5,8C9.3,8 10,8.7 10,9.5M12,14C13.75,14 15.29,14.72 16.19,15.81L14.77,17.23C14.32,16.5 13.25,16 12,16C10.75,16 9.68,16.5 9.23,17.23L7.81,15.81C8.71,14.72 10.25,14 12,14Z"/>
                    </svg>
                    Week Project
                </h3>
                <div class="content-box" style="background-color: rgba(16, 185, 129, 0.05); border-color: rgba(16, 185, 129, 0.2);">${week.project}</div>
            </div>
        ` : ''}
    `;
}

function toggleLessonComplete(lessonId) {
    if (!currentCourse) return;
    
    const progress = getCourseProgress(currentCourse.id);
    const index = progress.completedLessons.indexOf(lessonId);
    
    if (index > -1) {
        progress.completedLessons.splice(index, 1);
    } else {
        progress.completedLessons.push(lessonId);
    }
    
    saveCourseProgress(currentCourse.id, progress);
    
    // Reload course view to update progress
    loadCourseView(currentCourse);
    
    // Re-select current lesson
    if (currentLesson) {
        selectLesson(currentLesson.weekId, currentLesson.lessonId);
    }
}

// LocalStorage Functions
function getCourseProgress(courseId) {
    const key = `course_progress_${courseId}`;
    const saved = localStorage.getItem(key);
    return saved ? JSON.parse(saved) : {
        courseId: courseId,
        completedLessons: [],
        lastAccessed: new Date().toISOString()
    };
}

function saveCourseProgress(courseId, progress) {
    const key = `course_progress_${courseId}`;
    progress.lastAccessed = new Date().toISOString();
    localStorage.setItem(key, JSON.stringify(progress));
}

function getAllProgress() {
    const progress = {};
    courses.forEach(course => {
        const courseProgress = getCourseProgress(course.id);
        if (courseProgress.completedLessons.length > 0) {
            progress[course.id] = courseProgress;
        }
    });
    return progress;
}

// PWA Service Worker Registration
if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
        navigator.serviceWorker.register('/sw.js')
            .then(registration => {
                console.log('Service Worker registered successfully:', registration);
            })
            .catch(err => {
                console.log('Service Worker registration failed:', err);
            });
    });
}

// PWA Install Prompt
let deferredPrompt;
window.addEventListener('beforeinstallprompt', (e) => {
    // Prevent the mini-infobar from appearing on mobile
    e.preventDefault();
    // Stash the event for later use
    deferredPrompt = e;
    // Show install button if needed
    console.log('PWA install prompt is ready');
});

// Initialize
window.addEventListener('DOMContentLoaded', () => {
    // Show home section by default
    showSection('home');
});
