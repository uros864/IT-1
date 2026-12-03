const produkter = [
    {
        id: 1,
        navn: "Samsung S26",
        pris: 9999,
        bilde: "img/mobil/s26.png",
        antall:0
    },
    {
        id: 2,
        navn: "Samsung S26 Ultra",
        pris: 13999,
        bilde: "img/mobil/s26_ultra.png",
        antall:0
    },
    {
        id: 3,
        navn: "iPhone 17",
        pris: 10999,
        bilde: "img/mobil/iphone_17.png",
        antall:0
    },
    {
        id: 4,
        navn: "iPhone 17 Pro Max",
        pris: 14999,
        bilde: "img/mobil/iphone_17_pro_max.png",
        antall:0
    },
    {
        id: 5,
        navn: "Samsung A57",
        pris: 4999,
        bilde: "img/mobil/a57.png",
        antall:0
    },
    {
        id: 6,
        navn: "Xiaomi 17 Pro Max",
        pris: 12999,
        bilde: "img/mobil/xiaomi_17_pro_max.jpg",
        antall:0
    },
    {
        id: 7,
        navn: "Gaming Monitor",
        pris: 2999,
        bilde: "img/gaming/monitor.png",
        antall:0
    },
    {
        id: 8,
        navn: "Gaming mus",
        pris: 799,
        bilde: "img/gaming/razer_mus.webp",
        antall:0
    },
    {
        id: 9,
        navn: "Gaming Keyboard",
        pris: 999,
        bilde: "img/gaming/keyboard.webp",
        antall:0
    },
    {
        id: 10,
        navn: "Gaming Headsett",
        pris: 1199,
        bilde: "img/gaming/gaming_headsett.webp",
        antall:0
    },
    {
        id: 11,
        navn: "Gaming musmatte XL",
        pris: 399,
        bilde: "img/gaming/musmatte_xl.webp",
        antall:0
    },
    {
        id: 12,
        navn: "Nano lader 45W",
        pris: 499,
        bilde: "img/tilbehor/nano_lader.webp",
        antall:0
    },
    {
        id: 13,
        navn: "Anke rPowerbank 20,000mah",
        pris: 799,
        bilde: "img/tilbehor/anker_powerbank.avif",
        antall:0
    },
        {
        id: 14,
        navn: "Ugreen USB abel",
        pris: 399,
        bilde: "img/tilbehor/ugreen_usb_c_til_usb_c_kabel.avif",
        antall:0
    },
];

function visprodukter(parameter, liste) {
    liste.innerHTML = parameter.map(produkt => `
        <div class="produkt">
            <div class="produkt_bilde">
                <img src="${produkt.bilde}" alt="${produkt.navn}">
            </div>

            <h3>${produkt.navn}</h3>

            <h2>${produkt.pris} kr</h2>

            <button class="kjopKnapp" data-id="${produkt.id}">
                Legg til i handlekurv
            </button>
        </div>
    `).join("");
}

let populareMobiler = document.getElementById("populareMobiler");
let gamingProdukter = document.getElementById("gamingProdukter");
let tilbehorProdukter = document.getElementById("tilbehorProdukter");

let mobiler = produkter.filter(produkt => produkt.id <= 6 );
let gaming = produkter.filter(produkt => produkt.id > 6  && produkt.id <=11);
let tilbehor = produkter.filter(produkt => produkt.id > 11 );

visprodukter(mobiler, populareMobiler);
visprodukter(gaming, gamingProdukter);
visprodukter(tilbehor, tilbehorProdukter);



document.querySelectorAll(".produktListe").forEach(container => {

    container.addEventListener("wheel", function(event) {
        event.preventDefault();
        container.scrollLeft += event.deltaY * 3;
    }, { passive: false });

});

let handlekurv = [];

const lukkKurv = document.getElementById("lukkKurv");
const kurvPopup = document.getElementById("kurvPopup");
const kurvKnapp = document.getElementById("kurvKnapp");
const fjernKnapp = document.getElementById("fjernKnapp");
const liste = document.getElementById("kurvListe");



function visHandlekurv() {

    let total = 0;
    
    liste.innerHTML = "";

    for (let produkt of handlekurv) {

        total += produkt.pris*produkt.antall;

        liste.innerHTML += `
                <br>
                <p>
                    ${produkt.navn} - ${produkt.pris} kr
                    
                </p>
                
                <p>Antall:${produkt.antall}</p>
                <button class="fjernKnapp" data-id="${produkt.id}">
                    Fjern produkt
                </button>
           
        `;
    }

    document.getElementById("totalPris").textContent =
        "Totalt: " + total + " kr";

    document.getElementById("antallKurv").textContent =
        handlekurv.length;

    lagKnapper();
}


const knapper = document.querySelectorAll(".kjopKnapp");

knapper.forEach(knapp => {

    knapp.addEventListener("click", () => {

        let id = Number(knapp.dataset.id);

        let valgtProdukt = produkter.find(produkt => produkt.id === id);
        if (handlekurv.includes(valgtProdukt)) {
            valgtProdukt.antall +=1
        }
        else{
            handlekurv.push(valgtProdukt);
            valgtProdukt.antall =1
        }
        
        visHandlekurv();
        knapp.style.background="rgb(12, 163, 20)";
        knapp.textContent="I handlekurven"
        setTimeout(() => {
            knapp.style.background="rgb(44, 111, 211)";
            knapp.textContent="Legg til i handlekurv"
        },2500)
    
    });

});


function lagKnapper() {

    const fjernKnapper = document.querySelectorAll(".fjernKnapp");

    fjernKnapper.forEach(knapp => {

        knapp.addEventListener("click", () => {

            let id = Number(knapp.dataset.id);

            handlekurv = handlekurv.filter(produkt => produkt.id !== id);

            visHandlekurv();

        });

    });

}

fjernKnapp.addEventListener("click", () => {

    handlekurv = [];

    visHandlekurv();

});


kurvKnapp.addEventListener("click", () => {

    if (handlekurv.length > 0) {
        fjernKnapp.style.display = "flex";
    }
    else {
        fjernKnapp.style.display = "none";
    }

    visHandlekurv();

    kurvPopup.style.display = "flex";

});


lukkKurv.addEventListener("click", () => {

    kurvPopup.style.display = "none";

});
