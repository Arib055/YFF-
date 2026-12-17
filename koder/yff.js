let navn = ["Julenisse", "Julemor", "Julealv", "Juletog", "Juleslede", "Snømann", "Juletre", "Pepperkakehus", "Julestrømpe"];
let pris = [989, 599, 499, 1499, 699, 399, 799, 1299, 399];
let bilder = ["julenisse", "julemor", "alv", "tog", "slede", "snøman", "juletre", "pepperkakehus", "julestrømpe"];

let kurv = [0, 0, 0, 0, 0, 0, 0, 0, 0];

if (localStorage.getItem("julekurv")) {
    kurv = JSON.parse(localStorage.getItem("julekurv"));
}

let id = new URLSearchParams(location.search).get("id");

function finn(id) {
    return document.getElementById(id);
}

// Viser produktet
if (finn("bilde") && navn[id]) {
    finn("bilde").src = "../bilder/" + bilder[id] + ".webp";
    finn("navn").innerText = navn[id] + " LEGO";
    finn("pris").innerText = pris[id] + " kr";
}

// Kjøper produktet
function kjopProdukt() {
    if (!navn[id]) return;
    endre(id, Number(finn("antall").value));
    alert("Lagt i handlekurven!");
}

// Endrer antall
function endre(i, n) {
    if (!kurv[i]) kurv[i] = 0;
    kurv[i] = kurv[i] + n;
    if (kurv[i] < 0) kurv[i] = 0;
    visKurv();
}

// Viser handlekurven
function visKurv() {
    let total = 0;
    let antall = 0;
    let tekst = "";

    for (let i = 0; i < 9; i++) {
        let n = kurv[i] || 0;
        total = total + pris[i] * n;
        antall = antall + n;

        if (n > 0) {
            tekst += `<div class="kurvvare">
                <img src="../bilder/${bilder[i]}.webp">
                <div>
                    <h3>${navn[i]} LEGO</h3>
                    <p>${pris[i] * n} kr</p>
                    <button onclick="endre(${i},-1)">-</button>${n}

                    <button onclick="endre(${i},1)">+</button>
                    <button onclick="endre(${i},-${n})">Fjern</button>
                </div>
            </div>`;
        }
    }

    if (antall == 0) tekst = "Handlekurven er tom";

    if (finn("kurv")) finn("kurv").innerHTML = tekst;
    if (finn("total")) finn("total").innerText = total;
    if (finn("antallvarer")) finn("antallvarer").innerText = antall;

    localStorage.setItem("julekurv", JSON.stringify(kurv));
}

// Bestiller varene
function bestill() {
    if (finn("total").innerText == "0") {
        alert("Handlekurven er tom");
    } else {
        alert("Takk for bestillingen!");
        kurv = [0, 0, 0, 0, 0, 0, 0, 0, 0];
        visKurv();
    }
}

visKurv();