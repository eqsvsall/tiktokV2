<div align="center">

# ✦ EQSVSALL.TOOLS

Kumpulan tools — tema **soft brutalism**, motion lewat **Lenis + GSAP ScrollTrigger + Motion**.

`Next.js 15` · `React 19` · `TypeScript`

</div>

---

## Status

Landing page **dan** 47 dari 51 tools sudah jalan, dipanggil langsung dari browser ke API publik yang sama dengan `update-nexatools.html` (`api.nexadev.my.id`, uploader `clooud.my.id`). Tidak ada server kita di tengah, persis seperti aslinya, cuma tampilannya dirombak total.

**4 tools sengaja belum dibikin fungsional** (muncul di katalog, ditandai "Belum tersedia"):
- **Nonton Anime** — katalog & pemutar streaming episode tidak disertakan (isu lisensi konten, bukan soal teknis).
- **Komiku**, **Bot Stiker WA**, **MP3 ke Saluran** — masing-masing aslinya ratusan baris logika sendiri (pembaca komik multi-halaman, editor crop/trim/convert video ke stiker WhatsApp). Belum sempat ditulis ulang di versi React ini, menyusul kalau diminta.

## Jalanin di laptop

```bash
npm install
npm run dev
```

Buka `http://localhost:3000`.

## Struktur

```
app/
  layout.tsx            font + SmoothScroll (Lenis)
  page.tsx               landing: Hero, marquee kategori, grid tools, stats, footer
  globals.css             seluruh desain soft brutalism
  tools/page.tsx          katalog 51 tools: cari + filter kategori
  tools/[id]/page.tsx     halaman satu tool, generateStaticParams untuk semua id

components/
  SmoothScroll.tsx, SplitHeadline.tsx, Parallax.tsx, CategoryMarquee.tsx
  Hero.tsx, ToolsGrid.tsx, CategoryStats.tsx, Footer.tsx, Navbar.tsx, icons.tsx
  tools/
    ToolRunner.tsx        pilih runner yang tepat berdasarkan tool.kind
    ResultView.tsx         render hasil terstruktur (info, statistik, galeri, ayat, dll)
    MediaResult.tsx         render hasil gambar/video langsung (kind img/media)
    FieldInput.tsx           input form: teks, link, upload gambar/video, select
    tool-icon.tsx            ikon per tool, satu lookup table
    runners/
      FormRunner.tsx         generator & downloader (json/img/media) - 37 tools
      RandomRunner.tsx       gambar acak - 2 tools
      SearchRunner.tsx       pencarian berita/sound effect - 2 tools
      AutoRunner.tsx         feed otomatis: berita, info gempa - 3 tools
      LaheluRunner.tsx       pencarian meme - 1 tool
      SholatRunner.tsx       jadwal sholat per kota + hitung mundur - 1 tool
      UploaderRunner.tsx     upload bebas ke clooud.my.id - 1 tool
      SoonRunner.tsx         placeholder untuk 4 tool yang belum dibuat

lib/
  tool-types.ts        tipe bersama (ToolDef, ToolResult, FieldDef, dst.)
  tool-engine.ts        fetch dengan fallback proxy CORS, upload, unduh file
  tool-run.ts            jalankan satu tool kind 'form' dan urus responsnya
  tool-parsers.ts         ubah JSON mentah tiap API jadi ToolResult yang rapi
  tool-format.ts          angka, tanggal, umur akun, dan helper teks kecil
  tools-data.ts            katalog 51 tool: endpoint, field form, kategori
```

## Desain

Latar biru langit lembut, tinta hampir hitam, satu kata di judul diberi kotak hijau lime, tombol utama pink terang. Garis tebal, bayangan offset keras (bukan blur), sudut membulat. Kartu "mengangkat" saat disentuh. Halaman tool pakai sistem yang sama: form di kotak tebal, hasil di kartu dengan galeri/tabel/statistik tergantung jenis tool-nya.

## Yang perlu dicek sebelum dipakai serius

Kode ini belum pernah dijalankan `npm run build` di lingkungan pembuatnya (tanpa Node di sana). Beberapa hal yang wajar diperiksa:

- **CORS**: tools yang memanggil API langsung dari browser bergantung pada proxy publik (`corsproxy.io`, `allorigins.win`, dst.) kalau API aslinya tidak kasih header CORS. Kalau semua proxy itu lagi down bareng, tool akan gagal, sama seperti versi aslinya.
- **Parser JSON**: setiap tool downloader/generator (`lib/tool-parsers.ts`) dibuat mengikuti bentuk respons yang terlihat di `update-nexatools.html`. Kalau API berubah bentuk responsnya, parser perlu disesuaikan.

---

<div align="center">
<sub>Nama dari logo yang dikasih: <strong>EQSVSALL</strong></sub>
</div>
