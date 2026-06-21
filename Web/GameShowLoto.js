document.addEventListener("DOMContentLoaded", function() {
    const cake = document.querySelector('.cake');
    const slices = cake.querySelectorAll('.slice');

    slices.forEach((slice, index) => {
        slice.innerHTML = index;
        slice.style.transform = `rotate(${index * 3.6}deg) skewY(30deg)`;
    });
});