// Data diambil langsung dari daftar tools nyata di update-nexatools.html
// (const CATS, const T) — tidak ada nama tool yang direkayasa.

export type ToolCategory =
  | "Semua"
  | "Generator"
  | "Downloader"
  | "Stalker"
  | "Islami"
  | "Bot"
  | "Komik"
  | "AI"
  | "Tools";

export const CATEGORIES: ToolCategory[] = [
  "Semua",
  "Generator",
  "Downloader",
  "Stalker",
  "Islami",
  "Bot",
  "Komik",
  "AI",
  "Tools",
];

export interface ToolItem {
  id: string;
  name: string;
  category: Exclude<ToolCategory, "Semua">;
  icon: string; // nama ikon lucide
}

export const TOOLS: ToolItem[] = [
  { id: "fakeffduo", name: "Fake FF Duo", category: "Generator", icon: "users" },
  { id: "fakeff", name: "Fake FF Solo", category: "Generator", icon: "user" },
  { id: "fakeff4", name: "Fake FF Lobby 4", category: "Generator", icon: "users-plus" },
  { id: "fakeff5", name: "Fake FF Lobby 5", category: "Generator", icon: "users-round" },
  { id: "musiccard", name: "Music Card", category: "Generator", icon: "disc-album" },
  { id: "wmp1", name: "WMP 1", category: "Generator", icon: "message-square-text" },
  { id: "wmp2", name: "WMP 2", category: "Generator", icon: "message-square-quote" },
  { id: "nokia", name: "Nokia", category: "Generator", icon: "smartphone" },
  { id: "iqc", name: "IQC", category: "Generator", icon: "message-circle" },
  { id: "iqcdark", name: "IQC Dark", category: "Generator", icon: "moon" },
  { id: "ttqc", name: "TTQC", category: "Generator", icon: "music-2" },
  { id: "qcwa", name: "QC WhatsApp", category: "Generator", icon: "message-square" },
  { id: "igstory", name: "Instagram Story", category: "Generator", icon: "camera" },
  { id: "fakecall", name: "Fake Call", category: "Generator", icon: "phone-call" },
  { id: "toqr", name: "To QR", category: "Generator", icon: "qr-code" },
  { id: "tiktok", name: "TikTok", category: "Downloader", icon: "video" },
  { id: "instagram", name: "Instagram", category: "Downloader", icon: "camera" },
  { id: "capcut", name: "CapCut", category: "Downloader", icon: "clapperboard" },
  { id: "spotify", name: "Spotify", category: "Downloader", icon: "headphones" },
  { id: "applemusic", name: "Apple Music", category: "Downloader", icon: "disc-3" },
  { id: "soundcloud", name: "SoundCloud", category: "Downloader", icon: "audio-lines" },
  { id: "mediafire", name: "MediaFire", category: "Downloader", icon: "hard-drive-download" },
  { id: "pin", name: "Pinterest", category: "Downloader", icon: "pin" },
  { id: "quran", name: "Quran Audio", category: "Islami", icon: "book-open" },
  { id: "sholat", name: "Jadwal Sholat", category: "Islami", icon: "moon-star" },
  { id: "komik", name: "Komiku", category: "Komik", icon: "library" },
  { id: "chatgpt", name: "ChatGPT Pro", category: "AI", icon: "bot" },
  { id: "ff", name: "Stalker FF", category: "Stalker", icon: "crosshair" },
  { id: "roblox", name: "Stalker Roblox", category: "Stalker", icon: "gamepad-2" },
  { id: "igstalk", name: "Stalker Instagram", category: "Stalker", icon: "at-sign" },
  { id: "removebg", name: "Remove Background", category: "Tools", icon: "eraser" },
  { id: "autotrace", name: "Auto Trace", category: "Tools", icon: "pen-tool" },
  { id: "pngtojpg", name: "PNG to JPG", category: "Tools", icon: "file-image" },
  { id: "toascii", name: "MP4 to ASCII", category: "Tools", icon: "terminal" },
  { id: "pngtoascii", name: "Foto to ASCII", category: "Tools", icon: "scan-text" },
  { id: "fotolive", name: "Foto Live", category: "Tools", icon: "image-play" },
  { id: "ampreset", name: "AM Preset", category: "Tools", icon: "sliders-horizontal" },
  { id: "wink", name: "Wink HD", category: "Tools", icon: "sparkles" },
  { id: "ngl", name: "NGL", category: "Tools", icon: "send" },
  { id: "uploader", name: "Uploader", category: "Tools", icon: "cloud-upload" },
  { id: "stiker", name: "Bot Stiker WA", category: "Bot", icon: "sticker" },
  { id: "mp3toch", name: "MP3 ke Saluran", category: "Bot", icon: "megaphone" },
];
