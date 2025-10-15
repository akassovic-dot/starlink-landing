// StarlinkLanding.jsx
// React + Tailwind single-file landing page component
// INŠTRUKCIE: Nahraď hodnotu AFFILIATE_URL svojím affiliate odkazom z Alzy.

import React from 'react';

const AFFILIATE_URL = 'https://www.alza.sk/starlink?IDP=TU_VLOZ_AFF_LINK'; // <-- replace with your affiliate link

export default function StarlinkLanding() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-900 to-slate-800 text-slate-100 antialiased">
      <header className="max-w-6xl mx-auto px-6 py-6 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-gradient-to-tr from-indigo-400 to-cyan-300 rounded-full flex items-center justify-center text-slate-900 font-bold">S</div>
          <div>
            <h1 className="text-xl font-semibold">Starlink na Alze</h1>
            <p className="text-sm text-slate-300">Rýchly satelitný internet pre každú lokalitu</p>
          </div>
        </div>
        <nav className="hidden md:flex gap-6 text-sm text-slate-300">
          <a href="#features" className="hover:text-white">Výhody</a>
          <a href="#how" className="hover:text-white">Ako to funguje</a>
          <a href="#compare" className="hover:text-white">Porovnanie</a>
          <a href="#faq" className="hover:text-white">FAQ</a>
        </nav>
        <div className="flex items-center gap-3">
          <a href={AFFILIATE_URL} target="_blank" rel="noopener noreferrer nofollow" className="hidden md:inline-block bg-emerald-400 text-slate-900 px-4 py-2 rounded-lg font-medium shadow-md hover:scale-105 transition">Kúpiť cez Alzu</a>
          <button className="md:hidden p-2 rounded-md bg-white/5">☰</button>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-6">
        {/* HERO */}
        <section className="grid grid-cols-1 md:grid-cols-2 gap-10 items-center py-12">
          <div>
            <h2 className="text-4xl md:text-5xl font-extrabold leading-tight">
              Internet z vesmíru.<br />Spoľahlivý. Rýchly. Dostupný.
            </h2>
            <p className="mt-6 text-slate-300 max-w-xl">Starlink prinesie vysokorýchlostný internet tam, kde kábly zlyhávajú. Ideálne pre vidiek, chaty, lodnú dopravu alebo tam, kde chcete stabilné pripojenie bez kompromisov.</p>

            <div className="mt-8 flex gap-4">
              <a href={AFFILIATE_URL} target="_blank" rel="noopener noreferrer nofollow" className="inline-block bg-emerald-400 text-slate-900 px-6 py-3 rounded-xl font-semibold shadow-lg hover:scale-105 transition">Kúpiť cez Alzu</a>
              <a href="#how" className="inline-block border border-white/10 px-5 py-3 rounded-xl text-sm text-slate-200 hover:bg-white/3 transition">Ako to funguje</a>
            </div>

            <div className="mt-8 flex flex-wrap gap-4 text-sm text-slate-400">
              <div className="flex items-center gap-3"><span className="font-medium text-slate-200">Rýchlosti</span> až do 300+ Mbps</div>
              <div className="flex items-center gap-3"><span className="font-medium text-slate-200">Latencia</span> nízka pre satelitný internet</div>
              <div className="flex items-center gap-3"><span className="font-medium text-slate-200">Inštalácia</span> jednoduchá bez odborníka</div>
            </div>
          </div>

          <div className="order-first md:order-last">
            <div className="relative mx-auto w-full max-w-md aspect-[4/3] bg-gradient-to-tr from-indigo-700 via-cyan-700 to-emerald-600 rounded-2xl shadow-2xl overflow-hidden">
              {/* decorative satelite + beams */}
              <svg viewBox="0 0 600 400" className="w-full h-full opacity-90 mix-blend-screen">
                <defs>
                  <radialGradient id="g1" cx="30%" cy="20%" r="80%">
                    <stop offset="0%" stopColor="#fff" stopOpacity="0.85" />
                    <stop offset="100%" stopColor="#fff" stopOpacity="0" />
                  </radialGradient>
                </defs>
                <rect width="600" height="400" fill="url(#g1)" />
                <g transform="translate(150,120) scale(1.1)">
                  <circle cx="210" cy="80" r="10" fill="#fff" />
                  <g transform="translate(50,5)">
                    <rect x="0" y="0" width="120" height="36" rx="6" fill="#e6eefc" opacity="0.12" />
                    <rect x="-28" y="-8" width="20" height="12" rx="2" fill="#fff" opacity="0.15" transform="rotate(-22)" />
                  </g>
                </g>
              </svg>
            </div>
          </div>
        </section>

        {/* FEATURES */}
        <section id="features" className="py-10">
          <h3 className="text-2xl font-bold">Prečo zvoliť Starlink?</h3>
          <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="p-6 bg-white/5 rounded-2xl backdrop-blur-sm">
              <h4 className="font-semibold text-lg">Pokrytie tam, kde treba</h4>
              <p className="mt-3 text-sm text-slate-300">Satelitné pole zabezpečuje pripojenie aj v odľahlých oblastiach bez optiky alebo DSL.</p>
            </div>
            <div className="p-6 bg-white/5 rounded-2xl backdrop-blur-sm">
              <h4 className="font-semibold text-lg">Jednoduchá inštalácia</h4>
              <p className="mt-3 text-sm text-slate-300">Stačí namontovať parabolu, pripojiť napájanie a router — väčšinou bez potreby technika.</p>
            </div>
            <div className="p-6 bg-white/5 rounded-2xl backdrop-blur-sm">
              <h4 className="font-semibold text-lg">Vysoké rýchlosti</h4>
              <p className="mt-3 text-sm text-slate-300">Vhodné pre streaming, videohovory, prácu z domu aj náročnejšie aplikácie.</p>
            </div>
          </div>
        </section>

        {/* HOW IT WORKS */}
        <section id="how" className="py-10">
          <h3 className="text-2xl font-bold">Ako to funguje</h3>
          <ol className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-6">
            <li className="p-6 bg-white/5 rounded-2xl"> 
              <div className="text-3xl font-bold">1</div>
              <h4 className="mt-3 font-semibold">Objednáš cez Alzu</h4>
              <p className="mt-2 text-sm text-slate-300">Klikni na tlačidlo „Kúpiť cez Alzu" a dokonči objednávku cez ich stránku.</p>
            </li>
            <li className="p-6 bg-white/5 rounded-2xl"> 
              <div className="text-3xl font-bold">2</div>
              <h4 className="mt-3 font-semibold">Doručenie a inštalácia</h4>
              <p className="mt-2 text-sm text-slate-300">Balík obsahuje parabolu (dish), stojan a napájací adaptér — inštalácia je jednoduchá.</p>
            </li>
            <li className="p-6 bg-white/5 rounded-2xl"> 
              <div className="text-3xl font-bold">3</div>
              <h4 className="mt-3 font-semibold">Pripoj a surfuj</h4>
              <p className="mt-2 text-sm text-slate-300">Zapni zariadenie, pripoj sa cez Wi‑Fi a užívaj rýchly internet.</p>
            </li>
          </ol>
        </section>

        {/* COMPARISON */}
        <section id="compare" className="py-10">
          <h3 className="text-2xl font-bold">Rýchle porovnanie</h3>
          <div className="mt-6 overflow-x-auto bg-white/3 rounded-xl p-4">
            <table className="w-full text-left table-auto">
              <thead>
                <tr className="text-slate-300 text-sm">
                  <th className="p-3">Funkcia</th>
                  <th className="p-3">Starlink</th>
                  <th className="p-3">Klasický ADSL / LTE</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-t border-white/6">
                  <td className="p-3">Dostupnosť</td>
                  <td className="p-3">Väčšinou tam, kde sú satelity</td>
                  <td className="p-3">Závislé od miestnej infraštruktúry</td>
                </tr>
                <tr className="border-t border-white/6">
                  <td className="p-3">Rýchlosť</td>
                  <td className="p-3">Vysoká (100–300+ Mbps)</td>
                  <td className="p-3">Nízka až stredná</td>
                </tr>
                <tr className="border-t border-white/6">
                  <td className="p-3">Inštalácia</td>
                  <td className="p-3">Jednoduchá — montáž paraboly</td>
                  <td className="p-3">Môže vyžadovať technika</td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>

        {/* CTA BANNER */}
        <section className="py-12">
          <div className="rounded-2xl bg-gradient-to-r from-emerald-500/20 to-cyan-500/10 p-8 flex flex-col md:flex-row items-center justify-between gap-6">
            <div>
              <h4 className="text-2xl font-bold">Pripravený na rýchly internet?</h4>
              <p className="mt-2 text-slate-300">Nakúp Starlink priamo cez Alzu a zabezpeč si pripojenie bez kompromisov.</p>
            </div>
            <div className="flex gap-4">
              <a href={AFFILIATE_URL} target="_blank" rel="noopener noreferrer nofollow" className="px-6 py-3 bg-emerald-400 rounded-xl font-semibold text-slate-900 shadow-md hover:scale-105 transition">Kúpiť cez Alzu</a>
              <a href="#faq" className="px-6 py-3 border border-white/10 rounded-xl text-slate-200">Viac info</a>
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section id="faq" className="py-10">
          <h3 className="text-2xl font-bold">Často kladené otázky</h3>
          <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-6">
            <details className="bg-white/5 p-4 rounded-xl">
              <summary className="cursor-pointer font-medium">Ako dlho trvá dodanie?</summary>
              <p className="mt-2 text-slate-300 text-sm">Dodacie lehoty závisia od Alzy — pri objednávke skontroluj informácie v košíku alebo v potvrdení objednávky.</p>
            </details>
            <details className="bg-white/5 p-4 rounded-xl">
              <summary className="cursor-pointer font-medium">Je potrebný odborný servis na inštaláciu?</summary>
              <p className="mt-2 text-slate-300 text-sm">Vo väčšine prípadov nie — inštalácia je navrhnutá pre jednoduché samoinštalovanie. V prípade zložitých strešných montáží môže byť odporúčaná pomoc odborníka.</p>
            </details>
            <details className="bg-white/5 p-4 rounded-xl">
              <summary className="cursor-pointer font-medium">Funguje v zime?</summary>
              <p className="mt-2 text-slate-300 text-sm">Áno — zariadenie je navrhnuté pre rôzne klimatické podmienky. Pri silnom snehu odporúčame pravidelné odstránenie nánosov z paraboly.</p>
            </details>
            <details className="bg-white/5 p-4 rounded-xl">
              <summary className="cursor-pointer font-medium">Môžem si produkt vrátiť?</summary>
              <p className="mt-2 text-slate-300 text-sm">Podmienky vrátenia sa riadia obchodnými podmienkami Alzy — over si ich priamo na stránke pred nákupom.</p>
            </details>
          </div>
        </section>

      </main>

      <footer className="mt-12 border-t border-white/6 py-8">
        <div className="max-w-6xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-sm text-slate-400">© {new Date().getFullYear()} Starlink na Alze — affiliate stránka. Tento web obsahuje affiliate odkazy; ak cez ne nakúpiš, môžem získať províziu bez dopadu na cenu.</p>
          <div className="flex gap-4 items-center">
            <a href={AFFILIATE_URL} target="_blank" rel="noopener noreferrer nofollow" className="text-sm bg-emerald-400 text-slate-900 px-4 py-2 rounded-lg">Kúpiť cez Alzu</a>
            <a href="#" className="text-sm text-slate-300 hover:underline">Súkromie</a>
          </div>
        </div>
      </footer>

    </div>
  );
}
