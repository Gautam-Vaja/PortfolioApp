import React, { useEffect, useRef, useState } from 'react';
import {
  ArrowUpRight,
  Eye,
  CheckCircle2,
  MapPin,
  QrCode,
  CloudSun,
  Heart,
  MessageCircle,
  Bookmark,
  PieChart,
  ShieldCheck,
  Search,
  FileDown,
  Wifi,
  BatteryCharging,
  Navigation,
  Droplets,
  Wind,
  Sun,
  Plus,
  Users,
  Check,
  Home,
  FileText,
  ScanLine,
} from 'lucide-react';
import { PROJECTS } from '../data/portfolio-data';
import { Project } from '../types/portfolio';
import { ScrollReveal } from './ui/MotionPrimitives';

interface MobileAppsShowcaseProps {
  onSelectProject: (project: Project) => void;
}

const WASH_CLASSES = [
  'wash-coral',
  'wash-blue',
  'wash-violet',
  'wash-emerald',
  'wash-amber',
];

function PhoneShell({
  bgClass,
  children,
}: {
  bgClass: string;
  children: React.ReactNode;
}) {
  return (
    <div
      className={`mx-auto flex aspect-[9/17.6] w-full max-w-[228px] flex-col justify-between overflow-hidden rounded-[34px] border-[6px] border-[#181b28] p-2.5 shadow-[0_22px_46px_-14px_rgba(18,20,38,0.34)] ${bgClass}`}
    >
      {/* iOS Status Bar + Dynamic Island */}
      <div className="flex items-center justify-between px-1.5 pb-1.5 pt-0.5 text-[9px] font-semibold">
        <span>9:41</span>
        <div className="h-3.5 w-16 rounded-full bg-black" aria-hidden="true" />
        <div className="flex items-center gap-1" aria-hidden="true">
          <Wifi className="h-2.5 w-2.5" />
          <BatteryCharging className="h-2.5 w-2.5" />
        </div>
      </div>

      {/* Main App Content + Bottom Bar */}
      <div className="flex min-h-0 flex-1 flex-col justify-between">
        {children}
      </div>

      {/* Home Indicator */}
      <div className="mx-auto mt-1.5 h-1 w-20 shrink-0 rounded-full bg-current opacity-25" />
    </div>
  );
}

/* 1. PILONMAGIC REAL MOBILE SCREEN */
function PilonMagicScreen() {
  const [tab, setTab] = useState<'track' | 'scan' | 'reports'>('track');
  const [lang, setLang] = useState<'EN' | 'FR'>('EN');

  return (
    <PhoneShell bgClass="bg-[#0d1018] text-white">
      <div className="flex min-h-0 flex-1 flex-col space-y-2">
        <div className="flex items-center justify-between px-0.5">
          <div className="flex items-center gap-1.5">
            <span className="flex h-5 w-5 items-center justify-center rounded-md bg-[#ea4e2c] text-[9px] font-extrabold">
              P
            </span>
            <span className="text-[11px] font-extrabold tracking-tight">PilonMagic</span>
          </div>
          <div className="flex items-center gap-1">
            <button
              type="button"
              onClick={() => setLang((l) => (l === 'EN' ? 'FR' : 'EN'))}
              className="rounded border border-white/15 bg-white/10 px-1.5 py-0.5 text-[8px] font-mono-label font-bold text-orange-300 cursor-pointer"
              title="Toggle EN / FR localization"
            >
              {lang}
            </button>
            <span className="rounded-full bg-emerald-500/20 px-1.5 py-0.5 text-[8px] font-mono-label font-bold text-emerald-300">
              LIVE
            </span>
          </div>
        </div>

        {tab === 'track' && (
          <>
            <div className="flex items-center justify-between rounded-xl border border-white/10 bg-white/5 px-2 py-1.5 text-[9px] text-slate-400">
              <span className="flex items-center gap-1.5 truncate">
                <Search className="h-2.5 w-2.5 shrink-0" aria-hidden="true" />
                <span>{lang === 'EN' ? 'Search VIN or Asset...' : 'Chercher NIV / Actif...'}</span>
              </span>
              <QrCode className="h-3 w-3 text-orange-400 shrink-0" aria-hidden="true" />
            </div>

            <div className="relative h-21 overflow-hidden rounded-xl border border-white/10 bg-[#131926] p-2">
              <div
                className="absolute inset-0 opacity-20"
                style={{
                  backgroundImage:
                    'linear-gradient(to right, #334155 1px, transparent 1px), linear-gradient(to bottom, #334155 1px, transparent 1px)',
                  backgroundSize: '16px 16px',
                }}
              />
              <svg viewBox="0 0 200 90" className="absolute inset-0 h-full w-full" aria-hidden="true">
                <path
                  d="M 22 68 Q 75 24, 118 48 T 176 26"
                  fill="none"
                  stroke="#fb923c"
                  strokeWidth="2.5"
                  strokeDasharray="4 3"
                />
                <circle cx="176" cy="26" r="7" fill="rgba(234,78,44,0.3)" />
                <circle cx="176" cy="26" r="3.5" fill="#ea4e2c" />
              </svg>
              <div className="relative z-10 flex items-center justify-between text-[8px]">
                <span className="rounded bg-black/65 px-1.5 py-0.5 font-mono-label text-slate-200 backdrop-blur-xs">
                  21.52° N · 70.45° E
                </span>
                <span className="inline-flex items-center gap-0.5 rounded bg-emerald-500/20 px-1.5 py-0.5 font-bold text-emerald-300">
                  <Navigation className="h-2 w-2" aria-hidden="true" />
                  42 km/h
                </span>
              </div>
              <div className="absolute bottom-1.5 left-2 z-10 rounded bg-black/65 px-1.5 py-0.5 text-[8px] text-slate-300">
                {lang === 'EN' ? 'Ahmedabad Sector 4' : 'Secteur 4 · En route'}
              </div>
            </div>

            <div className="rounded-xl bg-gradient-to-br from-[#ff5e36] to-[#ea4e2c] p-2.5 text-white shadow-md">
              <div className="flex items-center justify-between text-[8px] font-semibold uppercase tracking-wider text-white/85">
                <span>{lang === 'EN' ? 'Asset #PLN-4829' : 'Actif #PLN-4829'}</span>
                <MapPin className="h-2.5 w-2.5" aria-hidden="true" />
              </div>
              <div className="mt-0.5 text-xs font-extrabold">
                {lang === 'EN' ? 'Active Transit' : 'Transit Actif'}
              </div>
              <div className="mt-1 flex items-center justify-between text-[9px] text-white/90">
                <span>VIN: 1HGCR2F8</span>
                <span className="rounded bg-black/20 px-1.5 py-0.5 text-[8px] font-bold">
                  94% Bat
                </span>
              </div>
            </div>

            <div className="flex items-center justify-between rounded-xl border border-white/10 bg-white/5 px-2.5 py-1.5 text-[9px]">
              <span className="text-slate-300">
                {lang === 'EN' ? 'Ownership PDF' : 'Rapport PDF'}
              </span>
              <span className="inline-flex items-center gap-1 font-bold text-orange-300">
                <FileDown className="h-2.5 w-2.5" aria-hidden="true" />
                {lang === 'EN' ? 'Export' : 'Exporter'}
              </span>
            </div>
          </>
        )}

        {tab === 'scan' && (
          <div className="flex flex-1 flex-col justify-between space-y-2.5">
            <div className="relative flex flex-1 flex-col items-center justify-center rounded-2xl border border-dashed border-orange-400/40 bg-[#121622] p-3">
              <div className="relative flex h-28 w-28 items-center justify-center rounded-xl border-2 border-orange-500/70 bg-black/40">
                <QrCode className="h-14 w-14 text-orange-400" aria-hidden="true" />
                <div className="absolute inset-x-2 top-1/2 h-0.5 bg-orange-400 shadow-[0_0_8px_#fb923c]" />
              </div>
              <span className="mt-2.5 text-[10px] font-mono-label text-emerald-400">
                VIN #1HGCR2F84HA VERIFIED
              </span>
            </div>
            <div className="rounded-xl border border-white/10 bg-white/5 p-2.5 text-[10px]">
              <div className="font-bold text-white">Excavator Unit 04</div>
              <div className="text-slate-400">GetX State · REST Synced</div>
            </div>
          </div>
        )}

        {tab === 'reports' && (
          <div className="flex flex-1 flex-col space-y-2 text-[10px]">
            <div className="rounded-2xl border border-white/10 bg-white/5 p-3">
              <div className="text-[9px] font-mono-label uppercase text-orange-300">
                {lang === 'EN' ? 'Ownership Report' : 'Certificat PDF'}
              </div>
              <div className="mt-1 text-xs font-extrabold">Asset_4829_{lang}.pdf</div>
              <div className="mt-2 flex items-center justify-between text-slate-300">
                <span>1,420 km logged</span>
                <span className="rounded bg-emerald-500/20 px-1.5 py-0.5 text-emerald-300">
                  Ready
                </span>
              </div>
            </div>
            <div className="rounded-xl border border-white/10 bg-white/5 p-2.5 flex justify-between">
              <span className="text-slate-400">Localization</span>
              <span className="font-bold text-white">
                {lang === 'EN' ? 'English (Active)' : 'Français (Actif)'}
              </span>
            </div>
            <div className="rounded-xl border border-white/10 bg-white/5 p-2.5 flex justify-between">
              <span className="text-slate-400">Last Sync</span>
              <span className="font-bold text-emerald-400">Just now</span>
            </div>
          </div>
        )}
      </div>

      <div className="mt-2 grid grid-cols-3 gap-1 rounded-2xl border border-white/10 bg-white/5 p-1 text-[9px] font-bold">
        {[
          { id: 'track', label: lang === 'EN' ? 'Track' : 'Carte', icon: MapPin },
          { id: 'scan', label: 'Scan', icon: ScanLine },
          { id: 'reports', label: lang === 'EN' ? 'Reports' : 'Rapports', icon: FileText },
        ].map((item) => {
          const Icon = item.icon;
          const active = tab === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => setTab(item.id as 'track' | 'scan' | 'reports')}
              className={`flex flex-col items-center gap-0.5 rounded-xl py-1.5 transition-colors cursor-pointer ${
                active ? 'bg-[#ea4e2c] text-white' : 'text-slate-400 hover:text-white'
              }`}
            >
              <Icon className="h-3 w-3" aria-hidden="true" />
              <span>{item.label}</span>
            </button>
          );
        })}
      </div>
    </PhoneShell>
  );
}

/* 2. WEATHER APP REAL MOBILE SCREEN */
function WeatherScreen() {
  const [tab, setTab] = useState<'today' | 'forecast'>('today');

  return (
    <PhoneShell bgClass="bg-gradient-to-b from-[#0b1933] via-[#0e2245] to-[#081226] text-white">
      <div className="flex min-h-0 flex-1 flex-col space-y-2">
        <div className="flex items-center justify-between px-1">
          <span className="flex items-center gap-1 text-[10px] font-bold text-sky-200">
            <MapPin className="h-3 w-3 text-sky-400" aria-hidden="true" />
            Ahmedabad, IN
          </span>
          <span className="rounded-full bg-sky-400/20 px-1.5 py-0.5 text-[8px] font-mono-label text-sky-200">
            GPS
          </span>
        </div>

        {tab === 'today' ? (
          <>
            <div className="rounded-2xl bg-gradient-to-br from-sky-400/30 to-blue-600/30 border border-sky-300/20 p-2.5 text-center">
              <CloudSun className="mx-auto h-7 w-7 text-amber-300" aria-hidden="true" />
              <div className="mt-0.5 text-3xl font-extrabold tracking-tight">31°</div>
              <div className="text-[10px] font-semibold text-sky-100">Clear Skies</div>
              <div className="text-[8px] text-sky-200/80">H: 34° · L: 23°</div>
            </div>

            <div className="grid grid-cols-4 gap-1 text-center text-[8px]">
              {[
                ['Now', '31°'],
                ['2PM', '33°'],
                ['5PM', '30°'],
                ['8PM', '26°'],
              ].map(([hr, tmp], i) => (
                <div
                  key={hr}
                  className={`rounded-lg py-1.5 ${
                    i === 0 ? 'bg-sky-500/30 border border-sky-400/40 font-bold' : 'bg-white/5'
                  }`}
                >
                  <div className="text-sky-200/80">{hr}</div>
                  <div className="mt-0.5 text-[10px] font-bold">{tmp}</div>
                </div>
              ))}
            </div>

            <div className="grid grid-cols-2 gap-1.5 text-[9px]">
              <div className="rounded-xl bg-white/8 p-2">
                <div className="flex items-center gap-1 text-[8px] text-sky-200/75">
                  <Droplets className="h-2.5 w-2.5 text-sky-400" aria-hidden="true" /> Humidity
                </div>
                <div className="mt-0.5 text-[11px] font-extrabold">48%</div>
              </div>
              <div className="rounded-xl bg-white/8 p-2">
                <div className="flex items-center gap-1 text-[8px] text-sky-200/75">
                  <Wind className="h-2.5 w-2.5 text-sky-400" aria-hidden="true" /> Wind
                </div>
                <div className="mt-0.5 text-[11px] font-extrabold">12 km/h</div>
              </div>
              <div className="rounded-xl bg-white/8 p-2">
                <div className="flex items-center gap-1 text-[8px] text-sky-200/75">
                  <Sun className="h-2.5 w-2.5 text-amber-300" aria-hidden="true" /> UV Index
                </div>
                <div className="mt-0.5 text-[11px] font-extrabold">7 High</div>
              </div>
              <div className="rounded-xl bg-white/8 p-2">
                <div className="text-[8px] text-sky-200/75">Air Quality</div>
                <div className="mt-0.5 text-[11px] font-extrabold text-emerald-300">92 Good</div>
              </div>
            </div>
          </>
        ) : (
          <div className="flex-1 space-y-1 text-[9px]">
            <div className="px-1 text-[8px] font-mono-label uppercase text-sky-300">
              7-Day Forecast
            </div>
            {[
              ['Mon', '32°', '23°', '85%'],
              ['Tue', '31°', '22°', '78%'],
              ['Wed', '29°', '21°', '66%'],
              ['Thu', '30°', '22°', '72%'],
              ['Fri', '33°', '24°', '90%'],
              ['Sat', '32°', '23°', '82%'],
              ['Sun', '28°', '20°', '60%'],
            ].map(([day, hi, lo, bar]) => (
              <div
                key={day}
                className="flex items-center justify-between gap-2 rounded-lg bg-white/8 px-2 py-1.5"
              >
                <span className="w-6 font-bold">{day}</span>
                <div className="h-1 flex-1 overflow-hidden rounded-full bg-white/10">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-sky-400 to-amber-300"
                    style={{ width: bar }}
                  />
                </div>
                <span className="font-mono-label text-[8px] text-sky-200">
                  {lo}/{hi}
                </span>
              </div>
            ))}
          </div>
        )}
      </div>

      <div className="mt-2 grid grid-cols-2 gap-1 rounded-2xl border border-white/10 bg-white/8 p-1 text-[9px] font-bold">
        <button
          type="button"
          onClick={() => setTab('today')}
          className={`rounded-xl py-1.5 cursor-pointer ${
            tab === 'today' ? 'bg-sky-500 text-white' : 'text-sky-200/75 hover:text-white'
          }`}
        >
          Today
        </button>
        <button
          type="button"
          onClick={() => setTab('forecast')}
          className={`rounded-xl py-1.5 cursor-pointer ${
            tab === 'forecast' ? 'bg-sky-500 text-white' : 'text-sky-200/75 hover:text-white'
          }`}
        >
          7-Day Forecast
        </button>
      </div>
    </PhoneShell>
  );
}

/* 3. MINI SOCIAL MEDIA REAL MOBILE SCREEN */
function MiniSocialScreen() {
  const [tab, setTab] = useState<'feed' | 'profile'>('feed');
  const [liked, setLiked] = useState(false);

  return (
    <PhoneShell bgClass="bg-[#f8f9fc] text-[#131528]">
      <div className="flex min-h-0 flex-1 flex-col space-y-2">
        <div className="flex items-center justify-between px-1">
          <span className="text-[11px] font-extrabold tracking-tight text-pink-600">
            MiniSocial
          </span>
          <span className="rounded-full bg-pink-500/12 px-1.5 py-0.5 text-[8px] font-mono-label font-bold text-pink-600">
            FIREBASE
          </span>
        </div>

        {tab === 'feed' ? (
          <>
            <div className="flex items-center gap-1.5 overflow-hidden px-0.5">
              {['You', 'Riya', 'Dev', 'Sam'].map((name, idx) => (
                <div key={name} className="flex flex-col items-center gap-0.5">
                  <span
                    className={`flex h-7 w-7 items-center justify-center rounded-full border-2 text-[9px] font-bold ${
                      idx === 0
                        ? 'border-pink-500 bg-pink-100 text-pink-700'
                        : 'border-violet-400 bg-violet-100 text-violet-700'
                    }`}
                  >
                    {name[0]}
                  </span>
                  <span className="text-[7px] font-medium text-slate-500">{name}</span>
                </div>
              ))}
            </div>

            <div className="rounded-xl border border-slate-200 bg-white p-2 shadow-xs space-y-1.5">
              <div className="flex items-center gap-1.5">
                <span className="flex h-5 w-5 items-center justify-center rounded-full bg-pink-600 text-[8px] font-bold text-white">
                  GV
                </span>
                <div className="text-[9px] leading-tight">
                  <div className="font-bold">Gautam Vaja</div>
                  <div className="text-[7px] text-slate-400">2m ago · Ahmedabad</div>
                </div>
              </div>
              <div className="rounded-lg bg-gradient-to-br from-pink-500 via-fuchsia-500 to-violet-600 p-2.5 text-[9px] font-medium leading-snug text-white">
                Shipped real-time Firestore streams &amp; Cloud Storage image uploads in Flutter!
              </div>
              <div className="flex items-center justify-between text-[9px] text-slate-600">
                <div className="flex items-center gap-2.5">
                  <button
                    type="button"
                    onClick={() => setLiked((v) => !v)}
                    className="inline-flex items-center gap-1 font-bold cursor-pointer"
                  >
                    <Heart
                      className={`h-3 w-3 ${liked ? 'fill-pink-500 text-pink-500' : ''}`}
                      aria-hidden="true"
                    />
                    <span>{liked ? 129 : 128}</span>
                  </button>
                  <span className="inline-flex items-center gap-1">
                    <MessageCircle className="h-3 w-3" aria-hidden="true" /> 23
                  </span>
                </div>
                <Bookmark className="h-3 w-3 text-slate-400" aria-hidden="true" />
              </div>
            </div>

            <div className="rounded-xl border border-slate-200 bg-white px-2 py-1.5 text-[8px] text-slate-600">
              <strong className="text-slate-900">@riya_ui:</strong> Clean animations &amp; fast sync!
            </div>
          </>
        ) : (
          <div className="flex-1 space-y-2">
            <div className="rounded-xl border border-slate-200 bg-white p-2.5 text-center">
              <span className="mx-auto flex h-9 w-9 items-center justify-center rounded-full bg-pink-600 text-xs font-extrabold text-white">
                GV
              </span>
              <div className="mt-1 text-[11px] font-extrabold">Gautam Vaja</div>
              <div className="text-[8px] text-slate-500">@gautam_vaja · Flutter Dev</div>
              <div className="mt-2 grid grid-cols-3 gap-1 border-t border-slate-100 pt-1.5 text-[8px]">
                <div>
                  <div className="font-extrabold text-[11px]">12</div>
                  <div className="text-slate-400">Posts</div>
                </div>
                <div>
                  <div className="font-extrabold text-[11px]">340</div>
                  <div className="text-slate-400">Followers</div>
                </div>
                <div>
                  <div className="font-extrabold text-[11px]">180</div>
                  <div className="text-slate-400">Following</div>
                </div>
              </div>
            </div>
            <div className="grid grid-cols-3 gap-1">
              {[
                'from-pink-500 to-rose-400',
                'from-violet-500 to-indigo-500',
                'from-sky-500 to-cyan-400',
                'from-amber-400 to-orange-500',
                'from-emerald-400 to-teal-500',
                'from-fuchsia-500 to-pink-500',
              ].map((grad, idx) => (
                <div key={idx} className={`h-11 rounded-md bg-gradient-to-br ${grad}`} />
              ))}
            </div>
          </div>
        )}
      </div>

      <div className="mt-2 grid grid-cols-2 gap-1 rounded-2xl border border-slate-200 bg-white p-1 text-[9px] font-bold">
        <button
          type="button"
          onClick={() => setTab('feed')}
          className={`flex items-center justify-center gap-1 rounded-xl py-1.5 cursor-pointer ${
            tab === 'feed' ? 'bg-pink-600 text-white' : 'text-slate-500'
          }`}
        >
          <Home className="h-3 w-3" aria-hidden="true" /> Feed
        </button>
        <button
          type="button"
          onClick={() => setTab('profile')}
          className={`flex items-center justify-center gap-1 rounded-xl py-1.5 cursor-pointer ${
            tab === 'profile' ? 'bg-pink-600 text-white' : 'text-slate-500'
          }`}
        >
          <Users className="h-3 w-3" aria-hidden="true" /> Profile
        </button>
      </div>
    </PhoneShell>
  );
}

/* 4. EXPENSE TRACKER REAL MOBILE SCREEN */
function ExpenseTrackerScreen() {
  const [tab, setTab] = useState<'overview' | 'add'>('overview');
  const [selectedCat, setSelectedCat] = useState<'Food' | 'Travel' | 'Bills'>('Food');

  return (
    <PhoneShell bgClass="bg-[#0c1412] text-white">
      <div className="flex min-h-0 flex-1 flex-col space-y-2">
        <div className="flex items-center justify-between px-1">
          <span className="text-[11px] font-extrabold text-emerald-300">ExpenseFlow</span>
          <span className="rounded-full bg-white/10 px-1.5 py-0.5 text-[8px] text-slate-300">
            Oct 2026
          </span>
        </div>

        {tab === 'overview' ? (
          <>
            <div className="rounded-xl bg-gradient-to-br from-emerald-500 to-teal-600 p-2.5">
              <div className="text-[8px] uppercase tracking-wider text-emerald-100">
                Monthly Outflow
              </div>
              <div className="mt-0.5 text-xl font-extrabold">₹18,450</div>
              <div className="mt-1.5 flex h-1.5 w-full overflow-hidden rounded-full bg-black/25">
                <div className="w-[34%] bg-white" />
                <div className="w-[26%] bg-sky-300" />
                <div className="w-[40%] bg-amber-300" />
              </div>
              <div className="mt-1 flex justify-between text-[8px] text-emerald-50">
                <span>Budget: ₹30,000</span>
                <span className="font-bold">₹11,550 left</span>
              </div>
            </div>

            <div className="grid grid-cols-3 gap-1 text-[8px]">
              {[
                ['Food', '₹6,200', 'bg-white'],
                ['Travel', '₹4,800', 'bg-sky-300'],
                ['Bills', '₹7,450', 'bg-amber-300'],
              ].map(([name, val, dot]) => (
                <div key={name} className="rounded-lg bg-white/6 p-1.5">
                  <div className="flex items-center gap-1 text-slate-400">
                    <span className={`h-1.5 w-1.5 rounded-full ${dot}`} />
                    {name}
                  </div>
                  <div className="mt-0.5 font-bold text-white">{val}</div>
                </div>
              ))}
            </div>

            <div className="space-y-1 text-[9px]">
              <div className="text-[8px] font-mono-label uppercase text-slate-400">
                Recent Transactions
              </div>
              {[
                ['Lunch Café', 'Food · Today', '-₹450'],
                ['Metro Card', 'Travel · Yesterday', '-₹200'],
                ['Electricity Bill', 'Bills · Oct 14', '-₹2,300'],
              ].map(([title, meta, amt]) => (
                <div
                  key={title}
                  className="flex items-center justify-between rounded-lg bg-white/6 px-2 py-1.5"
                >
                  <div>
                    <div className="font-bold leading-tight">{title}</div>
                    <div className="text-[7px] text-slate-400">{meta}</div>
                  </div>
                  <span className="font-mono-label font-bold text-rose-300">{amt}</span>
                </div>
              ))}
            </div>
          </>
        ) : (
          <div className="flex flex-1 flex-col justify-between space-y-2 text-[9px]">
            <div className="rounded-xl border border-white/10 bg-white/5 p-2.5 text-center">
              <div className="text-[8px] uppercase text-slate-400">Amount</div>
              <div className="mt-0.5 text-2xl font-extrabold text-emerald-300">₹ 450</div>
            </div>
            <div>
              <div className="mb-1 text-[8px] uppercase text-slate-400">Category</div>
              <div className="grid grid-cols-3 gap-1">
                {(['Food', 'Travel', 'Bills'] as const).map((cat) => (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setSelectedCat(cat)}
                    className={`rounded-lg py-1.5 font-bold cursor-pointer ${
                      selectedCat === cat
                        ? 'bg-emerald-500 text-black'
                        : 'bg-white/8 text-slate-300'
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>
            <div className="rounded-lg bg-white/6 px-2.5 py-1.5 flex justify-between text-slate-300">
              <span>Note</span>
              <span className="font-semibold text-white">{selectedCat} expense</span>
            </div>
            <button
              type="button"
              onClick={() => setTab('overview')}
              className="w-full rounded-xl bg-emerald-400 py-2 font-extrabold text-black cursor-pointer"
            >
              Save Transaction
            </button>
          </div>
        )}
      </div>

      <div className="mt-2 grid grid-cols-2 gap-1 rounded-2xl border border-white/10 bg-white/6 p-1 text-[9px] font-bold">
        <button
          type="button"
          onClick={() => setTab('overview')}
          className={`flex items-center justify-center gap-1 rounded-xl py-1.5 cursor-pointer ${
            tab === 'overview' ? 'bg-emerald-500 text-black' : 'text-slate-400 hover:text-white'
          }`}
        >
          <PieChart className="h-3 w-3" aria-hidden="true" /> Overview
        </button>
        <button
          type="button"
          onClick={() => setTab('add')}
          className={`flex items-center justify-center gap-1 rounded-xl py-1.5 cursor-pointer ${
            tab === 'add' ? 'bg-emerald-500 text-black' : 'text-slate-400 hover:text-white'
          }`}
        >
          <Plus className="h-3 w-3" aria-hidden="true" /> Add Expense
        </button>
      </div>
    </PhoneShell>
  );
}

/* 5. SMART ATTENDANCE REAL MOBILE SCREEN */
function SmartAttendanceScreen() {
  const [tab, setTab] = useState<'roster' | 'stats'>('roster');
  const [roster, setRoster] = useState([
    { name: 'Aarav Patel', roll: 'BCA-01', status: 'Present' },
    { name: 'Diya Sharma', roll: 'BCA-02', status: 'Present' },
    { name: 'Rohan Mehta', roll: 'BCA-03', status: 'Late' },
    { name: 'Kavya Joshi', roll: 'BCA-04', status: 'Present' },
  ]);

  const cycleStatus = (roll: string) => {
    setRoster((prev) =>
      prev.map((item) => {
        if (item.roll !== roll) return item;
        const next =
          item.status === 'Present' ? 'Late' : item.status === 'Late' ? 'Absent' : 'Present';
        return { ...item, status: next };
      })
    );
  };

  const presentCount = roster.filter((r) => r.status === 'Present').length;

  return (
    <PhoneShell bgClass="bg-[#12100a] text-white">
      <div className="flex min-h-0 flex-1 flex-col space-y-2">
        <div className="flex items-center justify-between px-1">
          <span className="text-[11px] font-extrabold text-amber-300">SmartAttend</span>
          <span className="inline-flex items-center gap-1 rounded-full bg-amber-500/15 px-1.5 py-0.5 text-[8px] font-mono-label text-amber-300">
            <ShieldCheck className="h-2.5 w-2.5" aria-hidden="true" /> SQLITE
          </span>
        </div>

        {tab === 'roster' ? (
          <>
            <div className="grid grid-cols-3 gap-1 text-center text-[8px]">
              <div className="rounded-lg bg-white/8 p-1.5">
                <div className="text-slate-400">Roster</div>
                <div className="mt-0.5 text-xs font-extrabold">{roster.length}</div>
              </div>
              <div className="rounded-lg bg-emerald-500/15 p-1.5 text-emerald-300">
                <div>Present</div>
                <div className="mt-0.5 text-xs font-extrabold">{presentCount}</div>
              </div>
              <div className="rounded-lg bg-amber-500/15 p-1.5 text-amber-300">
                <div>Mode</div>
                <div className="mt-0.5 text-[9px] font-extrabold">Offline</div>
              </div>
            </div>

            <div className="space-y-1 text-[9px]">
              <div className="text-[8px] text-slate-400">Tap student status to toggle:</div>
              {roster.map((student) => (
                <button
                  key={student.roll}
                  type="button"
                  onClick={() => cycleStatus(student.roll)}
                  className="flex w-full items-center justify-between rounded-lg border border-white/10 bg-white/5 px-2 py-1.5 text-left transition-colors hover:border-amber-400/40 cursor-pointer"
                >
                  <div>
                    <div className="font-bold text-white leading-tight">{student.name}</div>
                    <div className="text-[7px] font-mono-label text-slate-400">{student.roll}</div>
                  </div>
                  <span
                    className={`rounded px-1.5 py-0.5 text-[8px] font-bold ${
                      student.status === 'Present'
                        ? 'bg-emerald-500/20 text-emerald-300'
                        : student.status === 'Late'
                        ? 'bg-amber-500/20 text-amber-300'
                        : 'bg-rose-500/20 text-rose-300'
                    }`}
                  >
                    {student.status}
                  </span>
                </button>
              ))}
            </div>
          </>
        ) : (
          <div className="flex-1 space-y-2 text-[9px]">
            <div className="rounded-xl bg-gradient-to-br from-amber-500/25 to-orange-500/20 border border-amber-400/30 p-3 text-center">
              <div className="text-[8px] uppercase text-amber-200">Attendance Rate</div>
              <div className="mt-0.5 text-2xl font-extrabold text-amber-300">
                {Math.round((presentCount / roster.length) * 100)}%
              </div>
              <div className="mt-0.5 text-[8px] text-slate-300">Stored locally via sqflite</div>
            </div>
            <div className="rounded-lg bg-white/6 p-2 flex justify-between">
              <span className="text-slate-400">SQLite Audit</span>
              <span className="inline-flex items-center gap-1 text-emerald-300 font-bold">
                <Check className="h-3 w-3" aria-hidden="true" /> Verified
              </span>
            </div>
            <div className="rounded-lg bg-white/6 p-2 flex justify-between">
              <span className="text-slate-400">CSV Export</span>
              <span className="font-bold text-amber-300">Ready</span>
            </div>
          </div>
        )}
      </div>

      <div className="mt-2 grid grid-cols-2 gap-1 rounded-2xl border border-white/10 bg-white/6 p-1 text-[9px] font-bold">
        <button
          type="button"
          onClick={() => setTab('roster')}
          className={`rounded-xl py-1.5 cursor-pointer ${
            tab === 'roster' ? 'bg-amber-400 text-black' : 'text-slate-400 hover:text-white'
          }`}
        >
          Roster
        </button>
        <button
          type="button"
          onClick={() => setTab('stats')}
          className={`rounded-xl py-1.5 cursor-pointer ${
            tab === 'stats' ? 'bg-amber-400 text-black' : 'text-slate-400 hover:text-white'
          }`}
        >
          Summary
        </button>
      </div>
    </PhoneShell>
  );
}

function renderMobileScreen(projectId: string) {
  switch (projectId) {
    case 'pilonmagic':
      return <PilonMagicScreen />;
    case 'weather-app':
      return <WeatherScreen />;
    case 'mini-social':
      return <MiniSocialScreen />;
    case 'expense-tracker':
      return <ExpenseTrackerScreen />;
    case 'smart-attendance':
    default:
      return <SmartAttendanceScreen />;
  }
}

export default function MobileAppsShowcase({ onSelectProject }: MobileAppsShowcaseProps) {
  const mobileProjects = PROJECTS.filter((p) => p.id !== 'ai-assistant');
  const [activeIndex, setActiveIndex] = useState(0);
  const cardRefs = useRef<(HTMLElement | null)[]>([]);

  // 11. Desktop sticky phone follows the project card currently being read
  useEffect(() => {
    const cards = cardRefs.current.filter((el): el is HTMLElement => el !== null);
    if (cards.length === 0) return;

    let rafId = 0;

    const pickClosestCard = () => {
      rafId = 0;
      const midY = window.innerHeight * 0.45;
      let bestIdx = 0;
      let bestDist = Infinity;

      for (let i = 0; i < cards.length; i++) {
        const rect = cards[i].getBoundingClientRect();
        const center = rect.top + rect.height * 0.5;
        const dist = Math.abs(center - midY);
        if (dist < bestDist) {
          bestDist = dist;
          bestIdx = i;
        }
      }
      setActiveIndex(bestIdx);
    };

    const observer = new IntersectionObserver(
      () => {
        if (!rafId) rafId = requestAnimationFrame(pickClosestCard);
      },
      { threshold: [0.2, 0.5, 0.8] }
    );

    cards.forEach((c) => observer.observe(c));
    const onScroll = () => {
      if (!rafId) rafId = requestAnimationFrame(pickClosestCard);
    };
    window.addEventListener('scroll', onScroll, { passive: true });

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      observer.disconnect();
      window.removeEventListener('scroll', onScroll);
    };
  }, []);

  const activeProject = mobileProjects[activeIndex] || mobileProjects[0];

  return (
    <section id="projects" className="py-14 sm:py-20 lg:py-24 border-t border-[var(--border-subtle)]">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 space-y-8 sm:space-y-10">
        {/* Section Header */}
        <ScrollReveal className="max-w-2xl space-y-2">
          <p className="text-xs font-mono-label font-semibold uppercase tracking-[0.16em] text-[var(--text-muted)]">
            02 / Mobile Portfolio
          </p>
          <h2 className="section-display-title font-extrabold tracking-tight text-[var(--text-primary)]">
            Mobile apps I&apos;ve{' '}
            <span className="font-serif-italic text-[var(--accent-coral-text)]">
              built and shipped.
            </span>
          </h2>
          <p className="text-sm text-[var(--text-secondary)]">
            Production and independent cross-platform Flutter applications engineered for responsive UI, offline-first reliability, and real-time data workflows.
          </p>
        </ScrollReveal>

        {/* Desktop 2-Column Sticky Showcase + Mobile Inline Fallback */}
        <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12">
          {/* Left Column: Stacked Project Cards */}
          <div className="space-y-8 lg:col-span-8">
            {mobileProjects.map((project, index) => {
              const wash = WASH_CLASSES[index % WASH_CLASSES.length];
              const indexLabel = `0${index + 1}`;
              const isCurrent = index === activeIndex;

              return (
                <ScrollReveal key={project.id} delay={index * 60}>
                  <article
                    ref={(el) => {
                      cardRefs.current[index] = el;
                    }}
                    className="space-y-6"
                  >
                    <div
                      className={`surface-card spotlight-card ${wash} min-w-0 rounded-3xl p-5 sm:p-8 space-y-4 transition-all duration-300 ${
                        isCurrent ? 'lg:ring-1 lg:ring-[var(--border-strong)]' : ''
                      }`}
                    >
                      <div className="flex flex-wrap items-center gap-2.5 text-xs">
                        <span className="font-mono-label font-bold text-[var(--text-muted)]">
                          {indexLabel}
                        </span>
                        <span
                          className="rounded-full px-2.5 py-0.5 text-[10px] font-mono-label font-bold uppercase tracking-wider text-white"
                          style={{
                            backgroundColor:
                              project.accentColor === '#C6FF5E' ? '#059669' : project.accentColor,
                          }}
                        >
                          {project.badge}
                        </span>
                        <span className="text-[11px] font-medium text-[var(--text-muted)]">
                          Android &amp; iOS
                        </span>
                      </div>

                      <div>
                        <h3 className="text-xl font-extrabold tracking-tight text-[var(--text-primary)] sm:text-2xl">
                          {project.title}
                        </h3>
                        <p className="mt-0.5 text-xs font-semibold text-[var(--text-muted)]">
                          {project.subtitle}
                        </p>
                      </div>

                      <p className="text-sm leading-relaxed text-[var(--text-secondary)]">
                        {project.longDescription}
                      </p>

                      <ul className="space-y-1.5 text-xs text-[var(--text-secondary)]">
                        {project.features.slice(0, 4).map((feature) => (
                          <li key={feature} className="flex items-start gap-2">
                            <CheckCircle2
                              className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[var(--accent-coral-text)]"
                              aria-hidden="true"
                            />
                            <span>{feature}</span>
                          </li>
                        ))}
                      </ul>

                      <div className="flex flex-wrap gap-1.5 pt-1">
                        {project.technologies.map((tech) => (
                          <span
                            key={tech}
                            className="rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-2.5 py-1 text-[11px] font-medium text-[var(--text-secondary)]"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>

                      <div className="flex flex-wrap items-center gap-2.5 pt-2">
                        <button
                          type="button"
                          onClick={() => onSelectProject(project)}
                          className="magnetic-btn inline-flex items-center gap-1.5 rounded-xl bg-[var(--text-primary)] px-4 py-2.5 text-xs font-bold text-[var(--bg-surface)] hover:-translate-y-0.5 active:scale-95 cursor-pointer"
                        >
                          <Eye className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>Inspect App &amp; Specs</span>
                        </button>

                        <a
                          href={project.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 rounded-xl border border-[var(--border-strong)] bg-[var(--bg-surface)] px-4 py-2.5 text-xs font-bold text-[var(--text-primary)] transition-all hover:-translate-y-0.5 hover:border-[var(--text-primary)] no-underline"
                        >
                          <span>GitHub Source</span>
                          <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                        </a>
                      </div>
                    </div>

                    {/* Inline Phone on Mobile/Tablet (< lg) */}
                    <div className="flex flex-col items-center lg:hidden">
                      <div className="w-full max-w-[228px]">
                        {renderMobileScreen(project.id)}
                      </div>
                      <button
                        type="button"
                        onClick={() => onSelectProject(project)}
                        className="mt-2.5 inline-flex items-center gap-1 text-[11px] font-semibold text-[var(--text-muted)] transition-colors hover:text-[var(--accent-coral-text)] cursor-pointer"
                      >
                        <span>Tap tabs inside screen · View case study</span>
                        <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                      </button>
                    </div>
                  </article>
                </ScrollReveal>
              );
            })}
          </div>

          {/* 11. Desktop Sticky Side Phone synchronized to active project card */}
          <div className="hidden lg:flex lg:col-span-4 lg:sticky lg:top-20 flex-col items-center">
            <div key={activeProject.id} className="phone-screen-enter w-full max-w-[228px]">
              {renderMobileScreen(activeProject.id)}
            </div>

            {/* Project Switcher Dots + Active Title */}
            <div className="mt-4 flex flex-col items-center gap-2 text-center">
              <div className="flex items-center gap-1.5" role="group" aria-label="Active mobile app preview">
                {mobileProjects.map((p, idx) => (
                  <button
                    key={p.id}
                    type="button"
                    onClick={() => setActiveIndex(idx)}
                    aria-label={`Show ${p.title} screen`}
                    aria-pressed={idx === activeIndex}
                    className={`h-2 rounded-full transition-all cursor-pointer ${
                      idx === activeIndex
                        ? 'w-6 bg-[var(--accent-coral)]'
                        : 'w-2 bg-[var(--border-strong)] hover:bg-[var(--text-muted)]'
                    }`}
                  />
                ))}
              </div>
              <button
                type="button"
                onClick={() => onSelectProject(activeProject)}
                className="inline-flex items-center gap-1 text-xs font-bold text-[var(--text-primary)] transition-colors hover:text-[var(--accent-coral-text)] cursor-pointer"
              >
                <span>{activeProject.title}</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
              <span className="text-[11px] text-[var(--text-muted)]">
                Syncs as you scroll · Tap tabs inside phone
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
