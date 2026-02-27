
const toggle = document.querySelector(".menu-toggle");
const menu = document.querySelector(".menu");

toggle.addEventListener("click", () => {
    menu.classList.toggle("active");
});

const words = [
    ".dev",
    ".build",
    ".optimize",
    ".secure",
    ".launch",
    ".grow"
];

const dynamicWord = document.getElementById("dynamic-word");

let index = 0;

function changeWord() {
    dynamicWord.classList.remove("fade-in");
    dynamicWord.classList.add("fade-out");

    setTimeout(() => {
        index = (index + 1) % words.length;
        dynamicWord.textContent = words[index];

        // Reiniciar animación correctamente
        dynamicWord.classList.remove("fade-out");
        void dynamicWord.offsetWidth; // 👈 fuerza reflow
        dynamicWord.classList.add("fade-in");

        // Color verde opcional
        if (words[index] === ".grow") {
            dynamicWord.classList.add("green");
        } else {
            dynamicWord.classList.remove("green");
        }

    }, 400);
}

setInterval(changeWord, 2500);

const today = new Date();
document.getElementById("year").textContent = today.getFullYear();

const hero = document.querySelector('.hero');

document.addEventListener('mousemove', (e) => {
    const x = (e.clientX / window.innerWidth - 0.5) * 20;
    const y = (e.clientY / window.innerHeight - 0.5) * 20;

    hero.style.backgroundPosition = `calc(50% + ${x}px) calc(50% + ${y}px)`;
});