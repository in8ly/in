// Configuration: Set the correct answer for each question (1, 2, or 3)
const correctAnswers = {
    q1: 2,  // Change this to the correct answer for question 1
    q2: 1,  // Change this to the correct answer for question 2
    q3: 3,  // Change this to the correct answer for question 3
    q4: 2,  // Change this to the correct answer for question 4
    q5: 1   // Change this to the correct answer for question 5
};

// Quiz flow
const flow = ['intro', 'q1', 'q2', 'q3', 'q4', 'q5', 'reveal'];
let currentSlideIndex = 0;

// Initialize the quiz
document.addEventListener('DOMContentLoaded', () => {
    setupEventListeners();
    showSlide(currentSlideIndex);
});

function setupEventListeners() {
    // Intro slide - click anywhere to start
    const introSlide = document.getElementById('intro');
    introSlide.addEventListener('click', () => {
        if (currentSlideIndex === 0) {
            nextSlide();
        }
    });

    // Question slides
    const questionSlides = document.querySelectorAll('#q1, #q2, #q3, #q4, #q5');
    questionSlides.forEach((slide) => {
        const buttons = slide.querySelectorAll('.answer-btn');
        buttons.forEach((button) => {
            button.addEventListener('click', (e) => handleAnswer(e, slide.id));
        });
    });

    // Reveal slide - final slide, no action needed
}

function handleAnswer(event, questionId) {
    const clickedButton = event.target;
    const selectedAnswer = parseInt(clickedButton.dataset.answer);
    const correctAnswer = correctAnswers[questionId];

    // Disable all buttons to prevent multiple clicks
    const allButtons = document.querySelectorAll(`#${questionId} .answer-btn`);
    allButtons.forEach(btn => btn.style.pointerEvents = 'none');

    if (selectedAnswer === correctAnswer) {
        // Correct answer
        clickedButton.classList.add('correct');

        // Move to next slide after animation
        setTimeout(() => {
            clickedButton.classList.remove('correct');
            allButtons.forEach(btn => btn.style.pointerEvents = 'auto');
            nextSlide();
        }, 1000);
    } else {
        // Wrong answer
        clickedButton.classList.add('wrong');

        // Re-enable buttons after shake animation
        setTimeout(() => {
            clickedButton.classList.remove('wrong');
            allButtons.forEach(btn => btn.style.pointerEvents = 'auto');
        }, 500);
    }
}

function showSlide(index) {
    const slides = document.querySelectorAll('.slide');
    slides.forEach((slide, i) => {
        if (i === index) {
            slide.classList.add('active');
        } else {
            slide.classList.remove('active');
        }
    });
}

function nextSlide() {
    if (currentSlideIndex < flow.length - 1) {
        currentSlideIndex++;
        showSlide(currentSlideIndex);
    }
}
