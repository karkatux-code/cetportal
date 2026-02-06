const adminPassword = prompt("Enter admin password:");

if (adminPassword !== "klwdfpruh42gs3jdfw2") {
    alert("Access denied");
    window.location.replace("index.html");
}

const list = document.getElementById("entries-list");
const entries = JSON.parse(localStorage.getItem("tournamentEntries")) || [];

if (entries.length === 0) {
    list.innerHTML = "<li>No tournament entries yet.</li>";
}

entries.forEach((entry, index) => {
    const li = document.createElement("li");
    li.textContent =
        `${index + 1}. Roblox: ${entry.roblox} | Discord: ${entry.discord} | Rank: ${entry.cusaRank}`;
    list.appendChild(li);
});