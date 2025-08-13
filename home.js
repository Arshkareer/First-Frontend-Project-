// Automatic Slider Functionality for Skill Enhancement Images
let currentIndex = 0;
const images = document.querySelectorAll('.slider img');
const totalImages = images.length;
let autoSlide;

// Function to show the next image in the slider
function showNextImage() {
    currentIndex = (currentIndex + 1) % totalImages;

    // Shift each image by the same amount based on the currentIndex
    images.forEach((img, index) => {
        img.style.transform = `translateX(-${currentIndex * 100}%)`;
    });
}

// Automatically switch images every 3 seconds
function startAutoSlide() {
    autoSlide = setInterval(showNextImage, 3000);
}

// Start the automatic sliding
startAutoSlide();

// Pause automatic sliding when the user hovers over the slider
document.querySelector('.slider').addEventListener('mouseover', () => {
    clearInterval(autoSlide);
});

// Resume automatic sliding when the user moves the cursor away from the slider
document.querySelector('.slider').addEventListener('mouseout', () => {
    startAutoSlide();
});

// Coding Image Hover Effect with Ease-Out Animation
const codingImage = document.querySelector('.animated-image');

codingImage.addEventListener('mouseover', () => {
    codingImage.style.transition = 'transform 0.5s ease-out';
    codingImage.style.transform = 'scale(1.1)';
});

codingImage.addEventListener('mouseout', () => {
    codingImage.style.transform = 'scale(1)';
});