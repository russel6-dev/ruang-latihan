# Latihan Band (repo: ruang-latihan)

Aplikasi latihan band buat HP (PWA):

- **Pisah 6 instrumen** (vokal, drum, bass, gitar, piano, lainnya) pakai model AI Demucs `htdemucs_6s`
- **Mixer**: mute / solo / volume per track, plus preset *Minus gitar*, *Minus bass*, *Minus drum*
- **Metronome otomatis** yang ngikutin ketukan asli lagu (bukan BPM rata), aksen ketukan 1, count-in
- **Peta tempo**: deteksi otomatis bagian dengan tempo berbeda, jeda sebelum perubahan tempo (dengan 1 bar hitungan tempo baru), bar ganjil, birama 3/4 & 4/4
- **Mode klik**: *Tempo tetap* (rata per bagian — cocok lagu studio) atau *Ikuti drummer*
- **Editor peta tempo**: BPM per bagian, ×2/÷2, birama, geser ketukan "1", bar ganjil, bagian baru, tap tempo
- **Ekspor** (di HP, offline): klik saja, sequencer saja, sesuai mixer, atau **klik kiri + SQ kanan** — WAV atau MP3, opsional count-in
- Peringatan "jangan tutup aplikasi" selama upload / unduh / ekspor / rekam
- **Mode rekaman**: rekam gitar lewat USB audio interface (mis. M-VAVE Pocket Amp) atau mic HP, bareng backing & klik;
  kalibrasi delay (LOOPBACK atau ketuk senar), cek LOOPBACK otomatis, banyak take, geser ±ms, pemulihan rekaman yang kepotong
- **Multitrack / overdub**: banyak take nyala barengan (volume, mute/solo, pan kiri–kanan), rekam sambil dengerin take lain,
  label alat per take (Gitar, Gitar tambahan, Bass, Vokal, …) yang menentukan track asli mana yang digantikan di cover
- **Video**: rekam kamera depan/belakang sekaligus; cover video split screen 1–4 kotak; ekspor **Cover** (rekaman + backing tanpa gitar asli) sebagai WAV/MP3
  atau video vertikal 1080×1920 (MP4 kalau HP mendukung), dengan auto-seimbang volume, kompresor, reverb, fade, potong
- Hasil disimpan di HP, jadi latihan bisa **offline**
- **FxGen** (`web/pocket-amp/`): settingan efek gitar per lagu. Kedua tab punya **Cari settingan** tanpa AI: cari judul di daftar lagu bawaan, atau pilih genre, tempo (BPM) dan bagian lagu, lalu settingan disusun dari aturan bawaan (waktu delay dihitung dari tempo). Tab Pocket Amp: pilih atau minta settingan, kirim langsung ke M-VAVE Pocket Amp lewat Bluetooth (Chrome Android), atau unduh file `.bkx` buat diimpor di M-EFCS. Tab NUX MG-300 (`mg300.html`): tabel settingan per lagu, plus kirim model dan nyala/mati efek ke MG-300 generasi pertama lewat USB MIDI (Chrome Android + kabel OTG); kabinet dan knob tetap manual; ada juga ekspor `.nuxpreset` (eksperimen) untuk QuickTone. Dibuka dari ikon ampli di bar atas daftar lagu

## Cara kerja (gratis, pakai GitHub)

```
HP (aplikasi di GitHub Pages)
  1. upload lagu ke branch sementara inbox/<id>
  2. nyalain workflow "Proses lagu"
GitHub Actions
  3. pisah instrumen (Demucs) + deteksi ketukan (librosa), lapor progress lewat commit status
  4. simpan hasil (6 track Opus + result.json) ke branch results/<id>, hapus inbox/<id>
HP
  5. unduh hasil, simpan di HP (IndexedDB), hapus branch results/<id>
```

## Struktur

| Folder | Isi |
|---|---|
| `web/` | Aplikasi di HP (HTML/JS tanpa build): mixer, metronome, penyimpanan offline |
| `engine/` | Dijalankan GitHub Actions: pemisah instrumen + deteksi ketukan |
| `.github/workflows/process.yml` | Workflow pemroses lagu |
| `.github/workflows/pages.yml` | Menerbitkan `web/` ke GitHub Pages |
| `web/icons/icon.svg` | Sumber ikon aplikasi (PNG di folder yang sama) |
| `store/` | Aset buat Play Store (ikon 512×512) |
| `web/vendor/lame.min.js` | Encoder MP3 [lamejs](https://github.com/zhuker/lamejs) (LGPL-3.0, lihat `LICENSE-lamejs.txt`) |

## Setup sekali

1. Repo harus **public** (supaya menit GitHub Actions gratis tanpa batas).
2. Settings → Pages → Source: **GitHub Actions**.
3. Bikin token *fine-grained* khusus repo ini, izin: **Contents** (read & write), **Actions** (read & write), **Commit statuses** (read).
4. Buka `https://<user>.github.io/ruang-latihan/` di Chrome HP → ⚙️ → isi token → **Tambahkan ke layar utama**.

## Tes lokal tanpa model AI

```bash
pip install librosa soundfile pillow
SEPARATOR=fake GITHUB_REPOSITORY=me/repo GH_TOKEN=x RESULT_REMOTE=/path/ke/bare.git python engine/process.py <job>
```
