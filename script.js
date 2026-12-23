// ============================================================
// script.js — JavaScript for Brew & Bliss Coffee Shop
//
// JavaScript adds interactivity to the page.
// HTML is the structure, CSS is the look, and JavaScript
// is the behaviour. This file handles the button click.
// ============================================================


// We use document.getElementById() to find the HTML element
// with the id "greet-btn". This gives us a reference to the button.
var greetButton = document.getElementById("greet-btn");

// We also grab the paragraph where we'll display our message.
var greetingMessage = document.getElementById("greeting-message");


// addEventListener() tells the browser: "When this button is
// clicked, run the function I'm giving you."
greetButton.addEventListener("click", function () {

  // This is the function that runs every time the button is clicked.

  // We define a few possible messages in an array (a list of values).
  var messages = [
    "Thanks for visiting! Your coffee is brewing... ☕",
    "Hello, coffee lover! Welcome to Brew & Bliss! 😊",
    "Great choice stopping by. Life is better with coffee! 🌿",
    "Welcome! Hope you enjoy your stay. ☕"
  ];

  // Math.random() gives a random decimal number between 0 and 1.
  // Multiplying by messages.length (which is 4) gives a number between 0 and 4.
  // Math.floor() rounds it down to a whole number: 0, 1, 2, or 3.
  // This lets us pick a random message from the array.
  var randomIndex = Math.floor(Math.random() * messages.length);

  // We set the text content of the greeting paragraph to the chosen message.
  greetingMessage.textContent = messages[randomIndex];

});
