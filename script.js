let dataPresensi = JSON.parse(localStorage.getItem("presensi")) || [];

function presensi() {
  const nama = document.getElementById("nama").value;
  const batas = document.getElementById("batasWaktu").value;

  if (!nama || !batas) {
    alert("Semua field harus diisi!");
    return;
  }

  const sekarang = new Date();
  const waktu = sekarang.toLocaleTimeString();

  const jamSekarang = sekarang.getHours().toString().padStart(2, '0') + ":" +
                      sekarang.getMinutes().toString().padStart(2, '0');

  let status = (jamSekarang <= batas) ? "Tepat Waktu" : "Terlambat";

  const data = { nama, waktu, status };

  dataPresensi.push(data);
  localStorage.setItem("presensi", JSON.stringify(dataPresensi));

  tampilkanData();
  document.getElementById("nama").value = "";
}

function tampilkanData() {
  const tabel = document.getElementById("tabelPresensi");
  tabel.innerHTML = "";

  dataPresensi.forEach(item => {
    let statusClass = item.status === "Tepat Waktu" 
      ? "status-tepat" 
      : "status-terlambat";

    tabel.innerHTML += `
      <tr>
        <td>${item.nama}</td>
        <td>${item.waktu}</td>
        <td class="${statusClass}">${item.status}</td>
      </tr>
    `;
  });
}

tampilkanData();