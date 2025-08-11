// Responsive Navbar Toggle
const menuToggle = document.querySelector('.menu-toggle');
const navLinks = document.querySelector('.nav-links-mobile');

menuToggle.addEventListener('click', () => {
    navLinks.classList.toggle('active');
});
const stars = document.querySelectorAll('.star');
const ratingValueDisplay = document.getElementById('ratingValue');
const ratingInput = document.getElementById('ratingInput');

stars.forEach((star, idx) => {
    star.addEventListener('click', () => {
        // Remove active class from all stars
        stars.forEach(s => s.classList.remove('active'));

        // Add active class to the clicked star and all previous ones
        for (let i = 0; i <= idx; i++) {
            stars[i].classList.add('active');
        }

        // Update the rating value and display it
        const rating = star.getAttribute('data-value');
        ratingInput.value = rating;
        ratingValueDisplay.textContent = `Rating: ${rating} Star${rating > 1 ? 's' : ''}`;
    });
});