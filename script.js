/* ==================================================
   FOR MY SISTER — WAGURI
   SCRIPT.JS — PART 1
   Page Navigation
================================================== */

"use strict";


/* ==================================================
   GET ALL PAGES
================================================== */

const pages =
    document.querySelectorAll(".page");


/* ==================================================
   GET NEXT BUTTONS
================================================== */

const nextButtons =
    document.querySelectorAll(".next-button");


/* ==================================================
   GET RESTART BUTTON
================================================== */

const restartButton =
    document.getElementById("restartButton");


/* ==================================================
   SHOW PAGE
================================================== */

function showPage(pageId) {

    pages.forEach(function(page) {

        page.classList.remove("active");

    });


    const targetPage =
        document.getElementById(pageId);


    if (!targetPage) {

        console.warn(
            "Page not found:",
            pageId
        );

        return;

    }


    targetPage.classList.add("active");


    window.scrollTo({

        top: 0,

        behavior: "smooth"

    });

}


/* ==================================================
   NEXT BUTTONS
================================================== */

nextButtons.forEach(function(button) {

    button.addEventListener(
        "click",
        function() {

            const nextPage =
                button.getAttribute("data-next");


            if (!nextPage) {

                return;

            }


            showPage(nextPage);

        }
    );

});


/* ==================================================
   RESTART BUTTON
================================================== */

if (restartButton) {

    restartButton.addEventListener(
        "click",
        function() {

            showPage("page1");

        }
    );

}


/* ==================================================
   INITIAL PAGE
================================================== */

pages.forEach(function(page) {

    page.classList.remove("active");

});


const firstPage =
    document.getElementById("page1");


if (firstPage) {

    firstPage.classList.add("active");

}


/* ==================================================
   BASIC CHECK
================================================== */

console.log(
    "For My Sister — Waguri | Part 1 loaded."
);
/* ==================================================
   FOR MY SISTER — WAGURI
   SCRIPT.JS — PART 2
   Stars + Floating Particles + Button Ripple
================================================== */


/* ==================================================
   BACKGROUND CONTAINERS
================================================== */

const starsContainer =
    document.getElementById("stars");

const particlesContainer =
    document.getElementById("particles");


/* ==================================================
   CREATE STAR
================================================== */

function createStar() {

    if (!starsContainer) {
        return;
    }


    const star =
        document.createElement("div");


    star.className =
        "star";


    star.style.left =
        Math.random() * 100 + "%";


    star.style.top =
        Math.random() * 100 + "%";


    star.style.animationDelay =
        Math.random() * 3 + "s";


    star.style.animationDuration =
        (2 + Math.random() * 3) + "s";


    starsContainer.appendChild(star);

}


/* ==================================================
   INITIAL STARS
================================================== */

for (
    let i = 0;
    i < 45;
    i++
) {

    createStar();

}


/* ==================================================
   CREATE FLOATING PARTICLE
================================================== */

function createParticle() {

    if (!particlesContainer) {
        return;
    }


    const particle =
        document.createElement("div");


    particle.className =
        "particle";


    particle.style.left =
        Math.random() * 100 + "%";


    particle.style.bottom =
        (-10 - Math.random() * 20) + "px";


    particle.style.animationDuration =
        (7 + Math.random() * 5) + "s";


    particle.style.animationDelay =
        Math.random() * 2 + "s";


    particlesContainer.appendChild(
        particle
    );


    setTimeout(function() {

        particle.remove();

    }, 15000);

}


/* ==================================================
   PARTICLE GENERATOR
================================================== */

setInterval(
    createParticle,
    900
);


/* ==================================================
   INITIAL PARTICLES
================================================== */

for (
    let i = 0;
    i < 12;
    i++
) {

    setTimeout(
        createParticle,
        i * 250
    );

}


/* ==================================================
   BUTTON RIPPLE EFFECT
================================================== */

nextButtons.forEach(function(button) {

    button.addEventListener(
        "click",
        function(event) {

            const ripple =
                document.createElement("span");


            ripple.className =
                "button-ripple";


            const rect =
                button.getBoundingClientRect();


            ripple.style.left =
                (event.clientX - rect.left) + "px";


            ripple.style.top =
                (event.clientY - rect.top) + "px";


            button.appendChild(
                ripple
            );


            setTimeout(function() {

                ripple.remove();

            }, 700);

        }
    );

});


/* ==================================================
   RESTART BUTTON RIPPLE
================================================== */

if (restartButton) {

    restartButton.addEventListener(
        "click",
        function(event) {

            const ripple =
                document.createElement("span");


            ripple.className =
                "button-ripple";


            const rect =
                restartButton.getBoundingClientRect();


            ripple.style.left =
                (event.clientX - rect.left) + "px";


            ripple.style.top =
                (event.clientY - rect.top) + "px";


            restartButton.appendChild(
                ripple
            );


            setTimeout(function() {

                ripple.remove();

            }, 700);

        }
    );

}


/* ==================================================
   CHECK
================================================== */

console.log(
    "Waguri website — stars and particles loaded."
);
/* ==================================================
   FOR MY SISTER — WAGURI
   SCRIPT.JS — PART 3 FINAL
   Final Effects + Performance
================================================== */


/* ==================================================
   FINAL PAGE EFFECT
================================================== */

function finalPageEffect() {

    if (!starsContainer) {
        return;
    }

    for (
        let i = 0;
        i < 18;
        i++
    ) {

        setTimeout(
            createStar,
            i * 120
        );

    }

}


/* ==================================================
   WATCH FOR ACTIVE PAGE
================================================== */

const pageObserver =
    new MutationObserver(
        function(mutations) {

            mutations.forEach(
                function(mutation) {

                    if (
                        mutation.type === "attributes" &&
                        mutation.attributeName === "class"
                    ) {

                        const currentPage =
                            mutation.target;


                        if (
                            currentPage.classList.contains("active") &&
                            currentPage.id === "page6"
                        ) {

                            finalPageEffect();

                        }

                    }

                }
            );

        }
    );


/* ==================================================
   OBSERVE ALL PAGES
================================================== */

pages.forEach(function(page) {

    pageObserver.observe(
        page,
        {
            attributes: true,
            attributeFilter: ["class"]
        }
    );

});


/* ==================================================
   PREVENT DOUBLE CLICK
================================================== */

let navigationLocked = false;


nextButtons.forEach(function(button) {

    button.addEventListener(
        "click",
        function(event) {

            if (navigationLocked) {

                event.preventDefault();

                return;

            }


            navigationLocked = true;


            setTimeout(
                function() {

                    navigationLocked = false;

                },
                450
            );

        }
    );

});


/* ==================================================
   SCREEN SIZE
================================================== */

let resizeTimer;


function updateScreenSize() {

    document.documentElement.style
        .setProperty(
            "--screen-width",
            window.innerWidth + "px"
        );

}


window.addEventListener(
    "resize",
    function() {

        clearTimeout(
            resizeTimer
        );


        resizeTimer =
            setTimeout(
                updateScreenSize,
                150
            );

    }
);


/* ==================================================
   INITIAL SCREEN SIZE
================================================== */

updateScreenSize();


/* ==================================================
   PARTICLE CLEANUP
================================================== */

setInterval(
    function() {

        if (!particlesContainer) {
            return;
        }


        const particles =
            particlesContainer.querySelectorAll(
                ".particle"
            );


        if (particles.length > 35) {

            for (
                let i = 0;
                i < particles.length - 35;
                i++
            ) {

                particles[i].remove();

            }

        }

    },
    5000
);


/* ==================================================
   PAGE LOAD
================================================== */

window.addEventListener(
    "load",
    function() {

        const activePage =
            document.querySelector(
                ".page.active"
            );


        if (!activePage) {

            const firstPage =
                document.getElementById(
                    "page1"
                );


            if (firstPage) {

                firstPage.classList.add(
                    "active"
                );

            }

        }


        console.log(
            "For My Sister — Waguri is ready."
        );

    }
);


/* ==================================================
   FINAL CHECK
================================================== */

console.log(
    "Script.js Part 3 loaded successfully."
);

console.log(
    "Website setup complete."
);