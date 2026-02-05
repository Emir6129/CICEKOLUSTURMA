function createFlowers() {
    const input = document.getElementById("nameInput").value;
    const flowerArea = document.getElementById("flowerArea");

    flowerArea.innerHTML = "";

    if (!input) return;

    const letters = input.toLowerCase().replace(/[^a-z]/g, "");
    const total = letters.length;

    for (let i = 0; i < total; i++) {

        const letter = letters[i];

        const img = document.createElement("img");
        img.src = `./flowers/${letter}.png`;
        img.className = "flower-img";

        // 🔥 Çok daha sık buket
        const spread = 50;   // iyice daralttık
        const offset = (i - (total - 1) / 2) * (spread / total);
        const rotate = (i - (total - 1) / 2) * 6;

        // Buket tepe formu (ortası yukarıda)
        const heightOffset = -Math.abs(i - (total - 1) / 2) * 8;

        // Ortadaki daha büyük
        const scale = 1.2 - Math.abs(i - (total - 1) / 2) * 0.07;

        img.style.width = "95px";

        img.style.transform = `
            translateX(-50%)
            translateX(${offset}px)
            translateY(${heightOffset}px)
            rotate(${rotate}deg)
            scale(${scale})
        `;

        // Ortadakiler üstte dursun
        img.style.zIndex = 100 - Math.abs(i - (total - 1) / 2);

        flowerArea.appendChild(img);
    }

    // Kurdele
    const ribbon = document.createElement("div");
    ribbon.className = "ribbon";
    ribbon.innerText = letters.toUpperCase();

    flowerArea.appendChild(ribbon);
}
