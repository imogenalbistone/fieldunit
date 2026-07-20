document.addEventListener("DOMContentLoaded", () => {
    const mainNavLinks = document.querySelectorAll(".main-nav li a");
    const sideNavLinks = document.querySelectorAll(".side-nav a");
    const sections = document.querySelectorAll(".content-panel h2[id]");
    const headerHeight = document.querySelector("header").offsetHeight;

    // Function to set active link for both main and side navigation
    const setActiveLink = (currentSectionId) => {
        mainNavLinks.forEach(link => {
            link.classList.remove("active");
            if (link.getAttribute("href").includes(currentSectionId)) {
                link.classList.add("active");
            }
        });
        sideNavLinks.forEach(link => {
            link.classList.remove("active");
            if (link.getAttribute("href").includes(currentSectionId)) {
                link.classList.add("active");
            }
        });
    };

    // Smooth scrolling for side navigation links
    sideNavLinks.forEach(link => {
        link.addEventListener("click", function(e) {
            e.preventDefault();
            const targetId = this.getAttribute("href").substring(1);
            const targetElement = document.getElementById(targetId);
            if (targetElement) {
                window.scrollTo({
                    top: targetElement.offsetTop - headerHeight,
                    behavior: "smooth"
                });
                setActiveLink(targetId);
            }
        });
    });

    // Section highlighting on scroll for side navigation
    if (sections.length > 0) {
        window.addEventListener("scroll", () => {
            let current = "home"; // Default to home if no section is active

            sections.forEach(section => {
                const sectionTop = section.offsetTop - headerHeight - 50; // Add some offset
                const sectionHeight = section.offsetHeight;
                if (pageYOffset >= sectionTop && pageYOffset < sectionTop + sectionHeight) {
                    current = section.getAttribute("id");
                }
            });
            setActiveLink(current);
        });
    }

    // Constellation hover effect for side navigation (CSS handles most of it, but JS for dynamic mouse position if needed)
    sideNavLinks.forEach(link => {
        link.addEventListener("mousemove", function(e) {
            const rect = this.getBoundingClientRect();
            const x = e.clientX - rect.left; // x position within the element.
            const y = e.clientY - rect.top;  // y position within the element.
            this.style.setProperty("--x", x + "px");
            this.style.setProperty("--y", y + "px");
        });
    });

    // Set active link on initial load
    const currentPath = window.location.pathname.split("/").pop();
    if (currentPath === "" || currentPath === "index.html") {
        // For index.html, check if there's a hash in the URL for direct section linking
        if (window.location.hash) {
            setActiveLink(window.location.hash.substring(1));
        } else {
            setActiveLink("home");
        }
    } else if (currentPath.includes(".html")) {
        setActiveLink(currentPath.split(".")[0]);
    }
});
