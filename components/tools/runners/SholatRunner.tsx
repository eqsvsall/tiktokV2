'use client';

import React, { useEffect, useRef, useState } from 'react';
import { kget } from '@/lib/tool-run';
import { arrOf } from '@/lib/tool-format';

const WAKTU: [string, string][] = [
  ['imsak', 'Imsak'],
  ['subuh', 'Subuh'],
  ['terbit', 'Terbit'],
  ['dhuha', 'Dhuha'],
  ['dzuhur', 'Dzuhur'],
  ['ashar', 'Ashar'],
  ['maghrib', 'Maghrib'],
  ['isya', 'Isya'],
];
const WAJIB = ['subuh', 'dzuhur', 'ashar', 'maghrib', 'isya'];
const BULAN = ['Januari', 'Februari', 'Maret', 'April', 'Mei', 'Juni', 'Juli', 'Agustus', 'September', 'Oktober', 'November', 'Desember'];
const STORE_KEY = 'eqsvsall-sholat';
const pad = (n: number) => String(n).padStart(2, '0');
const toMin = (s: unknown) => {
  const m = String(s || '').match(/(\d{1,2})[:.](\d{2})/);
  return m ? +m[1] * 60 + +m[2] : null;
};
const ymd = (d: Date) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;

async function jsGet(path: string) {
  return kget(`/jadwalsholat/${path}`, 60_000);
}

interface JadwalRow {
  tanggal: string | number;
  hari?: string;
  tanggal_lengkap?: string;
  [k: string]: unknown;
}

export default function SholatRunner() {
  const now = new Date();
  const [provinces, setProvinces] = useState<string[]>([]);
  const [cities, setCities] = useState<string[]>([]);
  const [province, setProvince] = useState('');
  const [city, setCity] = useState('');
  const [month, setMonth] = useState(now.getMonth() + 1);
  const [year, setYear] = useState(now.getFullYear());
  const [loadingCities, setLoadingCities] = useState(false);
  const [loadingSchedule, setLoadingSchedule] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [rows, setRows] = useState<JadwalRow[] | null>(null);
  const [place, setPlace] = useState('');
  const [clock, setClock] = useState('--:--:--');
  const [nextLabel, setNextLabel] = useState('');
  const tickRef = useRef<ReturnType<typeof setInterval> | null>(null);

  useEffect(() => {
    (async () => {
      try {
        const j = await jsGet('provinsi');
        const plain = (Array.isArray(j.data) ? j.data : Array.isArray(j.result) ? j.result : (arrOf(j) as unknown as string[])) as string[];
        setProvinces(plain);
        try {
          const saved = JSON.parse(localStorage.getItem(STORE_KEY) || '{}');
          if (saved.p && plain.includes(saved.p)) {
            setProvince(saved.p);
            await loadCities(saved.p, saved.k);
          }
        } catch {
          /* no saved preference */
        }
      } catch (e) {
        setError(e instanceof Error ? e.message : 'Gagal memuat provinsi.');
      }
    })();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  async function loadCities(prov: string, sel?: string) {
    setLoadingCities(true);
    setCities([]);
    try {
      const j = await jsGet(`kabkota?provinsi=${encodeURIComponent(prov)}`);
      const plain = (Array.isArray(j.data) ? j.data : Array.isArray(j.result) ? j.result : []) as string[];
      setCities(plain);
      if (sel && plain.includes(sel)) setCity(sel);
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Gagal memuat kota.');
    } finally {
      setLoadingCities(false);
    }
  }

  async function loadSchedule() {
    if (!province) return setError('Pilih provinsi dulu');
    if (!city) return setError('Pilih kabupaten / kota dulu');
    setError(null);
    setLoadingSchedule(true);
    try {
      localStorage.setItem(STORE_KEY, JSON.stringify({ p: province, k: city }));
    } catch {
      /* storage unavailable, not critical */
    }
    try {
      const j = await jsGet(`jadwal?${new URLSearchParams({ provinsi: province, kabkota: city, bulan: String(month), tahun: String(year) })}`);
      const d = (j.data && !Array.isArray(j.data) ? j.data : j) as Record<string, unknown>;
      setRows((d.jadwal as JadwalRow[]) || []);
      setPlace(`${(d.kabkota as string) || city}, ${(d.provinsi as string) || province}`);
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Gagal memuat jadwal.');
      setRows(null);
    } finally {
      setLoadingSchedule(false);
    }
  }

  const todayRow = rows?.find((r) => (r.tanggal_lengkap as string) === ymd(now) && month === now.getMonth() + 1 && year === now.getFullYear());

  useEffect(() => {
    if (tickRef.current) clearInterval(tickRef.current);
    if (!todayRow) return;
    const tomorrow = rows?.find((r) => (r.tanggal_lengkap as string) === ymd(new Date(Date.now() + 86_400_000)));
    const tick = () => {
      const n = new Date();
      const cur = n.getHours() * 60 + n.getMinutes() + n.getSeconds() / 60;
      let next: string | null = null;
      let nextAt: number | null = null;
      for (const w of WAJIB) {
        const m = toMin(todayRow[w]);
        if (m != null && m > cur) {
          next = w;
          nextAt = m;
          break;
        }
      }
      if (!next) {
        next = 'subuh';
        const m = toMin((tomorrow || todayRow).subuh);
        nextAt = m != null ? m + 1440 : null;
      }
      const label = WAKTU.find((w) => w[0] === next)?.[1] || next;
      setNextLabel(`Menuju ${label}${nextAt != null && nextAt >= 1440 ? ' (besok)' : ''}`);
      if (nextAt == null) {
        setClock('--:--:--');
        return;
      }
      const left = Math.max(0, Math.round((nextAt - cur) * 60));
      setClock(`${pad(Math.floor(left / 3600))}:${pad(Math.floor((left % 3600) / 60))}:${pad(left % 60)}`);
    };
    tick();
    tickRef.current = setInterval(tick, 1000);
    return () => {
      if (tickRef.current) clearInterval(tickRef.current);
    };
  }, [todayRow, rows]);

  return (
    <div>
      <form
        className="sholat-form"
        onSubmit={(e) => {
          e.preventDefault();
          loadSchedule();
        }}
      >
        <div className="field field-wide">
          <label>Provinsi</label>
          <select
            value={province}
            onChange={(e) => {
              setProvince(e.target.value);
              setCity('');
              setCities([]);
              if (e.target.value) loadCities(e.target.value);
            }}
          >
            <option value="">{provinces.length ? 'Pilih provinsi' : 'Memuat provinsi...'}</option>
            {provinces.map((p) => (
              <option key={p} value={p}>
                {p}
              </option>
            ))}
          </select>
        </div>
        <div className="field field-wide">
          <label>Kabupaten / Kota</label>
          <select value={city} onChange={(e) => setCity(e.target.value)} disabled={!province || loadingCities}>
            <option value="">{!province ? 'Pilih provinsi dulu' : loadingCities ? 'Memuat...' : 'Pilih kabupaten / kota'}</option>
            {cities.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>
        </div>
        <div className="field">
          <label>Bulan</label>
          <select value={month} onChange={(e) => setMonth(+e.target.value)}>
            {BULAN.map((b, i) => (
              <option key={b} value={i + 1}>
                {b}
              </option>
            ))}
          </select>
        </div>
        <div className="field">
          <label>Tahun</label>
          <input inputMode="numeric" maxLength={4} value={year} onChange={(e) => setYear(+e.target.value.replace(/\D/g, '') || year)} />
        </div>
        <button type="submit" className="btn btn-primary sholat-submit" disabled={loadingSchedule}>
          {loadingSchedule ? 'Memuat...' : 'Tampilkan jadwal'}
        </button>
      </form>

      {error && (
        <div className="result-error">
          <span>{error}</span>
        </div>
      )}

      {todayRow && (
        <div className="sholat-today">
          <div>
            <div className="sholat-loc">{place}</div>
            <p>
              {todayRow.hari}, {todayRow.tanggal} {BULAN[month - 1]} {year}
            </p>
          </div>
          <div className="sholat-next">
            <span>{nextLabel}</span>
            <b>{clock}</b>
          </div>
        </div>
      )}

      {todayRow && (
        <div className="sholat-waktu">
          {WAKTU.map(([k, l]) => (
            <div key={k}>
              <span>{l}</span>
              <b>{(todayRow[k] as string) || '-'}</b>
            </div>
          ))}
        </div>
      )}

      {rows && rows.length > 0 && (
        <div className="sholat-table-wrap">
          <table className="sholat-table">
            <thead>
              <tr>
                <th>Tanggal</th>
                {WAKTU.map(([k, l]) => (
                  <th key={k}>{l}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {rows.map((r, i) => (
                <tr key={i} className={r.tanggal_lengkap === ymd(now) ? 'sholat-row-today' : ''}>
                  <td>
                    <b>
                      {r.tanggal} {BULAN[month - 1]?.slice(0, 3)}
                    </b>
                    <span>{r.hari}</span>
                  </td>
                  {WAKTU.map(([k]) => (
                    <td key={k}>{(r[k] as string) || '-'}</td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
      {rows && rows.length === 0 && <div className="result-empty">Jadwal kosong untuk bulan ini.</div>}
    </div>
  );
}
