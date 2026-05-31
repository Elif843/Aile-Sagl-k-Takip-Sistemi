let toplam = 0;
let normal = 0;
let riskli = 0;
let obez = 0;

window.onload = function () {
    let kayitlar = JSON.parse(localStorage.getItem("kisiler")) || [];

    kayitlar.forEach(kisi => {
        listeyeEkle(kisi.isim, kisi.yas, kisi.kilo, kisi.boy, false);
    });

    toplam = kayitlar.length;
    guncelleSayac();
};

function ekle() {
    let isim = document.getElementById("isim").value;
    let yas = document.getElementById("yas").value;
    let kilo = document.getElementById("kilo").value;
    let boy = document.getElementById("boy").value;

    if (isim === "" || yas === "" || kilo === "" || boy === "") {
        alert("Lütfen tüm alanları doldurunuz!");
        return;
    }

    listeyeEkle(isim, yas, kilo, boy, true);

    document.getElementById("isim").value = "";
    document.getElementById("yas").value = "";
    document.getElementById("kilo").value = "";
    document.getElementById("boy").value = "";
}

function listeyeEkle(isim, yas, kilo, boy, kaydet) {

    let boyMetre = boy / 100;
    let vki = (kilo / (boyMetre * boyMetre)).toFixed(1);

    let durum = "";
    let oneri = "";
    let renk = "";

    if (vki < 18.5) {
        durum = "Zayıf ⚠️";
        oneri = "🍽️ Daha dengeli beslen.";
        renk = "lightblue";
        riskli++;
    } 
    else if (vki < 24.9) {
        durum = "Normal ✅";
        oneri = "🥗 Sağlıklı beslenmeye devam et.";
        renk = "lightgreen";
        normal++;
    } 
    else if (vki < 29.9) {
        durum = "Fazla Kilolu ⚠️";
        oneri = "🥦 Şeker ve fast food azalt.";
        renk = "orange";
        riskli++;
    } 
    else {
        durum = "Obezite 🚨";
        oneri = "🚨 Uzman desteği önerilir.";
        renk = "red";
        obez++;
    }

    let li = document.createElement("li");
    li.style.backgroundColor = renk;

    li.innerHTML = `
        👤 ${isim} | ${yas} yaş | ${boy} cm | ${kilo} kg <br>
        <b>VKİ: ${vki} (${durum})</b><br>
        <i>${oneri}</i>
        <button onclick="sil(this)">Sil</button>
    `;

    document.getElementById("liste").appendChild(li);

    if (kaydet) {
        let kayitlar = JSON.parse(localStorage.getItem("kisiler")) || [];
        kayitlar.push({ isim, yas, kilo, boy });
        localStorage.setItem("kisiler", JSON.stringify(kayitlar));

        toplam++;
        guncelleSayac();
    }
}

function sil(btn) {
    let li = btn.parentElement;
    let isim = li.innerText.split("|")[0].replace("👤", "").trim();

    li.remove();

    let kayitlar = JSON.parse(localStorage.getItem("kisiler")) || [];
    kayitlar = kayitlar.filter(k => k.isim !== isim);
    localStorage.setItem("kisiler", JSON.stringify(kayitlar));

    toplam--;
    guncelleSayac();
}
function guncelleSayac() {
    let eski = document.getElementById("sayac");
    if (eski) eski.remove();

    let div = document.createElement("div");
    div.id = "sayac";

    div.innerHTML = `
        📊 <b>İstatistik</b> |
        👥 ${toplam} |
        🟢 ${normal} |
        🟠 ${riskli} |
        🔴 ${obez}
    `;

    document.body.insertBefore(div, document.body.firstChild);
}

function ara() {
    let filtre = document.getElementById("arama").value.toLowerCase();
    let liste = document.getElementById("liste").getElementsByTagName("li");

    for (let i = 0; i < liste.length; i++) {
        let metin = liste[i].innerText.toLowerCase();

        if (metin.indexOf(filtre) > -1) {
            liste[i].style.display = "";
        } else {
            liste[i].style.display = "none";
        }
    }
}