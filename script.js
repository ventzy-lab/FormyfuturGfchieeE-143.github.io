function showLove() {
    const output = document.getElementById("output");
    output.innerHTML = ""

    let i = 1;

    let interval = setInterval(() => {
        if (i > 100) {
            clearInterval(interval);
            return;

        }
        let line = document.createElement("div");
        line.classList.add("fade");
        line.innerHTML = i + ".Mwahh😘😘😘😘";

        output.appendChild(line);
        output.scrollTop = output.scrollHeight;
        
        i++;
    }, 100); 
}

setInterval(() => {
    const heart = document.createElement("div");
    heart.classList.add("heart");
    heart.innerHTML = "💖";

    heart.style.left = Math.random() * 100 + "vw";
    heart.style.fontSize = (15 + Math.random() * 20) + "px";

    document.querySelector(".hearts").appendChild(heart);

    setTimeout(() => {
        heart.remove();     
    }, 5000);
}, 300);