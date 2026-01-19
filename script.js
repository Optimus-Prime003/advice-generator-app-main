// API endpoint for advice
const API_URL = "https://api.adviceslip.com/advice";

// DOM elements
const adviceIdEl = document.getElementById("advice-id");
const adviceTextEl = document.getElementById("advice-text");
const diceBtn = document.getElementById("dice-btn");

// Fetch advice from API
async function fetchAdvice() {
    try {
        // Disable button during fetch
        diceBtn.disabled = true;
        adviceTextEl.textContent = "Loading advice...";

        const response = await fetch(API_URL);

        // Handle network or API errors
        if (!response.ok) {
            throw new Error(`API error: ${response.status}`);
        }

        const data = await response.json();

        // Update DOM with new advice
        adviceIdEl.textContent = data.slip.slip_id;
        adviceTextEl.textContent = `"${data.slip.advice}"`;

        // Re-enable button
        diceBtn.disabled = false;
    } catch (error) {
        console.error("Error fetching advice:", error);
        adviceTextEl.textContent = "Failed to load advice. Please try again.";
        diceBtn.disabled = false;
    }
}

// Event listeners
diceBtn.addEventListener("click", fetchAdvice);

// Load advice on page load
window.addEventListener("load", fetchAdvice);
