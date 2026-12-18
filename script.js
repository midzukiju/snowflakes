const seconds = 0.5;


setInterval(spawnSnowflake, seconds * 1000);


function spawnSnowflake() {

    let snowflake = document.createElement('span');
    snowflake.innerText = "*";

    snowflake.style.left = Math.random() * window.innerWidth + 'px';

    const colors = ["white", "yellow"];
    snowflake.style.color = colors[Math.floor(Math.random() * colors.length)];
    snowflakesContainer.appendChild(snowflake);

    setTimeout(() => snowflake.remove(), 5000);
}