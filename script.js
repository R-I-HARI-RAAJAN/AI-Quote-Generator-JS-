// This is a working, reliable API for fetching random quotes.
// ZenQuotes API is used here.
const quoteUrl = "https://zenquotes.io/api/random";

const quoteEl = document.getElementById("quote");
const authorEl = document.getElementById("author");
const generateBtn = document.getElementById("generateBtn");

// Function to fetch and display a quote.
async function getQuote() {
    try {
        quoteEl.textContent = "Generating...";
        authorEl.textContent = "";

        // Fetch a random quote from the API.
        const response = await fetch(quoteUrl);
        
        // ZenQuotes returns an array containing a single object.
        const data = await response.json();

        // Check if the API returned a valid quote.
        if (Array.isArray(data) && data.length > 0) {
            const quoteData = data[0];
            
            // The JSON keys are 'q' for the quote and 'a' for the author.
            quoteEl.textContent = `"${quoteData.q}"`;
            authorEl.textContent = `- ${quoteData.a}`;
        } else {
            throw new Error("Invalid API response format.");
        }

    } catch (error) {
        console.error("Failed to fetch quote:", error);
        quoteEl.textContent = "Error: Could not generate a quote. Please try again later.";
        authorEl.textContent = "";
    }
}

// Attach the event listener to the button.
generateBtn.addEventListener("click", getQuote);

// Generate a quote on page load.
document.addEventListener("DOMContentLoaded", getQuote);