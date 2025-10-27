document.addEventListener("DOMContentLoaded", function () {
  const card = document.getElementById("card");
  const closeBtn = document.getElementById("closeBtn");

  // Klik kartu untuk membalik
  card.addEventListener("click", function () {
    card.classList.toggle("flipped");
  });

  // Klik tombol tutup untuk menutup kartu
  closeBtn.addEventListener("click", function (event) {
    event.stopPropagation(); // Mencegah event bubbling
    card.classList.remove("flipped");
  });

  // Tambahkan balon animasi
  const balloonsContainer = document.createElement("div");
  balloonsContainer.className = "balloons";
  document.body.appendChild(balloonsContainer);

  for (let i = 0; i < 6; i++) {
    const balloon = document.createElement("div");
    balloon.className = "balloon";
    balloonsContainer.appendChild(balloon);
  }
});
