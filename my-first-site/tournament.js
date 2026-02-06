const tournamentForm = document.getElementById("tournament-form");

tournamentForm.addEventListener("submit", function (event) {
    event.preventDefault();

    const robloxUsername = document.getElementById("roblox-username").value;
    const discordID = document.getElementById("discord-id").value;
    const cusaRank = document.getElementById("cusa-rank").value;

    const entries = JSON.parse(localStorage.getItem("tournamentEntries")) || [];

    entries.push({
        roblox: robloxUsername,
        discord: discordID,
        cusaRank: cusaRank
    });

    localStorage.setItem("tournamentEntries", JSON.stringify(entries));

    alert("You have successfully registered for the tournament!");
    tournamentForm.reset();
});