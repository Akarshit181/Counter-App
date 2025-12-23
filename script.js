// Initial counter value
let count = 0;

// Selecting elements
const countDisplay = document.getElementById("count");
const increaseBtn = document.getElementById("increase");
const decreaseBtn = document.getElementById("decrease");
const resetBtn = document.getElementById("reset");

// Increase button
increaseBtn.addEventListener("click", function () {
    count++;
    countDisplay.innerText = count;
});

// Decrease button
decreaseBtn.addEventListener("click", function () {
    count--;
    countDisplay.innerText = count;
});

// Reset button
resetBtn.addEventListener("click", function () {
    count = 0;
    countDisplay.innerText = count;
});
