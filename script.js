function updateClock() {
    const now = new Date();
    const hours = now.getHours();
    const minutes = now.getMinutes();
    const seconds = now.getSeconds();

    // Convert to 12-hour format
    const hours12 = hours % 12 || 12;

    // Calculate angles
    const hourDeg = (hours12 * 30) + (minutes * 0.5);
    const minuteDeg = (minutes * 6) + (seconds * 0.1);
    const secondDeg = seconds * 6;

    // Rotate clock hands
    document.getElementById("hour").style.transform = `rotate(${90 + hourDeg}deg)`;
    document.getElementById("minute").style.transform = `rotate(${90 + minuteDeg}deg)`;
    document.getElementById("second").style.transform = `rotate(${90 + secondDeg}deg)`;

    // Update digital clock
    const formattedTime = `${String(hours).padStart(2, "0")}:${String(minutes).padStart(2, "0")}:${String(seconds).padStart(2, "0")}`;
    document.getElementById("digital-clock").textContent = formattedTime;
}

// Update clock every second
setInterval(updateClock, 1000);
updateClock();
