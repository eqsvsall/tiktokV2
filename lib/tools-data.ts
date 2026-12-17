import type { ToolDef } from './tool-types';
import { today, hm, scNorm, userNorm } from './tool-format';
import {
  parseSoundCloud,
  parseAutoTrace,
  parseAppleMusic,
  parseInstagram,
  parseCapCut,
  parseTikTok,
  parseSpotify,
  parseMediaFire,
  parsePinterest,
  parseWink,
  parseAmpreset,
  parseFreeFire,
  parseQuranAudio,
  parseChatGPT,
  parseRoblox,
  parseIgStalk,
  parseGeneric,
} from './tool-parsers';

export const CATEGORIES = ['Semua', 'Generator', 'Downloader', 'Stalker', 'Islami', 'Tools', 'AI', 'Anime', 'Info', 'Hiburan', 'Komik', 'Bot'];

export const TOOLS: ToolDef[] = [
  // ── Generator ──────────────────────────────────────────────────────────
  { id: 'fakeffduo', c: 'Generator', n: 'Fake FF Duo', icon: 'users', p: '/fakeffduo', kind: 'form', formKind: 'img', f: [{ k: 'nickname1', l: 'Nickname 1', ph: 'nexa' }, { k: 'nickname2', l: 'Nickname 2', ph: 'nexaa' }] },
  { id: 'fakeff', c: 'Generator', n: 'Fake FF Solo', icon: 'user', p: '/fakeff', kind: 'form', formKind: 'img', f: [{ k: 'usn', l: 'Username', ph: 'NexaDev' }] },
  {
    id: 'fakeff4', c: 'Generator', n: 'Fake FF Lobby 4', icon: 'users-plus', p: '/api/fakeff4/', kind: 'form', formKind: 'img',
    f: [{ k: 'nickname1', l: 'Nickname 1', ph: 'Satu' }, { k: 'nickname2', l: 'Nickname 2', ph: 'Dua' }, { k: 'nickname3', l: 'Nickname 3', ph: 'Tiga' }, { k: 'nickname4', l: 'Nickname 4', ph: 'Empat' }],
  },
  {
    id: 'fakeff5', c: 'Generator', n: 'Fake FF Lobby 5', icon: 'users-round', p: '/api/fakeff5/', kind: 'form', formKind: 'img',
    f: [{ k: 'nickname1', l: 'Nickname 1', ph: 'A' }, { k: 'nickname2', l: 'Nickname 2', ph: 'B' }, { k: 'nickname3', l: 'Nickname 3', ph: 'C' }, { k: 'nickname4', l: 'Nickname 4', ph: 'D' }, { k: 'nickname5', l: 'Nickname 5', ph: 'E' }],
  },
  { id: 'musiccard', c: 'Generator', n: 'Music Card', icon: 'disc-album', p: '/api/musiccard/', kind: 'form', formKind: 'media', out: 'video', f: [{ k: 'lagu', l: 'Judul lagu', ph: 'amnesia' }, { k: 'artis', l: 'Artis', ph: 'Al-Ghazali' }] },
  { id: 'wmp1', c: 'Generator', n: 'WMP 1', icon: 'message-square-text', p: '/wmp1', kind: 'form', formKind: 'img', f: [{ k: 'text', l: 'Teks (pisah dengan |)', ph: 'ngapain cemburu|kan|cuman sebatas|teman' }] },
  { id: 'wmp2', c: 'Generator', n: 'WMP 2', icon: 'message-square-quote', p: '/wmp2', kind: 'form', formKind: 'img', f: [{ k: 'text', l: 'Teks (pisah dengan |)', ph: 'ngapain cemburu|kan|cuman sebatas|teman' }] },
  {
    id: 'nokia', c: 'Generator', n: 'Nokia', icon: 'smartphone', p: '/nokia', kind: 'form', formKind: 'img',
    f: [
      { k: 'text', l: 'Teks', ph: 'kata-kata hari ini' },
      { k: 'from', l: 'Dari', ph: 'nexa' },
      { k: 'date', l: 'Tanggal', d: today },
      { k: 'time', l: 'Jam', d: () => hm(':') },
      { k: 'title', l: 'Judul', ph: 'nexa' },
    ],
  },
  { id: 'iqc', c: 'Generator', n: 'IQC', icon: 'message-circle', p: '/api/canvas/iqc', kind: 'form', formKind: 'img', f: [{ k: 'text', l: 'Teks', ph: 'Tess wok' }] },
  {
    id: 'iqcdark', c: 'Generator', n: 'IQC Dark', icon: 'moon', p: '/iqc-dark', kind: 'form', formKind: 'img',
    f: [{ k: 'text', l: 'Teks', ph: 'aku lucu gak?' }, { k: 'time', l: 'Jam', d: () => hm('.') }, { k: 'url', l: 'Foto profil', t: 'image' }],
  },
  {
    id: 'ttqc', c: 'Generator', n: 'TTQC', icon: 'music-2', p: '/ttqc', kind: 'form', formKind: 'img',
    f: [{ k: 'url', l: 'Foto profil', t: 'image' }, { k: 'name', l: 'Nama', ph: 'NexaDev' }, { k: 'text', l: 'Teks', ph: 'halo gua nexa' }],
  },
  {
    id: 'qcwa', c: 'Generator', n: 'QC WhatsApp', icon: 'message-square', p: '/qcwa', kind: 'form', formKind: 'img',
    f: [
      { k: 'usn', l: 'Username', ph: 'raja iblis' },
      { k: 'phone', l: 'Nomor', ph: '6287876034799' },
      { k: 'pp', l: 'Foto profil', t: 'image' },
      { k: 'text', l: 'Teks', ph: 'btw ini my bini gw' },
      { k: 'mode', l: 'Mode', t: 'select', options: ['light', 'dark'] },
      { k: 'tag', l: 'Tag', ph: 'ara-ara' },
      { k: 'img', l: 'Gambar', t: 'image', opt: true },
    ],
  },
  {
    id: 'igstory', c: 'Generator', n: 'Instagram Story', icon: 'camera', p: '/igstory-img', kind: 'form', formKind: 'img',
    f: [{ k: 'photo', l: 'Foto story', t: 'image' }, { k: 'avatar', l: 'Avatar', t: 'image' }, { k: 'usn', l: 'Username', ph: 'nexadev' }, { k: 'name', l: 'Nama', ph: 'Nexa' }],
  },
  {
    id: 'fakecall', c: 'Generator', n: 'Fake Call', icon: 'phone-call', p: '/fakecall', kind: 'form', formKind: 'img',
    f: [{ k: 'ppurl', l: 'Foto profil', t: 'image' }, { k: 'name', l: 'Nama', ph: 'NexaDev' }, { k: 'duration', l: 'Durasi', ph: '19.45' }],
  },
  { id: 'toqr', c: 'Generator', n: 'To QR', icon: 'qr-code', p: '/tools/toqr', kind: 'form', formKind: 'img', f: [{ k: 'url', l: 'URL (bisa upload gambar)', t: 'image', ph: 'https://...' }] },

  // ── Downloader ─────────────────────────────────────────────────────────
  { id: 'tiktok', c: 'Downloader', n: 'TikTok', icon: 'video', p: '/api/snaptik/', kind: 'form', formKind: 'json', parse: parseTikTok, f: [{ k: 'url', l: 'Link TikTok', t: 'link', ph: 'https://vt.tiktok.com/...' }] },
  { id: 'instagram', c: 'Downloader', n: 'Instagram', icon: 'camera', p: '/api/sanapsave', kind: 'form', formKind: 'json', parse: parseInstagram, f: [{ k: 'url', l: 'Link Instagram', t: 'link', ph: 'https://www.instagram.com/p/...' }] },
  { id: 'capcut', c: 'Downloader', n: 'CapCut', icon: 'clapperboard', p: '/api/capcut', kind: 'form', formKind: 'json', parse: parseCapCut, f: [{ k: 'url', l: 'Link CapCut', t: 'link', ph: 'https://www.capcut.com/tv2/...' }] },
  { id: 'spotify', c: 'Downloader', n: 'Spotify', icon: 'headphones', p: '/api/spotify', kind: 'form', formKind: 'json', parse: parseSpotify, f: [{ k: 'url', l: 'Link Spotify', t: 'link', ph: 'https://open.spotify.com/track/...' }] },
  { id: 'applemusic', c: 'Downloader', n: 'Apple Music', icon: 'disc-3', p: '/api/applemusic', kind: 'form', formKind: 'json', parse: parseAppleMusic, f: [{ k: 'url', l: 'Link Apple Music', t: 'link', ph: 'https://music.apple.com/...' }] },
  {
    id: 'soundcloud', c: 'Downloader', n: 'SoundCloud', icon: 'audio-lines', p: '/api/soundcloud/', kind: 'form', formKind: 'json', parse: parseSoundCloud,
    f: [{ k: 'url', l: 'Link SoundCloud', t: 'link', ph: 'https://soundcloud.com/artis/judul', norm: scNorm }],
  },
  { id: 'mediafire', c: 'Downloader', n: 'MediaFire', icon: 'hard-drive-download', p: '/api/mediafire', kind: 'form', formKind: 'json', parse: parseMediaFire, f: [{ k: 'url', l: 'Link MediaFire', t: 'link', ph: 'https://www.mediafire.com/file/...' }] },
  { id: 'pin', c: 'Downloader', n: 'Pinterest', icon: 'pin', p: '/api/pin', kind: 'form', formKind: 'json', parse: parsePinterest, f: [{ k: 'url', l: 'Link Pinterest', t: 'link', ph: 'https://pin.it/...' }] },

  // ── Islami ─────────────────────────────────────────────────────────────
  {
    id: 'quran', c: 'Islami', n: 'Quran Audio', icon: 'book-open', p: '/api/quranaudio/', kind: 'form', formKind: 'json', parse: parseQuranAudio, extra: { mode: 'full' },
    f: [{ k: 'surah', al: 'surat', l: 'Nomor surat (1-114)', ph: '1', numeric: true }],
  },
  { id: 'sholat', c: 'Islami', n: 'Jadwal Sholat', icon: 'moon-star', kind: 'sholat', f: [] },

  // ── AI ─────────────────────────────────────────────────────────────────
  { id: 'chatgpt', c: 'AI', n: 'ChatGPT Pro', icon: 'bot', p: '/ai/chatgptpro', kind: 'form', formKind: 'json', parse: parseChatGPT, f: [{ k: 'q', l: 'Pertanyaan', ph: 'apa itu axios' }] },

  // ── Stalker ────────────────────────────────────────────────────────────
  { id: 'ff', c: 'Stalker', n: 'Stalker FF', icon: 'crosshair', p: '/api/ff', kind: 'form', formKind: 'json', parse: parseFreeFire, f: [{ k: 'id', l: 'UID Free Fire', ph: '7606762852', numeric: true }] },
  { id: 'roblox', c: 'Stalker', n: 'Stalker Roblox', icon: 'gamepad-2', p: '/api/roblox', kind: 'form', formKind: 'json', parse: parseRoblox, f: [{ k: 'username', l: 'Username Roblox', ph: 'Linkmon99', norm: userNorm }] },
  { id: 'igstalk', c: 'Stalker', n: 'Stalker Instagram', icon: 'at-sign', p: '/api/instagramstalker', kind: 'form', formKind: 'json', parse: parseIgStalk, f: [{ k: 'username', l: 'Username Instagram', ph: 'kyzeee48', norm: userNorm }] },

  // ── Tools ──────────────────────────────────────────────────────────────
  { id: 'removebg', c: 'Tools', n: 'Remove Background', icon: 'eraser', p: '/tools/remove/', kind: 'form', formKind: 'img', checkerboard: true, f: [{ k: 'url', l: 'Gambar', t: 'image' }] },
  { id: 'autotrace', c: 'Tools', n: 'Auto Trace', icon: 'pen-tool', p: '/api/autotrace/', kind: 'form', formKind: 'json', parse: parseAutoTrace, f: [{ k: 'url', l: 'Gambar', t: 'image', uploadOnly: true }] },
  { id: 'pngtojpg', c: 'Tools', n: 'PNG to JPG', icon: 'file-image', p: '/api/pngtojpg/', kind: 'form', formKind: 'img', f: [{ k: 'url', l: 'Gambar PNG', t: 'image', accept: 'image/png' }] },
  { id: 'toascii', c: 'Tools', n: 'MP4 to ASCII', icon: 'terminal', p: '/api/toascli/', kind: 'form', formKind: 'media', out: 'video', f: [{ k: 'url', l: 'Video MP4', t: 'video' }] },
  { id: 'pngtoascii', c: 'Tools', n: 'Foto to ASCII', icon: 'scan-text', p: '/api/pngtoascli/', kind: 'form', formKind: 'media', out: 'img', f: [{ k: 'url', l: 'Foto', t: 'image' }] },
  { id: 'fotolive', c: 'Tools', n: 'Foto Live', icon: 'live-photo', p: '/api/fotolive/', kind: 'form', formKind: 'media', out: 'img', share: true, f: [{ k: 'url', l: 'Video MP4', t: 'video' }] },
  { id: 'ampreset', c: 'Tools', n: 'AM Preset', icon: 'sliders-horizontal', p: '/api/ampreset', kind: 'form', formKind: 'json', parse: parseAmpreset, f: [{ k: 'url', l: 'Link TikTok preset', t: 'link', ph: 'https://vt.tiktok.com/...' }] },
  { id: 'wink', c: 'Tools', n: 'Wink HD', icon: 'sparkles', p: '/api/wink', kind: 'form', formKind: 'json', parse: parseWink, f: [{ k: 'url', l: 'Gambar', t: 'image' }] },
  {
    id: 'ngl', c: 'Tools', n: 'NGL', icon: 'send', p: '/tools/nglspam/', kind: 'form', formKind: 'json', parse: parseGeneric,
    f: [{ k: 'url', l: 'Link NGL', t: 'link', ph: 'https://ngl.link/username' }, { k: 'pesan', l: 'Pesan', ph: 'hallo' }, { k: 'jumlah', l: 'Jumlah', d: '1', numeric: true }],
  },
  { id: 'uploader', c: 'Tools', n: 'Uploader', icon: 'cloud-upload', kind: 'uploader', f: [] },

  // ── Anime ──────────────────────────────────────────────────────────────
  { id: 'anime', c: 'Anime', n: 'Nonton Anime', icon: 'tv', kind: 'soon', f: [], hint: 'Katalog & pemutar streaming episode tidak disertakan di versi ini (isu lisensi konten).' },
  { id: 'randomanime', c: 'Anime', n: 'Random Anime', icon: 'shuffle', p: '/api/random/anime', kind: 'rnd', f: [] },

  // ── Info ───────────────────────────────────────────────────────────────
  { id: 'infogempa', c: 'Info', n: 'Info Gempa', icon: 'activity', p: '/tools/infogempa/', kind: 'xauto', autoRender: 'gempa', f: [] },
  { id: 'detiknews', c: 'Info', n: 'Detik News', icon: 'newspaper', p: '/api/detiknews', kind: 'xauto', autoRender: 'detik', f: [] },
  { id: 'detik', c: 'Info', n: 'Detik Search', icon: 'search', p: '/api/detik', searchKey: 'query', placeholder: 'Cari berita, misal: gempa', kind: 'srch', searchRender: 'detik', f: [] },
  { id: 'ffnews', c: 'Info', n: 'FF News', icon: 'flame', p: '/berita/ffnews/', kind: 'xauto', autoRender: 'ff', f: [] },

  // ── Hiburan ────────────────────────────────────────────────────────────
  { id: 'lahelu', c: 'Hiburan', n: 'Lahelu', icon: 'smile', p: '/api/lahelu', placeholder: 'Cari meme, misal: sad', kind: 'lahelu', f: [] },
  { id: 'soundeffect', c: 'Hiburan', n: 'Sound Effect', icon: 'volume-2', p: '/api/soundeffect', searchKey: 'q', placeholder: 'Cari sound, misal: sad', kind: 'srch', searchRender: 'sfx', f: [] },
  { id: 'randompap', c: 'Hiburan', n: 'Random Pap', icon: 'image', p: '/api/random/pap', kind: 'rnd', f: [] },

  // ── Belum tersedia di versi web ini ───────────────────────────────────
  { id: 'komik', c: 'Komik', n: 'Komiku', icon: 'library', kind: 'soon', f: [], hint: 'Pembaca komik multi-halaman — menyusul.' },
  { id: 'stiker', c: 'Bot', n: 'Bot Stiker WA', icon: 'sticker', kind: 'soon', f: [], hint: 'Editor stiker (crop, trim, convert ke WebP) — menyusul.' },
  { id: 'mp3toch', c: 'Bot', n: 'MP3 ke Saluran', icon: 'megaphone', kind: 'soon', f: [], hint: 'Bagian dari editor stiker — menyusul.' },
];

export function getTool(id: string): ToolDef | undefined {
  return TOOLS.find((t) => t.id === id);
}
