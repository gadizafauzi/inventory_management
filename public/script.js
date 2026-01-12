async function loadBarang() {
  const res = await fetch("/barang");
  const data = await res.json();

  document.getElementById("list").innerHTML = data.map(b => `
    <tr>
      <td>${b.nama_barang}</td>
      <td>${b.kategori}</td>
      <td>${b.stok}</td>
      <td>Rp ${b.harga}</td>
      <td>
        <button onclick="hapus(${b.id})" class="btn btn-danger btn-sm">
          Hapus
        </button>
        <button onclick="edit(${b.id})" class="btn btn-primary btn-sm">
          Edit
        </button>
      </td>
    </tr>
  `).join("");
}

async function tambahBarang() {
  const nama_barang = document.getElementById("nama_barang").value;
  const kategori = document.getElementById("kategori").value;
  const stok = document.getElementById("stok").value;
  const harga = document.getElementById("harga").value;

  await fetch("/barang", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ nama_barang, kategori, stok, harga })
  });

  alert("Barang berhasil ditambahkan");
  location.href = "index.html";
}

async function hapus(id) {
  await fetch(`/barang/${id}`, { method: "DELETE" });
  loadBarang();
}



if (document.getElementById("list")) loadBarang();


