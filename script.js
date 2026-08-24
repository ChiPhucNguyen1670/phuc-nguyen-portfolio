// ========================================
// ACTIVE NAVIGATION
// ========================================

const sections = document.querySelectorAll("section");
const navLinks = document.querySelectorAll("nav a");

function updateActiveNavigation() {

    let currentSection = "";

    sections.forEach(section => {

        const sectionTop = section.offsetTop - 120;
        const sectionHeight = section.offsetHeight;

        if (
            window.scrollY >= sectionTop &&
            window.scrollY < sectionTop + sectionHeight
        ) {
            currentSection = section.getAttribute("id");
        }

    });

    navLinks.forEach(link => {

        link.classList.remove("active");

        if (link.getAttribute("href") === `#${currentSection}`) {
            link.classList.add("active");
        }

    });

}

window.addEventListener("scroll", updateActiveNavigation);


// ========================================
// CURRENT YEAR
// ========================================

const currentYear = new Date().getFullYear();

const footer = document.querySelector("footer p");

if (footer) {
    footer.textContent = `© ${currentYear} Phuc Nguyen. All rights reserved.`;
}


// ========================================
// INITIALIZE
// ========================================

updateActiveNavigation();