# Week 8 Assignment: Asynchronous Programming

## Frontend Mentor - Advice Generator App Solution

This is a solution to the [Advice generator app challenge on Frontend Mentor](https://www.frontendmentor.io/challenges/advice-generator-app-QdUG-13db). Frontend Mentor challenges help improve coding skills by building realistic projects.

## Table of Contents

- [Overview](#overview)
    - [The Challenge](#the-challenge)
    - [Screenshot](#screenshot)
    - [Links](#links)
- [My Process](#my-process)
    - [Built With](#built-with)
    - [What I Learned](#what-i-learned)
    - [Continued Development](#continued-development)
- [Author](#author)

## Overview

### The Challenge

Users should be able to:

- ✅ View the optimal layout for the app depending on their device's screen size
- ✅ See hover states for all interactive elements on the page
- ✅ Generate a new piece of advice by clicking the dice icon

### Screenshot

![Advice Generator App Screenshot](./images/screenshot.png)

### Links

- Live Site URL: [View Live Demo](https://optimus-prime003.github.io/advice-generator-app-main/)

## My Process

### Built With

- **Semantic HTML5 markup** - Structured content with meaningful elements (`<main>`, `<section>`, `<picture>`)
- **CSS custom properties** - Consistent color and typography management using CSS variables
- **Flexbox** - Responsive layout without grid complexity
- **Mobile-first workflow** - Started with mobile design and enhanced for larger screens
- **Fetch API** - Asynchronous API calls with error handling
- **Google Fonts** - Manrope font family for typography
- **Advice Slip API** - Third-party REST API for advice data

### Project Structure

```bash
advice-generator-app/
├── index.html          # Semantic HTML structure
├── styles.css          # Responsive styling
├── script.js           # API integration and interactivity
├── images/             # Icons and design assets
│   ├── favicon-32x32.png
│   ├── icon-dice.svg
│   ├── pattern-divider-mobile.svg
│   ├── pattern-divider-desktop.svg
│   ├── preview.jpg
│   └── screenshot.png
├── design/             # Reference designs
│    ├── active-states.jpg
│    ├── mobile-design.jpg
│    └── desktop-design.jpg
├── .gitignore          # Files & Folders NOT tracked by Git
│
└── README.md           # Project documentation
```

### What I Learned

#### 1. **Async/Await Pattern**

Implementing proper async/await with error handling for API calls:

```javascript
async function fetchAdvice() {
    try {
        diceBtn.disabled = true;
        const response = await fetch(API_URL);
        if (!response.ok) throw new Error(`API error: ${response.status}`);
        const data = await response.json();
        adviceIdEl.textContent = data.slip.slip_id;
        adviceTextEl.textContent = `"${data.slip.advice}"`;
    } catch (error) {
        console.error("Error fetching advice:", error);
        adviceTextEl.textContent = "Failed to load advice. Please try again.";
    }
}
```

#### 2. **Responsive Picture Element**

Using the `<picture>` element for responsive images:

```html
<picture class="divider">
    <source
        media="(min-width: 768px)"
        srcset="./images/pattern-divider-desktop.svg"
    />
    <img src="./images/pattern-divider-mobile.svg" alt="" />
</picture>
```

This allows serving different divider images for mobile vs. desktop without JavaScript.

#### 3. **CSS Custom Properties for Theming**

Managing a cohesive color palette with CSS variables:

```css
:root {
    --clr-primary-green: hsl(150, 100%, 66%);
    --clr-neutral-blue-950: hsl(218, 23%, 16%);
    --clr-primary-blue-200: hsl(193, 38%, 86%);
}
```

#### 4. **Button State Management**

Disabling the button during API calls to prevent duplicate requests:

```javascript
diceBtn.disabled = true;
// ... API call ...
diceBtn.disabled = false;
```

#### 5. **Hover Effects and Transitions**

Creating smooth, accessible interactions:

```css
.dice-button:hover {
    background-color: hsl(150, 100%, 80%);
    box-shadow: 0 15px 35px rgba(82, 255, 168, 0.6);
}
```

#### 6. **Mobile-First Responsive Design**

Writing base styles for mobile, then enhancing with media queries:

```css
/* Base mobile styles */
.advice-card {
    padding: 32px 24px;
}

/* Desktop enhancement */
@media (min-width: 768px) {
    .advice-card {
        padding: 48px;
    }
}
```

### Continued Development

Future improvements could include but not limited to:

- **Caching** - Store previously fetched advice to reduce API calls
- **Favorites Feature** - Allow users to save and view favorite advice
- **Dark Mode Toggle** - Add theme switching capability
- **Animations** - Enhance with CSS animations when advice appears
- **Accessibility** - Add ARIA labels and keyboard navigation enhancements
- **Loading Skeleton** - Implement skeleton screens while loading
- **Share Feature** - Allow users to share advice on social media
- **Progressive Web App** - Add service workers for offline support

## Author

- **GitHub** - [My GitHub Profile](https://github.com/Optimus-Prime003)

---

Built with ❤️ for the Frontend Mentor challenge powered by Techy Jaunt Academy (Frontend Developement)
