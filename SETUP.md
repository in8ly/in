# The Price is Right - Quiz Site Setup

A fun interactive quiz site with a Price is Right theme to reveal a surprise ticket to The Price is Right in Regina, Canada!

## Setup Instructions

### 1. Add Your Images

Place your 16 images (1080x1080) in the `images/` folder with the following names:

- `intro.jpg` - Welcome/intro slide (click anywhere to start)
- `q1.jpg` - Question 1 image
- `q2.jpg` - Question 2 image
- `q3.jpg` - Question 3 image
- `q4.jpg` - Question 4 image
- `q5.jpg` - Question 5 image
- `reveal.jpg` - Final ticket reveal image

**Note:** You can use `.jpg`, `.png`, or any other image format. Just make sure to update the file extensions in `index.html` if you use a different format.

### 2. Configure Correct Answers

Open `script.js` and update the `correctAnswers` object at the top of the file:

```javascript
const correctAnswers = {
    q1: 2,  // Set to 1, 2, or 3
    q2: 1,  // Set to 1, 2, or 3
    q3: 3,  // Set to 1, 2, or 3
    q4: 2,  // Set to 1, 2, or 3
    q5: 1   // Set to 1, 2, or 3
};
```

Change each value to match the correct answer for each question.

### 3. Open the Site

Simply open `index.html` in a web browser to start the quiz!

## How It Works

1. **Intro Slide**: Displays the intro image. Click anywhere to start.
2. **Questions 1-5**: Each question shows an image with three answer buttons (1, 2, 3)
   - Click the correct answer to advance to the next question
   - Click a wrong answer and it will shake (you can try again)
3. **Reveal**: After answering all 5 questions correctly, the final ticket reveal appears!

## Features

- Bright, game-show themed design inspired by The Price is Right
- Smooth animations and transitions
- Wrong answer feedback (shake animation)
- Correct answer celebration (scale and color change)
- Responsive design that works on mobile and desktop
- Clean, simple navigation

## File Structure

```
/
├── index.html          # Main HTML structure
├── styles.css          # Price is Right themed styling
├── script.js           # Quiz logic and interactivity
├── images/            # Folder for your images
│   ├── intro.jpg
│   ├── q1.jpg
│   ├── q2.jpg
│   ├── q3.jpg
│   ├── q4.jpg
│   ├── q5.jpg
│   └── reveal.jpg
└── SETUP.md           # This file
```

## Customization

### Change Image File Types

If you're using PNG or other formats, update the file extensions in `index.html`:

```html
<img src="images/intro.png" alt="Welcome" class="slide-image">
```

### Modify Colors

Edit `styles.css` to change the color scheme. The main colors are:
- Background gradient: Gold (#FFD700) to Orange (#FFA500) to Red (#FF6347)
- Answer buttons: Red gradient with gold borders
- Correct answer: Green gradient
- Wrong answer: Gray gradient

### Add Sound Effects

You can add sound effects by including audio files and updating `script.js` to play them on correct/wrong answers.

## Enjoy!

Have fun revealing the surprise to your sister!
