function daysSince(specificDateString, elementId) {
    // Define the number of milliseconds in one day (24 hours * 60 minutes * 60 seconds * 1000 milliseconds)
    const oneDay = 1000 * 60 * 60 * 24;

    // Create Date objects for the specific date and the current date
    const startDate = new Date(specificDateString);
    const currentDate = new Date();

    // Use Date.UTC() to ignore the time component and timezone issues
    const startUTC = Date.UTC(startDate.getFullYear(), startDate.getMonth(), startDate.getDate());
    const currentUTC = Date.UTC(currentDate.getFullYear(), currentDate.getMonth(), currentDate.getDate());

    // Calculate the difference in milliseconds
    const differenceMs = Math.abs(currentUTC - startUTC);

    // Convert the difference to days and round to the nearest whole number
    const daysPassed = Math.round(differenceMs / oneDay);

    // Display the result on the webpage
    document.getElementById(elementId).textContent = daysPassed;
}

// Example usage:
// Call the function with your specific date string and the ID of the HTML element
// For this example, we use "2024-01-01" as the specific date and "days-counter" as the element ID
window.onload = function() {
    daysSince("2026-05-19", "Started-Talking");
    daysSince("2026-11-28", "Started-Dating");
    daysSince("2026-11-30", "OurFirstKiss");
    daysSince("2026-12-11", "FirstTimeGettingTheFreakOn");
    daysSince("2026-12-11", "Made-It-Pubic");
    daysSince("2026-12-12", "Made-Website");
};