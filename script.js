
// Wait until the website is fully loaded
document.addEventListener("DOMContentLoaded", function () {

    // Smooth scrolling for navigation links
    const navigationLinks = document.querySelectorAll('.nav-links a');

    navigationLinks.forEach(function (link) {
        link.addEventListener('click', function (event) {
            const target = document.querySelector(link.getAttribute('href'));

            if (target) {
                event.preventDefault();
                target.scrollIntoView({
                    behavior: 'smooth'
                });
            }
        });
    });

    // Update footer year automatically
    const footer = document.querySelector('footer p');

    if (footer) {
        footer.innerHTML =
            '© ' + new Date().getFullYear() +
            ' Syed Mubarak SK. All Rights Reserved.';
    }

});
