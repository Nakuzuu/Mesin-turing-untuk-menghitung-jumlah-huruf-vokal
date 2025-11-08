function mulaiTuring() {
  const kata = document.getElementById("inputKata").value.toLowerCase();
  const tapeContainer = document.getElementById("tape");
  const head = document.getElementById("head");
  const hasil = document.getElementById("hasil");
  tapeContainer.innerHTML = "";
  hasil.innerText = "";

  if (kata.trim() === "") {
    hasil.innerText = "⚠️ Masukkan kata terlebih dahulu.";
    return;
  }

  // buat pita dari input
  const tape = kata.split("");
  tape.forEach(huruf => {
    const cell = document.createElement("div");
    cell.className = "tape-cell";
    cell.textContent = huruf;
    tapeContainer.appendChild(cell);
  });

  const cells = document.querySelectorAll(".tape-cell");
  let posisi = 0;
  let jumlahVokal = 0;

  // Tunggu 100ms agar DOM tape selesai di-render, lalu posisikan head di huruf pertama
  setTimeout(() => {
    if (cells.length > 0) {
      const firstCell = cells[0];
      const tapeRect = tapeContainer.getBoundingClientRect();
      const firstRect = firstCell.getBoundingClientRect();
      const offset = firstRect.left - tapeRect.left;
      head.style.transform = `translateX(${posisi * 58 + 20}px)`; // tambah offset 20px misalnya
    }
  }, 100);

  function langkah() {
    // reset warna aktif
    cells.forEach(c => c.classList.remove("active"));

    if (posisi < tape.length) {
      const huruf = tape[posisi];
      const cell = cells[posisi];
      cell.classList.add("active");

      // hitung posisi head berdasarkan posisi huruf sekarang
      const tapeRect = tapeContainer.getBoundingClientRect();
      const rect = cell.getBoundingClientRect();
      const offset = rect.left - tapeRect.left;

      head.style.transform = `translateX(${offset}px)`;

      // cek huruf vokal
      if ("aiueo".includes(huruf)) {
        cell.classList.add("vokal");
        jumlahVokal++;
      }

      posisi++;
      setTimeout(langkah, 800);
    } else {
      hasil.innerHTML = `✅ Mesin selesai membaca. Jumlah huruf vokal: <b>${jumlahVokal}</b>`;
    }
  }

  // Mulai setelah posisi awal di-set
  setTimeout(langkah, 600);
}