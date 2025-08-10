function odliczanie()
{
    var dzisiaj = new Date(); // Pobranie aktualnej daty i czasu

    var dzien = dzisiaj.getDate(); // Dzień miesiąca
    if (dzien < 10) {
        dzien = "0" + dzien; // Dodanie zera przed dniem, jeśli jest jednocyfrowy
    }
    var miesiac = dzisiaj.getMonth() + 1; // Miesiąc
    if (miesiac < 10) {
        miesiac = "0" + miesiac; // Dodanie zera przed miesiącem, jeśli jest jednocyfrowy
    }
    var rok = dzisiaj.getFullYear(); // Rok
    if (rok < 10) {
        rok = "0" + rok; // Dodanie zera przed rokiem, jeśli jest jednocyfrowy
    }

    var godzina = dzisiaj.getHours(); // Godzina
    if (godzina < 10) {
        godzina = "0" + godzina; // Dodanie zera przed godziną, jeśli jest jednocyfrowa
    }
    var minuta = dzisiaj.getMinutes(); // Minuta
    if (minuta < 10) {
        minuta = "0" + minuta; // Dodanie zera przed minutą, jeśli jest jednocyfrowa
    }
    var sekunda = dzisiaj.getSeconds(); // Sekunda
    if (sekunda < 10) {
        sekunda = "0" + sekunda; // Dodanie zera przed sekundą, jeśli jest jednocyfrowa
    }

    document.getElementById("zegar").innerHTML = "Dzisiaj jest: " + dzien + "." + miesiac + "." + rok + " " + godzina + ":" + minuta +":" + sekunda;

    setTimeout("odliczanie()",1000); // Ustawienie interwału do aktualizacji zegara co sekundę
}