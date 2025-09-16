// const { createElement } = required("react");

document.addEventListener('DOMContentLoaded', function(){
    const toggle = document.querySelector('.dropdown-toggle');
    const dropdownMenu = document.querySelector('.drop-ul');

    toggle.addEventListener('click', function () {
        dropdownMenu.classList.toggle('show');
    });

    // Optional: close dropdown if clicked outside
    document.addEventListener('click', function (e) {
        if (!toggle.contains(e.target) && !dropdownMenu.contains(e.target)) {
            dropdownMenu.classList.remove('show');
        }
    });
});
// Toggle sidebar
document.getElementById("sidebar").onclick = function () {
    document.getElementById("sidebar-two").classList.toggle("open");
};
document.getElementById("sidebar-back").onclick = function () {
    document.getElementById("sidebar-two").classList.toggle("open");
};

document.querySelector(".submenu-toggle").onclick = function () {
    document.querySelector(".has-submenu").classList.toggle("open");
};


// clock-js 

function updateClock() {
    const clock = document.getElementById("clock");
    const now = new Date();

    let hours = now.getHours();
    const minutes = now.getMinutes();
    const seconds = now.getSeconds();

    const ampm = hours >= 12 ? "PM" : "AM";
    hours = hours % 12;
    hours = hours ? hours : 12;

    const strTime = [
        hours.toString().padStart(2, "0"),
        minutes.toString().padStart(2, "0"),
        seconds.toString().padStart(2, "0"),
    ].join(":");

    clock.textContent = `${strTime} ${ampm}`;
}

setInterval(updateClock, 1000);
updateClock();


const pydiv = document.querySelector('.py-card');
const jsdiv = document.querySelector('.js-card ');
const four = document.querySelector('.four-cards-section');
const git_heading = document.querySelector('.github-heading');
const git_note = document.querySelector('.github-notes');
const prodiv = document.querySelector('.project-list-one');

const observer = new IntersectionObserver((entries) => {
    if (entries[0].isIntersecting) {
        entries[0].target.classList.add("show");
    } else {
        entries[0].target.classList.remove("show");
    }
}, {});
observer.observe(pydiv);
observer.observe(jsdiv);
observer.observe(four);
observer.observe(git_heading);
observer.observe(git_note);
observer.observe(prodiv);


document.getElementById("contactForm").addEventListener("submit", function (e) {
    e.preventDefault();
    const btn = document.getElementById("sendBtn");
    const successMsg = document.getElementById("successMsg");

    btn.textContent = "Sending...";
    btn.disabled = true;

    // Simulate sending
    setTimeout(() => {
        btn.textContent = "Send Message";
        btn.disabled = false;
        successMsg.style.display = "block";
        this.reset();
    }, 2000);
});
