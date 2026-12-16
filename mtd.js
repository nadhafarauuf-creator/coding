function kelompok1() {
    window.location.href = "websitemtd.html"
}

function home() {
    window.location.href = "website_mtd.html"
}

function kuis() {
    window.location.href = "kuis.html"
}
function kalkulator(){
    window.location.href = "kalkulator.html"
}

let nomorSoal = 0;
let skor = 0;
let sudahDiperiksa = false;

let soal = [
    {
        pertanyaan: "Apa simbol konjungsi?",
        pilihan: ["∨", "∧", "→", "↔"],
        jawaban: 1
    },
    {
        pertanyaan: "Apa arti dari disjungsi?",
        pilihan: ["Dan", "Tidak", "Atau", "Jika maka"],
        jawaban: 2
    },
    {
        pertanyaan: "apa nilai negasi jika P bernilai Benar?",
        pilihan: ["Benar", "Salah", "Keduanya", "Tidak diketahui"],
        jawaban: 1
    },
    {
        pertanyaan: "apa nilai konjungsi jika hasil akhirnya bernilai Benar?",
        pilihan: ["p:B dan q:B", "p:S dan q:B", "p:B dan q:S", "p:S dan q:S"],
        jawaban: 0
    }
];

if (document.getElementById("nomor")) {
    tampilkanSoal();
}

function tampilkanSoal() {

    sudahDiperiksa = false;

    document.getElementById("nomor").innerHTML =
        "Soal nomor " + (nomorSoal + 1);

    document.getElementById("pertanyaan").innerHTML =
        soal[nomorSoal].pertanyaan;

    let pilihan = "";

    for (let i = 0; i < soal[nomorSoal].pilihan.length; i++) {
        pilihan += `
            <p>
                <input type="radio" name="jawaban" value="${i}">
                ${soal[nomorSoal].pilihan[i]}
            </p>
        `;
    }

    document.getElementById("pilihan").innerHTML = pilihan;

    document.getElementById("hasil").innerHTML = "";
}

function periksaJawaban() {

    if (sudahDiperiksa) {
        return;
    }

    let pilih = document.querySelector(
        'input[name="jawaban"]:checked'
    );

    if (pilih == null) {
        alert("Pilih jawaban terlebih dahulu!");
        return;
    }

    sudahDiperiksa = true;

    if (parseInt(pilih.value) == soal[nomorSoal].jawaban) {
        document.getElementById("hasil").innerHTML = "Jawaban Benar!";
        skor++;
    } else {
        document.getElementById("hasil").innerHTML = "Jawaban Salah!";
    }

    document.querySelectorAll('input[name="jawaban"]').forEach(input => {
        input.disabled = true;
    });
}

function soalBerikutnya() {

    if (!sudahDiperiksa) {
        alert("Periksa jawaban terlebih dahulu!");
        return;
    }

    if (nomorSoal < soal.length - 1) {
        nomorSoal++;
        tampilkanSoal();
    } else {
        document.querySelector(".container").innerHTML =
            "<h2>Kuis Selesai!</h2>" +
            "<h3>Skor Kamu: " + skor + " dari " + soal.length + "</h3>" +
            '<button id="ulangikuis" onclick="location.reload()">Ulangi Kuis</button>';
    }
}

let angka1, angka2, hasil;
let operator = "";

function tambah() {
    operator = "+";
}

function kurang() {
    operator = "-";
}

function bagi() {
    operator = "/";
}

function modulus() {
    operator = "%";
}

function kali() {
    operator = "*";
}

function hitung() {
    angka1 = parseFloat(document.getElementById("angka1").value);
    angka2 = parseFloat(document.getElementById("angka2").value);

    if (operator == "+") {
        hasil = angka1 + angka2;
    }
    else if (operator == "-") {
        hasil = angka1 - angka2;
    }
    else if (operator == "/") {
        hasil = angka1 / angka2;
    }
    else if (operator == "%") {
        hasil = angka1 % angka2;
    }
    else if (operator == "*") {
        hasil = angka1 * angka2;
    }

    document.getElementById("hasil").value = hasil;
}
function vidio(){
    window.location.href = "vidio-pembelajaran.html"
}
function contoh(){
    window.location.href = "contoh.html"
}
