document.addEventListener("DOMContentLoaded", () => {
    const startBtn = document.getElementById("start-btn");
    const themeToggle = document.getElementById("theme-toggle");
    const checkboxes = document.querySelectorAll('.habit-tracker input[type="checkbox"]');
    const progressFill = document.getElementById("progress-fill");

    // Theme toggle
    if(localStorage.getItem("theme") === "dark") document.body.classList.add("dark");
    themeToggle.addEventListener("click", () => {
        document.body.classList.toggle("dark");
        localStorage.setItem("theme", document.body.classList.contains("dark") ? "dark" : "light");
    });

    // Start button scroll
    startBtn.addEventListener("click", () => window.location.href = "#workouts");

    // Habit tracker persistence
    checkboxes.forEach(box => {
        const habit = box.dataset.habit;
        if(localStorage.getItem(habit) === "true") box.checked = true;
        updateHabitStyle(box);
        box.addEventListener('change', () => {
            localStorage.setItem(habit, box.checked);
            updateHabitStyle(box);
            updateProgress();
        });
    });

    function updateHabitStyle(box){
        if(box.checked){
            box.parentElement.style.textDecoration = "line-through";
            box.parentElement.style.color = "#27ae60";
        } else {
            box.parentElement.style.textDecoration = "none";
            box.parentElement.style.color = "";
        }
    }

    function updateProgress(){
        const total = checkboxes.length;
        const checked = Array.from(checkboxes).filter(c => c.checked).length;
        progressFill.style.width = `${(checked/total)*100}%`;
    }

    updateProgress();

    // Swipeable workout cards
    const cardsContainer = document.getElementById("workout-cards");
    let isDown = false, startX, scrollLeft;
    cardsContainer.addEventListener("mousedown", (e)=>{
        isDown = true;
        cardsContainer.classList.add("active");
        startX = e.pageX - cardsContainer.offsetLeft;
        scrollLeft = cardsContainer.scrollLeft;
    });
    cardsContainer.addEventListener("mouseleave", () => isDown=false);
    cardsContainer.addEventListener("mouseup", () => isDown=false);
    cardsContainer.addEventListener("mousemove", (e)=>{
        if(!isDown) return;
        e.preventDefault();
        const x = e.pageX - cardsContainer.offsetLeft;
        const walk = (x - startX) * 2;
        cardsContainer.scrollLeft = scrollLeft - walk;
    });

    // Particles animation
    tsParticles.load("particles", {
        particles: {
            number: { value: 80 },
            color: { value: ["#ffffff","#1abc9c","#16a085"] },
            shape: { type: "circle" },
            opacity: { value: 0.3, random: true },
            size: { value: 3, random: true },
            move: { enable: true, speed: 1.5, direction: "none", random: true, outModes: "out" }
        },
        interactivity: {
            events: { onhover: { enable: true, mode: "repulse" } }
        },
        detectRetina: true
    });

    // Scroll-triggered animations
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if(entry.isIntersecting){
                entry.target.classList.add("show");
            }
        });
    }, { threshold: 0.2 });

    document.querySelectorAll('section, .card, .nutrition-list li, .habit-tracker label, .mindset-list li, .recovery-list li').forEach(el => {
        el.classList.add("animate");
        observer.observe(el);
    });

    // Hero animation
    const hero = document.querySelector(".hero");
    setTimeout(() => hero.classList.add("loaded"), 200);
});
