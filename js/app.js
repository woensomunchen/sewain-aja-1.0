// Sewain Aja - logika aplikasi (data contoh, tanpa backend)

const data = {
  kendaraan: [
    { nama: 'Toyota Avanza Veloz', nopol: 'B 2891 SKR', kategori: 'Mobil SUV', status: 'In Use', penyewa: 'Rudi Hermawan', telp: '081298881234', odo: '42.500 km', servis: false, koordinat: '-6.2088, 106.8456', alamat: 'Jl. Sudirman No. 12, Jakarta' },
    { nama: 'Honda PCX 160 ABS', nopol: 'AB 4019 YK', kategori: 'Motor Matik', status: 'Ready', penyewa: 'Siti Aminah', telp: '085712349900', odo: '12.100 km', servis: false, koordinat: '-7.7956, 110.3695', alamat: 'Garasi Utama Malioboro' },
    { nama: 'Mitsubishi Xpander', nopol: 'H 9918 AZ', kategori: 'Mobil MPV', status: 'In Use', penyewa: 'Budi Santoso', telp: '081322114455', odo: '68.200 km', servis: true, koordinat: '-6.9667, 110.4167', alamat: 'Tol JORR KM 14' },
    { nama: 'Polygon Siskiu T7', nopol: 'SPD-002', kategori: 'Sepeda Gunung', status: 'In Use', penyewa: 'Ahmad Dani', telp: '081900112233', odo: '850 km', servis: false, koordinat: '-7.7500, 110.4000', alamat: 'Area Kaliurang' },
    { nama: 'Toyota HiAce Commuter', nopol: 'B 7001 TGA', kategori: 'Mini Bus', status: 'Maintenance', penyewa: '- (Bengkel)', telp: '-', odo: '105.000 km', servis: true, koordinat: '-6.2200, 106.8000', alamat: 'Bengkel Resmi Toyota' },
    { nama: 'Kawasaki ZX-25R', nopol: 'B 3344 SS', kategori: 'Motor Sport', status: 'In Use', penyewa: 'Fikri Haikal', telp: '081233445566', odo: '8.400 km', servis: false, koordinat: '-6.1754, 106.8272', alamat: 'Kawasan Monas' }
  ],
  barang: [
    { nama: 'iPhone 15 Pro Max 256GB', sku: 'ELEC-IP15-01', kategori: 'Elektronik / HP', stok: '2/5 Unit', tarif: 'Rp 250.000 / hari', denda: 'Rp 25.000 / jam', kondisi: 'Mulus (No Scratch)', penyewa: 'Andi Wijaya' },
    { nama: 'Tenda Dome Eiger 4 Orang', sku: 'CAMP-TND-04', kategori: 'Alat Hiking', stok: '8/10 Unit', tarif: 'Rp 60.000 / hari', denda: 'Rp 10.000 / jam', kondisi: 'Frame Bengkok Sedikit', penyewa: 'Doni Pratama' },
    { nama: 'Sony Alpha A7 IV + Lensa 24-70mm', sku: 'CAM-SONY-02', kategori: 'Kamera', stok: '0/3 Unit', tarif: 'Rp 450.000 / hari', denda: 'Rp 50.000 / jam', kondisi: 'Mulus', penyewa: 'Maya Putri' },
    { nama: 'Sepatu Trekking Salomon Size 42', sku: 'CAMP-SPT-42', kategori: 'Gear Outdoor', stok: '4/6 Unit', tarif: 'Rp 35.000 / hari', denda: 'Rp 5.000 / jam', kondisi: 'Sol Kotor', penyewa: 'Gading S' },
    { nama: 'Kostum Adat Jawa Solo Lengkap', sku: 'CST-JWA-01', kategori: 'Kostum', stok: '1/2 Unit', tarif: 'Rp 180.000 / hari', denda: 'Rp 20.000 / jam', kondisi: 'Kancing Lepas 1', penyewa: 'Rina Nose' }
  ],
  bangunan: [
    { nama: 'Kos Eksklusif Room 101', kategori: 'Kos Bulanan', penyewa: 'Bagas Pratama', telp: '081288776655', air: 'Lunas (Maret)', listrik: 'Rp 145.000 (Pending)', kode: 'PASS-8842', kebersihan: 'Bersih / Ready' },
    { nama: 'Kos Eksklusif Room 102', kategori: 'Kos Bulanan', penyewa: 'Siska Kohl', telp: '081399887711', air: 'Lunas (Maret)', listrik: 'Lunas (Maret)', kode: 'PASS-1029', kebersihan: 'Bersih / Ready' },
    { nama: 'Lapangan Futsal A (Vinyl)', kategori: 'Lapangan Olahraga', penyewa: 'FC Tim Sekawan (19:00 - 21:00)', telp: '085600998877', air: 'N/A', listrik: 'Include Paket', kode: 'PASS-FUT1', kebersihan: 'Butuh Sapu' },
    { nama: 'Grand Hall Wedding Venue', kategori: 'Venue Acara', penyewa: 'Pernikahan Dian & Bayu', telp: '081122334455', air: 'Lunas', listrik: 'Rp 850.000 (Pending)', kode: 'PASS-HALL', kebersihan: 'Bersih / Ready' }
  ]
};

let tabAktif = 'landing';
let filterStatus = 'all';

const $ = (id) => document.getElementById(id);

function esc(teks) {
  const el = document.createElement('div');
  el.textContent = teks;
  return el.innerHTML;
}

/* ---------- Navigasi ---------- */

function pindahTab(nama) {
  tabAktif = nama;

  document.querySelectorAll('.tab-view').forEach((v) => v.classList.add('hidden'));
  $('view-' + nama).classList.remove('hidden');

  document.querySelectorAll('.tab').forEach((t) => {
    t.className = 'tab';
    if (t.dataset.tab === nama) t.classList.add('aktif-' + nama);
  });

  window.scrollTo({ top: 0, behavior: 'smooth' });
}

/* ---------- Render tabel ---------- */

function kelasStatus(status) {
  if (status === 'Ready') return 'chip-ready';
  if (status === 'In Use') return 'chip-pakai';
  return 'chip-servis';
}

function renderKendaraan(daftar) {
  const body = $('kendaraan-body');
  if (!daftar.length) {
    body.innerHTML = '<tr><td colspan="7" class="tidak-ada">Tidak ada armada yang cocok.</td></tr>';
    return;
  }
  body.innerHTML = daftar.map((k) => {
    const i = data.kendaraan.indexOf(k);
    return `
      <tr>
        <td>
          <span class="nama-unit">${esc(k.nama)}</span>
          <span class="nopol mono">${esc(k.nopol)}</span>
        </td>
        <td>${esc(k.kategori)}</td>
        <td><span class="chip ${kelasStatus(k.status)}">${esc(k.status)}</span></td>
        <td>
          <button class="link-merah" onclick="bukaKtp(${i})">
            <i class="fa-solid fa-id-card"></i> ${esc(k.penyewa)}
          </button>
        </td>
        <td>
          <span class="mono">${esc(k.odo)}</span>
          ${k.servis ? '<span class="catatan-servis"><i class="fa-solid fa-wrench"></i> Servis due</span>' : ''}
        </td>
        <td>
          <button class="btn-kecil btn-lokasi" onclick="bukaLokasi(${i})">
            <i class="fa-solid fa-location-crosshairs"></i> Lokasi terkini
          </button>
        </td>
        <td class="text-kanan">
          <button class="btn-kecil btn-wa-gelap" onclick="bukaInvoice('${esc(k.penyewa)}', '${esc(k.nama)}', 'Rp 350.000')">
            <i class="fa-brands fa-whatsapp"></i> WA tagihan
          </button>
        </td>
      </tr>`;
  }).join('');
}

function renderBarang(daftar) {
  const body = $('barang-body');
  if (!daftar.length) {
    body.innerHTML = '<tr><td colspan="7" class="tidak-ada">Tidak ada barang yang cocok.</td></tr>';
    return;
  }
  body.innerHTML = daftar.map((b) => {
    const mulus = b.kondisi.includes('Mulus');
    return `
      <tr>
        <td>
          <span class="nama-unit">${esc(b.nama)}</span>
          <span class="kecil mono" style="color:#c2410c;font-weight:700">${esc(b.sku)}</span>
        </td>
        <td>${esc(b.kategori)}</td>
        <td><span class="pil-stok">${esc(b.stok)}</span></td>
        <td>
          <strong>${esc(b.tarif)}</strong><br>
          <span class="denda">Denda: ${esc(b.denda)}</span>
        </td>
        <td class="${mulus ? 'ok' : 'perhatian'}">${esc(b.kondisi)}</td>
        <td>${esc(b.penyewa)}</td>
        <td class="text-kanan">
          <button class="btn-kecil btn-hitung" onclick="hitungDenda('${esc(b.nama)}', '${esc(b.denda)}')">
            Hitung denda
          </button>
        </td>
      </tr>`;
  }).join('');
}

function renderBangunan(daftar) {
  const body = $('bangunan-body');
  if (!daftar.length) {
    body.innerHTML = '<tr><td colspan="7" class="tidak-ada">Tidak ada unit yang cocok.</td></tr>';
    return;
  }
  body.innerHTML = daftar.map((u) => `
    <tr>
      <td><span class="nama-unit">${esc(u.nama)}</span></td>
      <td>${esc(u.kategori)}</td>
      <td>
        <strong>${esc(u.penyewa)}</strong><br>
        <span class="kecil mono" style="color:#6b7280">${esc(u.telp)}</span>
      </td>
      <td class="kecil">
        Air: <strong>${esc(u.air)}</strong><br>
        Listrik: <strong style="color:#d97706">${esc(u.listrik)}</strong>
      </td>
      <td><span class="kode mono"><i class="fa-solid fa-key"></i> ${esc(u.kode)}</span></td>
      <td class="ok">${esc(u.kebersihan)}</td>
      <td class="text-kanan">
        <button class="btn-kecil btn-biru" onclick="bukaInvoice('${esc(u.penyewa)}', '${esc(u.nama)}', 'Rp 1.500.000')">
          <i class="fa-brands fa-whatsapp"></i> Invoice WA
        </button>
      </td>
    </tr>`).join('');
}

/* ---------- Filter & pencarian ---------- */

function terapkanKendaraan() {
  const q = $('cari-kendaraan').value.trim().toLowerCase();
  const hasil = data.kendaraan.filter((k) => {
    const cocokStatus = filterStatus === 'all' || k.status === filterStatus;
    const cocokCari = !q || k.nama.toLowerCase().includes(q) || k.nopol.toLowerCase().includes(q);
    return cocokStatus && cocokCari;
  });
  renderKendaraan(hasil);
}

function setFilter(status, tombol) {
  filterStatus = status;
  document.querySelectorAll('.filter').forEach((b) => b.classList.remove('aktif'));
  tombol.classList.add('aktif');
  terapkanKendaraan();
}

function cariBarang() {
  const q = $('cari-barang').value.trim().toLowerCase();
  renderBarang(data.barang.filter((b) => b.nama.toLowerCase().includes(q) || b.sku.toLowerCase().includes(q)));
}

function cariBangunan() {
  const q = $('cari-bangunan').value.trim().toLowerCase();
  renderBangunan(data.bangunan.filter((u) => u.nama.toLowerCase().includes(q) || u.penyewa.toLowerCase().includes(q)));
}

/* ---------- Modal ---------- */

function bukaModal(id) { $(id).classList.remove('hidden'); }
function tutupModal(id) { $(id).classList.add('hidden'); }

function bukaLokasi(i) {
  const k = data.kendaraan[i];
  $('lokasi-judul').textContent = 'Lokasi terkini: ' + k.nama;
  $('lokasi-nopol').textContent = k.nopol;
  $('lokasi-koordinat').textContent = k.koordinat;
  $('lokasi-alamat').textContent = k.alamat;
  bukaModal('modal-lokasi');
}

function bukaKtp(i) {
  const k = data.kendaraan[i];
  $('ktp-nama').textContent = k.penyewa.toUpperCase();
  $('ktp-telp').textContent = k.telp;
  bukaModal('modal-ktp');
}

function bukaInvoice(nama, item, harga) {
  $('wa-nama').textContent = nama || 'Penyewa';
  $('wa-item').textContent = item || 'Unit sewa';
  $('wa-harga').textContent = harga || 'Rp 0';
  bukaModal('modal-invoice');
}

function kirimWA() {
  tutupModal('modal-invoice');
  tampilToast('Pesan WhatsApp dan link QRIS berhasil dikirim ke penyewa.', 'sukses');
}

function hitungDenda(nama, tarif) {
  tampilToast(`Menghitung keterlambatan ${nama} (${tarif})`, 'info');
}

const judulTambah = {
  kendaraan: 'Tambah Armada Baru',
  barang: 'Tambah Item SKU',
  bangunan: 'Tambah Properti / Ruang'
};

function bukaTambah() {
  if (tabAktif === 'landing') return;
  $('tambah-judul').textContent = judulTambah[tabAktif];
  bukaModal('modal-tambah');
}

function angkaAcak(min, maks) {
  return Math.floor(min + Math.random() * (maks - min));
}

function simpanAset(e) {
  e.preventDefault();
  const nama = $('in-nama').value.trim();
  const kategori = $('in-kategori').value.trim();
  const tarif = Number($('in-tarif').value);
  const penyewa = $('in-penyewa').value.trim();

  if (tabAktif === 'kendaraan') {
    data.kendaraan.unshift({
      nama, kategori,
      nopol: 'B ' + angkaAcak(1000, 9999) + ' NEW',
      status: penyewa ? 'In Use' : 'Ready',
      penyewa: penyewa || '-',
      telp: '0812' + angkaAcak(10000000, 99999999),
      odo: '0 km', servis: false,
      koordinat: '-6.2088, 106.8456',
      alamat: 'Garasi utama'
    });
    terapkanKendaraan();
  } else if (tabAktif === 'barang') {
    data.barang.unshift({
      nama, kategori,
      sku: 'NEW-' + angkaAcak(100, 999),
      stok: '5/5 Unit',
      tarif: 'Rp ' + tarif.toLocaleString('id-ID') + ' / hari',
      denda: 'Rp 10.000 / jam',
      kondisi: 'Mulus (Baru)',
      penyewa: penyewa || '-'
    });
    cariBarang();
  } else if (tabAktif === 'bangunan') {
    data.bangunan.unshift({
      nama, kategori,
      penyewa: penyewa || '-',
      telp: '0812' + angkaAcak(10000000, 99999999),
      air: 'Lunas', listrik: 'Lunas',
      kode: 'PASS-' + angkaAcak(1000, 9999),
      kebersihan: 'Bersih / Ready'
    });
    cariBangunan();
  }

  tutupModal('modal-tambah');
  e.target.reset();
  tampilToast('Berhasil menambahkan: ' + nama, 'sukses');
}

/* ---------- Toast ---------- */

function tampilToast(pesan, jenis = 'info') {
  const toast = document.createElement('div');
  toast.className = 'toast ' + jenis;
  toast.innerHTML = '<i class="fa-solid fa-circle-info"></i><span></span>';
  toast.querySelector('span').textContent = pesan;
  $('toast-container').appendChild(toast);

  setTimeout(() => {
    toast.classList.add('keluar');
    setTimeout(() => toast.remove(), 300);
  }, 3000);
}

/* ---------- Init ---------- */

document.addEventListener('DOMContentLoaded', () => {
  renderKendaraan(data.kendaraan);
  renderBarang(data.barang);
  renderBangunan(data.bangunan);

  // klik di area gelap menutup modal
  document.querySelectorAll('.modal').forEach((m) => {
    m.addEventListener('click', (e) => { if (e.target === m) m.classList.add('hidden'); });
  });
});
