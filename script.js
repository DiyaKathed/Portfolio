// TYPING EFFECT
const text = [
"Computer Engineering Student",
"AIML Enthusiast",
"Full Stack Learner",
"Problem Solver"
];

let i = 0, j = 0, isDeleting = false;
const typingElement = document.getElementById("typing");

function type() {
    if (!typingElement) return;

    let current = text[i];

    if (isDeleting) {
        typingElement.textContent = current.substring(0, j--);
    } else {
        typingElement.textContent = current.substring(0, j++);
    }

    if (!isDeleting && j === current.length) {
        isDeleting = true;
        setTimeout(type, 1000);
        return;
    }

    if (isDeleting && j === 0) {
        isDeleting = false;
        i = (i + 1) % text.length;
    }

    setTimeout(type, isDeleting ? 50 : 100);
}

type();

// THEME
const toggleBtn = document.getElementById("themeToggle");

toggleBtn.onclick = () => {
    document.body.classList.toggle("light");

    toggleBtn.textContent = document.body.classList.contains("light") ? "☀️" : "🌙";
};

// PARALLAX
document.addEventListener("mousemove", (e) => {
    const x = (e.clientX / window.innerWidth - 0.5) * 10;
    const y = (e.clientY / window.innerHeight - 0.5) * 10;

    const hero = document.querySelector(".hero");
    if(hero){
        hero.style.transform = `translate(${x}px, ${y}px)`;
    }
});

// COPY BUTTON
const copyBtn = document.getElementById("copyBtn");

if(copyBtn){
    copyBtn.addEventListener("click", () => {
        const code = document.getElementById("codeBlock").innerText;
        navigator.clipboard.writeText(code);

        copyBtn.textContent = "Copied!";
        setTimeout(() => copyBtn.textContent = "Copy", 1500);
    });
}