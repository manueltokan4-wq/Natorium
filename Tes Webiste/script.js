const tombol = document.getElementById("tombolSapa");
const pesan = document.getElementById("pesanSapaan");

tombol.addEventListener("click", function () {
    pesan.textContent = "Halo Han Sooyoung! Tombolnya sudah berfungsi!";
});
const tombolTema = document.getElementById("tombolTema");

if (tombolTema) {
    tombolTema.addEventListener("click", function () {
        document.body.classList.toggle("tema-gelap");
    });
}
