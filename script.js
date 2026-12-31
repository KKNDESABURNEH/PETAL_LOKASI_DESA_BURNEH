
// Mengambil semua tombol lokasi
const lokasi = document.querySelectorAll(".item-peta");

// Memberikan efek ketika lokasi diklik
lokasi.forEach(function(item) {

    item.addEventListener("click", function() {

        console.log(
            "Pengunjung memilih lokasi: " +
            this.querySelector(".nama").textContent
        );

    });

});
