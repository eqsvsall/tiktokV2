import type { ToolResult, DlItem } from './tool-types';
import { urlOf, fdate, ageOf, nfmt, stripHtml } from './tool-format';

type J = Record<string, any>;

function safeName(s: unknown): string {
  return (
    String(s || '')
      .replace(/[\\/:*?"<>|\u0000-\u001f]+/g, ' ')
      .replace(/\s+/g, ' ')
      .trim()
      .slice(0, 80) || 'audio'
  );
}

/** SoundCloud: one download button per available quality, plus the cover art. */
export function parseSoundCloud(j: J): ToolResult {
  const d = j.result || j.data || {};
  const a = d.artist || {};
  const art = d.artwork || {};
  const st = d.stats || {};
  const streams = (d.streams?.length ? d.streams : [d.best_stream]).filter((x: J) => x?.url);
  if (!streams.length) throw new Error('Lagu ini tidak punya stream audio yang bisa diunduh.');
  const name = safeName(d.title);
  const cover = art.original || art.large || art.medium || art.small;
  const snip = (d.transcodings || []).some((x: J) => x?.snipped);

  const dl: DlItem[] = streams.map((x: J) => {
    const kb = (String(x.preset || '').match(/(\d+)k/) || [])[1];
    const ex = /mp4|aac/i.test(x.mime_type || '') ? 'm4a' : 'mp3';
    return {
      t: 'audio',
      l: `${ex.toUpperCase()}${kb ? ` · ${kb} kbps` : ''}${snip ? ' (cuplikan)' : ''}`,
      u: x.url,
      n: `${name}.${ex}`,
    };
  });
  if (cover) dl.push({ t: 'image', l: 'Cover', u: cover, n: `${name}.jpg` });

  return {
    title: d.title,
    sub: a.username,
    thumb: art.large || cover,
    stats: [
      ['Diputar', st.plays],
      ['Suka', st.likes],
      ['Repost', st.reposts],
      ['Komentar', st.comments],
    ],
    info: [
      ['Durasi', d.duration],
      ['Rilis', fdate(d.release_date || d.created_at)],
      ['Genre', d.genre],
    ],
    dl,
  };
}

export function parseAutoTrace(j: J): ToolResult {
  const u = j.download || j.result?.download || j.url;
  if (!u) throw new Error('Link XML tidak ada di respons.');
  return {
    title: 'Auto Trace selesai',
    sub: 'Project Alight Motion (.xml)',
    info: [['Cara pakai', 'Unduh file XML, lalu impor ke Alight Motion']],
    dl: [{ t: 'file', l: 'File XML Alight Motion', u, n: `NexaDev-AutoTrace-${Date.now().toString(36)}.xml` }],
  };
}

export function parseAppleMusic(j: J): ToolResult {
  const d = j.data || {};
  const a = d.audio || {};
  return {
    title: d.title,
    sub: d.album,
    thumb: d.thumbnail,
    info: [
      ['Album', d.album],
      ['Rilis', d.published],
      ['Sumber', d.source],
    ],
    dl: [
      { t: 'audio', l: 'Preview', u: d.preview, n: 'preview.m4a' },
      { t: 'audio', l: `Full MP3 ${a.size || ''}`.trim(), u: a.url, n: a.filename },
    ].filter((x) => x.u) as DlItem[],
  };
}

export function parseInstagram(j: J): ToolResult {
  const r = j.result || j;
  const dl: DlItem[] = [];
  let v = 0;
  let a = 0;
  let im = 0;
  (Array.isArray(r.urls) ? r.urls : []).forEach((x: J) => {
    const s = urlOf(x);
    if (!s) return;
    if (/[?&]sf=mp3/i.test(s) || /\.(mp3|m4a)(\?|$)/i.test(s)) {
      a++;
      dl.push({ t: 'audio', l: `Audio ${a}`, u: s, n: `ig-audio-${a}.mp3` });
    } else if (/\.(jpe?g|png|webp)(\?|$)/i.test(s)) {
      im++;
      dl.push({ t: 'image', l: `Foto ${im}`, u: s, n: `ig-foto-${im}.jpg` });
    } else {
      v++;
      dl.push({ t: 'video', l: `Video ${v}`, u: s, n: `ig-video-${v}.mp4` });
    }
  });
  if (!dl.length && j.media) {
    const m = j.media;
    (m.video || []).forEach((x: J, i: number) => dl.push({ t: 'video', l: `Video ${i + 1}`, u: x.url, n: x.filename || `ig-video-${i + 1}.mp4` }));
    (m.image || [])
      .filter((x: J) => !/\/thumb\?/.test(x.url))
      .forEach((x: J, i: number) => dl.push({ t: 'image', l: `Foto ${i + 1}`, u: x.url, n: x.filename || `ig-foto-${i + 1}.jpg` }));
    (m.audio || []).forEach((x: J, i: number) => dl.push({ t: 'audio', l: `Audio ${i + 1}`, u: x.url, n: x.filename || 'ig-audio.mp3' }));
  }
  const x = j.meta || {};
  return {
    title: x.author ? `@${x.author}` : 'Instagram',
    sub: x.caption || r.original_url,
    info: [
      ['Total file', r.total_files],
      ['Likes', x.likes],
      ['Views', x.views],
      ['Durasi', x.duration],
    ],
    dl,
  };
}

export function parseCapCut(j: J): ToolResult {
  const r = j.result || j.data || j;
  const dl: DlItem[] = [];
  if (r.video_url) dl.push({ t: 'video', l: 'Video', u: r.video_url, n: 'capcut.mp4' });
  if (r.direct_url && r.direct_url !== r.video_url) dl.push({ t: 'video', l: 'Video (direct)', u: r.direct_url, n: 'capcut-direct.mp4' });
  if (!dl.length && r.url) dl.push({ t: 'video', l: 'Video', u: r.url, n: 'capcut.mp4' });
  return { title: String(r.title || j.caption || 'CapCut').trim(), sub: r.author_name || j.caption, thumb: r.cover_url, info: [['Author', r.author_name]], dl };
}

export function parseTikTok(j: J): ToolResult {
  return {
    title: j.title,
    thumb: j.thumbnail,
    dl: (j.download_links || []).map((x: J, i: number) => {
      const isAudio = /mp3|audio/i.test(x.type);
      return { t: isAudio ? 'audio' : 'video', l: x.type, u: x.url, n: `tiktok-${i + 1}${isAudio ? '.mp3' : '.mp4'}` } as DlItem;
    }),
  };
}

export function parseSpotify(j: J): ToolResult {
  const d = j.data || {};
  return {
    title: d.title,
    sub: d.artist,
    thumb: d.thumbnail,
    info: [['Durasi', d.duration]],
    dl: [
      { t: 'audio', l: 'Preview', u: d.preview, n: 'preview.mp3' },
      { t: 'audio', l: 'Full MP3', u: d.url, n: `${d.title || 'spotify'}.mp3` },
    ].filter((x) => x.u) as DlItem[],
  };
}

export function parseMediaFire(j: J): ToolResult {
  const d = j.result || j.data || {};
  const name = d.filename || d.title || d.name || 'file';
  const size = d.filesize || d.size;
  const dl: DlItem[] = [];
  const du = d.download_url || d.downloadUrl || d.direct || d.link;
  if (du) dl.push({ t: 'file', l: `${name}${size ? ` · ${size}` : ''}`, u: du, n: name, direct: true });
  if (d.url && d.url !== du) dl.push({ t: 'link', l: 'Buka halaman MediaFire', u: d.url });
  return {
    title: name,
    sub: [size, d.extension && String(d.extension).toUpperCase()].filter(Boolean).join(' · '),
    info: [
      ['Nama file', name],
      ['Ukuran', size],
      ['Ekstensi', d.extension],
      ['Tipe', d.mime || d.mimetype],
      ['Diunggah', d.uploaded || d.uploadedAt || d.date],
    ],
    dl,
  };
}

export function parsePinterest(j: J): ToolResult {
  const d = j.result || j.data || {};
  if (Array.isArray(d)) {
    return { title: 'Pinterest', dl: d.map((x: J, i: number) => ({ t: 'image', l: `${x.width}×${x.height}`, u: x.url, n: `pin-${i + 1}` })) };
  }
  const p = d.post || {};
  const us = d.user || {};
  const c = d.content || {};
  const dl: DlItem[] = [];
  const seen = new Set<string>();
  const vids = (c.videos || []).map(urlOf).filter(Boolean) as string[];
  if (d.video_url) vids.unshift(d.video_url);
  vids.forEach((s, i) => {
    if (seen.has(s)) return;
    seen.add(s);
    dl.push({ t: 'video', l: `Video ${i + 1}`, u: s, n: `pin-video-${i + 1}.mp4` });
  });
  const imgs = [...(c.images || [])];
  const main = d.image_url || d.download_url || d.image;
  if (main && d.type !== 'video') imgs.unshift({ url: main, name: 'orig' });
  imgs.forEach((x: J) => {
    const s = urlOf(x);
    if (!s || seen.has(s)) return;
    seen.add(s);
    const nm = x.name || 'img';
    dl.push({ t: 'image', l: nm === 'orig' ? 'Original' : nm, u: s, n: `pin-${nm}.jpg` });
  });
  const title = p.title && p.title !== '(no title)' ? p.title : 'Pinterest';
  return {
    title,
    thumb: main || urlOf((c.images || [])[0]),
    sub: [us.fullName, us.username && `@${us.username}`].filter(Boolean).join(' · '),
    info: [
      ['Tipe', d.type],
      ['Deskripsi', p.description],
      ['Likes', p.likesCount],
      ['Komentar', p.commentCount],
      ['Dibuat', p.createdAt],
    ],
    dl,
  };
}

export function parseWink(j: J): ToolResult {
  const d = j.data || {};
  return {
    title: 'Wink HD',
    info: [
      ['Resolusi', d.width && `${d.width}×${d.height}`],
      ['Ukuran', d.size],
      ['Mode', d.mode],
    ],
    dl: [{ t: 'image', l: 'Hasil', u: j.resultUrl || d.url, n: 'wink' }],
  };
}

export function parseAmpreset(j: J): ToolResult {
  const a = j.author || {};
  const v = j.video || {};
  return {
    title: `@${a.username || ''}`,
    sub: v.description,
    thumb: v.cover,
    info: [
      ['Total preset', j.total],
      ['Views', v.views],
      ['Likes', v.likes],
      ['Komentar', v.comments],
    ],
    dl: (j.presets || []).map((p: J, i: number) =>
      p.type === 'xml' ? { t: 'file', l: `XML · ${p.commenter}`, u: p.download || p.url, n: `preset-${i + 1}.xml` } : { t: 'link', l: `5MB · ${p.commenter}`, u: p.url },
    ),
  };
}

export function parseFreeFire(j: J): ToolResult {
  const p = j.profile || {};
  const a = p.assets || {};
  const d = p.dates || {};
  const e = p.estimate || {};
  const r = p.ranks || {};
  const br = r.br || {};
  const cs = r.cs || {};
  const c = p.clan;
  const pt = p.pet;
  const so = p.social || {};
  const bd = a.badge || {};
  const sk = (p.skills || []).map((s: J) => (typeof s === 'object' ? s.name || s.id : s)).join(', ');

  const info: [string, unknown][] = [];
  const sec = (t: string, rows: [string, unknown][]) => {
    const v = rows.filter((x) => x[1] != null && x[1] !== '' && x[1] !== false);
    if (v.length) info.push(['#', t], ...v);
  };
  sec('Akun', [
    ['Nickname', p.nickname],
    ['UID', p.uid],
    ['Level', p.level],
    ['EXP', p.exp],
    ['Server', p.server],
    ['Role', p.role],
    ['Total likes', p.likesText || p.likes],
    ['Signature', p.signature],
  ]);
  sec('Rank BR', [
    ['Poin', br.pointsText || (br.points != null ? `${br.points} pts` : null)],
    ['Tier', br.tier],
  ]);
  sec('Rank CS', [
    ['Tier', cs.tier],
    ['Bintang', cs.star != null ? `★ ${cs.star}` : null],
    ['Poin', cs.points],
  ]);
  sec('Clan & pet', [
    ['Clan', c ? `${c.name} · Lv.${c.level} · ${c.memberNum}/${c.capacity}` : 'Tidak ada clan'],
    ['Pet', pt ? `${pt.name || 'Pet'}${pt.level != null ? ` · Lv.${pt.level}` : ''}` : 'Tidak ada pet'],
  ]);
  sec('Tanggal', [
    ['Akun dibuat', d.createdAtText],
    ['Login terakhir', d.lastLoginAtText],
    ['Umur akun', d.accountAgeText],
  ]);
  sec('Estimasi akun', [
    ['Estimasi top up', e.text || (e.idr != null ? `Rp ${e.idr}` : null)],
    ['Diamond', e.diamonds],
  ]);
  sec('Aset', [
    ['Skill', sk || 'Tidak ada'],
    ['Outfit', `${(a.clothes || []).length} item`],
    ['Skin senjata', `${(a.weaponSkins || []).length} item`],
  ]);
  sec('Lainnya', [
    ['Account ID', so.accountId],
    ['Bahasa', so.language],
  ]);

  const dl: DlItem[] = [];
  const im = (l: string, x: unknown, n: string) => {
    const u = urlOf(x);
    if (u) dl.push({ t: 'image', l, u, n });
  };
  im('Avatar', a.avatar, 'avatar');
  im('Profil', a.profileAvatar, 'profil');
  im('Title', a.title, 'title');
  im('Pin', a.pin, 'pin');
  im('Banner', a.banner, 'banner');
  im('Badge', bd, 'badge');
  im('Rank BR', a.brRankImage, 'rank-br');
  im('Rank CS', a.csRankImage, 'rank-cs');
  im('Pet', a.pet, 'pet');

  return {
    title: p.nickname,
    sub: `UID ${p.uid}${p.server ? ` · ${p.server}` : ''}`,
    thumb: urlOf(a.avatar) || urlOf(a.profileAvatar) || undefined,
    info,
    dl,
  };
}

export function parseQuranAudio(j: J): ToolResult {
  const d = j.data || j;
  const af = d.audioFull || [];
  return {
    title: `${d.namaLatin || ''}${d.nama ? ` · ${d.nama}` : ''}`,
    sub: d.arti,
    info: [
      ['Nomor surat', d.nomor],
      ['Nama Arab', d.nama],
      ['Arti', d.arti],
      ['Jumlah ayat', d.jumlahAyat],
      ['Tempat turun', d.tempatTurun],
    ],
    desc: stripHtml(d.deskripsi),
    dl: af.map((a: J) => ({ t: 'audio', l: `Full · ${a.qari}`, u: a.url, n: `${d.namaLatin || 'surat'} - ${a.qari}.mp3` })),
    ayat: d.ayat || [],
    qari: af.map((a: J) => ({ id: a.qari_id, n: a.qari })),
  };
}

export function parseChatGPT(j: J): ToolResult {
  const d = j.data;
  const raw = typeof d === 'string' ? d : d?.message || d?.text || d?.answer || d?.result || j.message || j.result || '';
  const text = String(raw ?? '');
  return { text: /\n/.test(text) ? text : text.replace(/\\n/g, '\n') };
}

export function parseRoblox(j: J): ToolResult {
  const d = j.data || j.result || {};
  const games = [...(d.games || [])].sort((a: J, b: J) => (+b.placeVisits || 0) - (+a.placeVisits || 0));
  const inv = [...(d.inventory || [])].sort((a: J, b: J) => (+b.recentAveragePrice || 0) - (+a.recentAveragePrice || 0));
  const rap = inv.reduce((s: number, x: J) => s + (+x.recentAveragePrice || 0), 0);
  const visits = games.reduce((s: number, g: J) => s + (+g.placeVisits || 0), 0);

  return {
    title: d.displayName || d.name,
    sub: `@${d.name || ''}${d.id ? ` · ID ${d.id}` : ''}`,
    thumb: d.avatar,
    tags: [d.hasVerifiedBadge && 'Verified', d.isBanned && 'Banned'],
    stats: [
      ['Teman', d.friends],
      ['Pengikut', d.followers],
      ['Mengikuti', d.followings],
      ['Game', games.length],
      ['Limited', inv.length],
    ],
    info: [
      ['Username', d.name],
      ['Display name', d.displayName],
      ['User ID', d.id],
      ['Akun dibuat', fdate(d.created)],
      ['Umur akun', ageOf(d.created)],
      ['Status', d.isBanned ? 'Banned' : 'Aktif'],
      ['Total kunjungan game', nfmt(visits)],
      ['Total RAP limited', rap ? `R$ ${nfmt(rap)}` : null],
    ],
    desc: d.description,
    descLabel: 'Deskripsi profil',
    descOpen: true,
    dl: [d.id && { t: 'link', l: 'Buka profil Roblox', u: `https://www.roblox.com/users/${d.id}/profile` }].filter(Boolean) as DlItem[],
    games: games.slice(0, 10).map((g: J) => ({ name: g.name, visits: g.placeVisits, updated: fdate(g.updated) ?? undefined, placeId: g.rootPlace?.id })),
    inventory: inv.slice(0, 12).map((x: J) => ({ name: x.name, price: x.recentAveragePrice, stock: nfmt(x.assetStock) ?? undefined, assetId: x.assetId })),
  };
}

export function parseIgStalk(j: J): ToolResult {
  const d = j.data || j.result || {};
  const u = d.username || '';
  return {
    title: d.name || u,
    sub: `@${u}`,
    thumb: d.photo,
    tags: [d.verified && 'Verified', d.private && 'Private'],
    stats: [
      ['Postingan', d.posts],
      ['Pengikut', d.followers],
      ['Mengikuti', d.following],
      ['Likes', d.likes],
    ],
    info: [
      ['Username', `@${u}`],
      ['Nama', d.name],
      ['ID', d.id],
      ['Verified', d.verified ? 'Ya' : 'Tidak'],
      ['Akun privat', d.private ? 'Ya' : 'Tidak'],
    ],
    desc: d.bio,
    descLabel: 'Bio',
    descOpen: true,
    dl: [{ t: 'image', l: 'Foto profil', u: d.photo, n: `ig-${u || 'foto'}.jpg` }, u && { t: 'link', l: 'Buka profil Instagram', u: `https://www.instagram.com/${u}` }].filter(Boolean) as DlItem[],
  };
}

/** Fallback for tools with no dedicated parser: flattens the JSON into a plain info table. */
export function parseGeneric(j: J): ToolResult {
  const info: [string, string][] = [];
  const walk = (o: J, pre: string) => {
    Object.entries(o).forEach(([k, v]) => {
      const key = pre ? `${pre}.${k}` : k;
      if (v && typeof v === 'object' && !Array.isArray(v) && key.split('.').length < 3) walk(v, key);
      else info.push([key, Array.isArray(v) || (v && typeof v === 'object') ? JSON.stringify(v) : String(v)]);
    });
  };
  walk(j, '');
  const msg = j.message || j.msg || j.data?.message;
  return { title: 'Hasil', sub: typeof msg === 'string' ? msg : '', info };
}
