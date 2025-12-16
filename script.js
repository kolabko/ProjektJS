// w niektórych miejscach dałem ci komentarze, możesz się na ich podstawie pouczyć tym gracjanem xd

const kategoria = document.getElementById("kategoria"); //-----------------------------------------------//
const wejscie = document.getElementById("wejscie");     //Tutaj masz const'y Pobieramy info z html po id //
const wyjscie = document.getElementById("wyjscie");     //np: jak masz id "kategoria" to to jest div blok//   Raczej ogarniesz 
const wartosc = document.getElementById("wartosc");     // czyli masz: dlugosc, wage, predkosc, konkuter //
const wynikBox = document.getElementById("wynik");      //-----------------------------------------------//
let historia = []; // tuti mamy zmienną histori obliczen/operacji jeden pies

const dane = { // i tuti tworzymy stałą dane i wypisalismy sobie wartosci do <option> z id kategoria ale class'a kontener to zobacz jak html wygląda
    dlugosc: {
        m: 1,
        km: 1000,
        cm: 0.01,
        mm: 0.001,
        mile: 1609.344,
        yard: 0.9144,
        foot: 0.3048,
        inch: 0.0254
    },
    waga: {
        kg: 1,
        g: 0.001,
        mg: 0.000001,
        t: 1000,
        lb: 0.45359237,
        oz: 0.0283495231
    },
    predkosc: {
        "m/s": 1,
        "km/h": 0.2777777778,
        "mp/h": 0.44704
    },
    konkuter: {
        bit: 0.125,
        B: 1,
        KB: 1000,
        MB: 1000000,
        GB: 1000000000,
        TB: 1000000000000,
        KiB: 1024,
        MiB: 1048576,
        GiB: 1073741824
    }
}; // tuti konczymy wypisywac dane ze stalej, te wartosci(cyferki) musialem się doinformować internetem, matma nie dla mnie...

function ustawJednostki() {
    const kat = kategoria.value; // to pobiera kategorie np: jak masz waga, dlugosc czaisz
    const j = dane[kat]; // a to pobiera nam te dane do kategori, jak masz dlugosc to to daje nam jakby ze w liscie mamy metry, kilometry itp

    wejscie.innerHTML = ""; // to mialo czyscic liste jednostek ale dziala bez tego XDDDD
    wyjscie.innerHTML = ""; //

    for (let klucz in j) {
        let o1 = document.createElement("option"); // to tworzy nam opcje do listy wejsciowej
        o1.value = klucz; // to ustawia nam wartosc w opcji czyli jak wczesniej daje nam np kg, g itp
        o1.textContent = klucz; // to daje nam tekst w opcjach
        wejscie.appendChild(o1); // a to dodaje opcje do listy ALE WEJSCIOWEJ // ogarnij sobie htmla zebys ogarnął ID i classy

        let o2 = document.createElement("option"); // tu mamy tak samo jak przy wejsciowej ale dla wyjsciowej nie chce mi sie rozpisywac
        o2.value = klucz;
        o2.textContent = klucz;
        wyjscie.appendChild(o2);
    }
}
// ta funckja przelicza wartosci np z kg na g 
function przelicz() {
    const kat = kategoria.value; // tuti pobiera kategorie jakąś np waga
    const ile = Number(wartosc.value); // i tu pobiera wartosc wpisana przez nas czaisz czyli to co my wpisalismy
    const z = wejscie.value; //tu mamy jednostke wejsciowa czyli z czego np z KG
    const na = wyjscie.value; // a tu mamy wyjsciowa czyli na co i moze byc na lb np

    // to powinno sprawdzac czy wpisalismy jaka kolwiek liczbe ale nie wiem czemu nie dziala :(
    if (isNaN(ile)) {
        wynikBox.textContent = "Łobuzie nie możesz obliczyć pustego pola xd"; // to powinno wypisywac tekst ktory masz pomiedzy "" ale no nie dziala nw czemu
        return; // jakby wyłącza/przerywa funkcje
    }

    const baza = dane[kat]; //to pobiera jakby obiekt jednostki dla kategori
    const wBazie = ile * baza[z]; //to nam przelicza wartosc jakiejs tam jednostki
    const koncowy = wBazie / baza[na]; //a to nam przelicza jakby z naszej na tą ktorą chcemy
    
    //to nam tworzy tekst z wynikiem jaki dostaliśmy czyli po prostu daje wynik
    const tekst = ile + " " + z + " = " + koncowy.toFixed(6) + " " + na;
    wynikBox.textContent = tekst;

    historia.unshift(tekst); //to nam daje jakby w historii wynik ktory dostalismy
    if (historia.length > 5) historia.pop(); // a to usuwa wynik z histori jesli bedzie wiecej niz 5 i usuwa ogolnie najstarszy

    wyswietlHistorie(); // TO WYWOLUJE FUNKCJE HISTORII!
    // tym sie nie przejmuj XDD to moje dzikie pomysły
    document.getElementById("wrapper-szpont").style.display = "flex";
    const gify = document.getElementById("gify");
    gify.style.display = "flex";

    // ale jakby pan pytal to to nam jakby odpowiada za to ze zdjecia sie kreca
    const imgs = gify.querySelectorAll("img");
    imgs.forEach(img => {
        img.classList.add("kreci-sie");
    });
}
// To jakby wyswietla historie przeliczen ktore byly to masz wyzej wytlumaczone jak to dziala
function wyswietlHistorie() {
    let html = "Historia Szpontu:<br>"; // jakby pan pytał br to nowa linia
    for (let h of historia) {
        html += h + "<br>";
    }
    wynikBox.innerHTML = wynikBox.textContent + "<br><br>" + html; //to wyswietla wynik i historie
}

kategoria.addEventListener("change", ustawJednostki); // to dziala tak ze jak zmienimy kategorie to jakby aktualizuje nam liste dla odpowiednich jednostek :D
document.getElementById("przelicz").addEventListener("click", przelicz); //a to dziala tak ze jesli nacisniesz przelicz to uruchamia funkcje i oblicza

ustawJednostki(); // to dziala w ten sposob ze po odswiezeniu strony automatycznie nam ustawia kategorie i jednostki, jakbym to usunal to by byla kategoria ale w liscie zadnych jednostek
