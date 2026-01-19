const floatingContainer = document.querySelector(".floating-numbers");
const fonts = ["Arial", "Verdana", "Courier New", "Georgia", "Impact"];
const colors = ["#FF00FF88", "#00FFFF88", "#FFFF0088", "#FF660088", "#00FF0088"];

function createFloatingNumber() {
    const num = document.createElement("div");
    num.innerText = Math.floor(Math.random() * 100);

    const size = Math.random() * 30 + 14;
    num.style.fontSize = size + "px";
    num.style.fontFamily = fonts[Math.floor(Math.random() * fonts.length)];
    num.style.color = colors[Math.floor(Math.random() * colors.length)];
    num.style.position = "absolute";
    num.style.left = Math.random() * window.innerWidth + "px";
    num.style.top = window.innerHeight + "px";
    num.style.opacity = Math.random() * 0.7 + 0.3;
    num.style.pointerEvents = "none";
    num.style.userSelect = "none";

    floatingContainer.appendChild(num);

    const speed = Math.random() * 1.5 + 0.5;

    function animate() {
        const top = parseFloat(num.style.top);
        if (top < -50) {
            floatingContainer.removeChild(num);
        } else {
            num.style.top = top - speed + "px";
            requestAnimationFrame(animate);
        }
    }

    animate();
}

// Generate multiple numbers at once in background
function generateNumbersBatch(count = 3) {
    for (let i = 0; i < count; i++) {
        createFloatingNumber();
    }
}

// Generate continuously every 200ms
setInterval(() => generateNumbersBatch(4), 400);
