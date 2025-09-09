'use client';

import { useEffect, useState, useCallback } from 'react';
import './globals.css';

export default function MHTraxxLanding() {
  const [current, setCurrent] = useState('hero');
  const [lightboxSrc, setLightboxSrc] = useState<string | null>(null);

  useEffect(() => {
    const ids = ['hero','sluzby','flotila','reference','o-nas','kontakt'];
    const els = ids.map(id => document.getElementById(id)).filter(Boolean) as HTMLElement[];

    const io = new IntersectionObserver((entries) => {
      const visible = entries
        .filter(e => e.isIntersecting)
        .sort((a,b) => b.intersectionRatio - a.intersectionRatio);
      if (visible[0]) setCurrent(visible[0].target.id);
    }, { rootMargin: '-50% 0px -40% 0px', threshold: [0, 0.25, 0.5, 0.75, 1] });

    els.forEach(el => io.observe(el));
    return () => io.disconnect();
  }, []);

  const linkCls = useCallback((id: string) => (
    `hover:text-[#FF6B00] ${current === id ? 'text-[#FF6B00]' : ''}`
  ), [current]);

  const openLightbox = (src: string) => setLightboxSrc(src);
  const closeLightbox = () => setLightboxSrc(null);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') closeLightbox(); };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  return (
    <div className="min-h-screen" style={{scrollBehavior:'smooth'}}>
      {/* HEADER */}
      <header className="fixed top-0 inset-x-0 z-50 transition-colors bg-white/80 backdrop-blur border-b border-[#E6E9EC]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex h-16 items-center justify-between">
            <div className="flex items-center gap-3">
              <img src="/Logo_MHTraxx.png" alt="MHTraxx" className="h-9 w-auto drop-shadow" loading="eager" />
            </div>
            <nav className="hidden md:flex items-center gap-6 text-sm font-medium">
              <a href="#hero" className={linkCls('hero')}>Domů</a>
              <a href="#sluzby" className={linkCls('sluzby')}>Služby</a>
              <a href="#flotila" className={linkCls('flotila')}>Flotila</a>
              <a href="#reference" className={linkCls('reference')}>Reference</a>
              <a href="#o-nas" className={linkCls('o-nas')}>O nás</a>
              <a href="#kontakt" className={linkCls('kontakt')}>Kontakt</a>
            </nav>
            <a href="#kontakt" className="rounded-2xl bg-[#FF6B00] px-4 py-2 text-white font-semibold shadow hover:bg-[#e55f00]">Poptat přepravu</a>
          </div>
        </div>
      </header>

      {/* HERO */}
      <section id="hero" className="relative h-[90vh] min-h-[560px] w-full overflow-hidden mt-16">
        <div
          className="absolute inset-0 bg-fixed bg-cover bg-center"
          style={{backgroundImage: "url('/templatemo_525_the_town/img/the-town-bg-01.jpg')"}}
        />
        <div className="absolute inset-0 bg-[#1A3C6C]/80" />
        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 h-full flex items-center">
          <div className="max-w-3xl">
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-tight text-white drop-shadow">Expresní doprava do 3,5 t po celé EU</h1>
            <p className="mt-5 text-white/90 text-lg">Přímé doručení bez překládky. Reakce do 15 minut. Pojištění nákladu a GPS tracking samozřejmostí.</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href="#sluzby" className="rounded-2xl bg-white text-[#1A3C6C] px-5 py-3 font-semibold shadow hover:bg-[#E6E9EC]">Co nabízíme</a>
              <a href="#kontakt" className="rounded-2xl bg-[#FF6B00] text-white px-5 py-3 font-semibold shadow hover:bg-[#e55f00]">Nezávazná poptávka</a>
            </div>
          </div>
        </div>
      </section>

      {/* SLUZBY */}
      <section id="sluzby" className="py-20 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid md:grid-cols-2 gap-10 items-center">
          <div>
            <h2 className="text-3xl font-extrabold tracking-tight">S čím vám pomůžeme</h2>
            <p className="mt-4 text-[#1A3C6C]/80">Expresní přeprava dodávkou do 3,5 t – direct jízdy, plánované rozvozy a speciální zacházení pro citlivé zásilky.</p>
            <ul className="mt-6 space-y-3">
              {[
                'Direct / Just‑in‑time – přímá trasa A→B, bez překládky',
                'Plánované rozvozy – pravidelné linky i jednorázové projekty',
                'Speciální zacházení – foto-dokumentace, pojištění, zabezpečení',
              ].map((t,i)=> (
                <li key={i} className="flex gap-3"><span className="mt-2 h-2 w-2 rounded-full bg-[#FF6B00]"/><span>{t}</span></li>
              ))}
            </ul>
          </div>
          <div className="rounded-3xl overflow-hidden shadow ring-1 ring-black/5">
            <img src="/templatemo_525_the_town/img/the-town-01.jpg" alt="Ilustrace služeb" className="w-full h-full object-cover" loading="lazy" />
          </div>
        </div>
      </section>

      {/* FLOTILA */}
      <section id="flotila" className="py-20 bg-[#E6E9EC]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-extrabold tracking-tight">Naše flotila</h2>
          <p className="mt-3 text-[#1A3C6C]/80 max-w-3xl">Citroën Jumper L3H2 (2.2 HDi, 165 HP) – výdřeva nákladového prostoru, couvací kamera a senzory. V ČR užitečné zatížení až 1 400 kg, v rámci EU do 500 kg.</p>
          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {[
              {k:'Užitečné zatížení (CZ)', v:'až 1 400 kg'},
              {k:'Užitečné zatížení (EU)', v:'do 500 kg'},
              {k:'Rozměr ložného prostoru', v:'L3H2 (délka 3,7 m)'},
              {k:'Karoserie', v:'skříň / plachta'},
              {k:'Výbava', v:'klima, tempomat, el. okna a zrcátka'},
              {k:'Bezpečnost', v:'kamera + senzory, ochrana nárazníku'},
            ].map((f,i)=> (
              <div key={i} className="rounded-2xl bg-white border border-[#E6E9EC] p-6">
                <p className="text-xs text-[#1A3C6C]/70">{f.k}</p>
                <p className="text-lg font-semibold">{f.v}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* REFERENCE + LIGHTBOX */}
      <section id="reference" className="py-20 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-extrabold tracking-tight">Reference & kvalita</h2>
          <p className="mt-3 text-[#1A3C6C]/80 max-w-3xl">Dlouhodobá spolupráce s výrobními firmami, automotive i e‑commerce. Na vyžádání poskytneme kontakty pro ověření.</p>
          <div className="mt-8 grid gap-6 sm:grid-cols-2 md:grid-cols-3">
            {['01','02','03','04','05','06'].map((n)=> {
              const src = `/templatemo_525_the_town/img/gallery-img-${n}.jpg`;
              return (
                <button key={n} onClick={() => setLightboxSrc(src)} className="group overflow-hidden rounded-2xl border border-[#E6E9EC] focus:outline-none focus:ring-2 focus:ring-[#FF6B00]">
                  <img src={src} alt={`Reference ${n}`} className="w-full h-48 object-cover group-hover:scale-105 transition" loading="lazy" />
                </button>
              );
            })}
          </div>
          <div className="mt-8 grid gap-6 md:grid-cols-3">
            {[{t:'On‑time delivery',d:'98,6 %'},{t:'Poškození zásilky',d:'0,0 %'},{t:'Reakce na poptávku',d:'< 15 min'}].map((c,i)=> (
              <div key={i} className="rounded-2xl border border-[#E6E9EC] p-6 bg-[#F7F8F9] text-center">
                <p className="text-sm text-[#1A3C6C]/70">{c.t}</p>
                <p className="text-3xl font-extrabold mt-1">{c.d}</p>
              </div>
            ))}
          </div>
        </div>

        {lightboxSrc && (
          <div className="fixed inset-0 z-[60] bg-black/80 flex items-center justify-center p-4" onClick={() => setLightboxSrc(null)} role="dialog" aria-modal="true">
            <img src={lightboxSrc} alt="Náhled" className="max-h-[90vh] max-w-[90vw] rounded-xl shadow-2xl" onClick={(e)=>e.stopPropagation()} loading="eager" />
            <button onClick={() => setLightboxSrc(null)} className="absolute top-4 right-4 rounded-full bg-white/90 px-3 py-1 text-[#1A3C6C] font-semibold shadow hover:bg-white" aria-label="Zavřít">Zavřít</button>
          </div>
        )}
      </section>

      {/* ABOUT */}
      <section id="o-nas" className="py-20 bg-[#E6E9EC]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid md:grid-cols-2 gap-10 items-center">
          <div>
            <h2 className="text-3xl font-extrabold tracking-tight">Kdo jsme</h2>
            <p className="mt-4 text-[#1A3C6C]/80">MHTraxx je rodinná dopravní společnost založená na férovém jednání, přesnosti a rychlosti. Každá zakázka má svého odpovědného člověka, který se vám věnuje od poptávky až po potvrzené doručení.</p>
            <ul className="mt-6 space-y-2 text-sm">
              {[
                'Sídlo: Praha • Působnost: celá EU',
                'IČO: 86612549 • DIČ: CZ7912100185',
                'Adresa: Korunní 2569/108, 101 00 Praha 10',
                'Pojištění odpovědnosti dopravce: ANO',
                'Preferovaná fakturace: 14 dní (dohodou)'
              ].map((x,i)=> (
                <li key={i} className="flex items-start gap-2"><span className="mt-1 h-2 w-2 rounded-full bg-[#FF6B00]" />{x}</li>
              ))}
            </ul>
          </div>
          <div className="rounded-3xl border border-[#E6E9EC] bg-white p-6 shadow-sm">
            <h3 className="font-bold text-lg">Proč MHTraxx</h3>
            <div className="mt-4 grid grid-cols-2 gap-4 text-sm">
              {[
                {h:'Transparentní ceny', p:'Jasný výpočet: km × sazba + mýta.'},
                {h:'Rychlá komunikace', p:'Telefon/WhatsApp/Email – reagujeme do 15 min.'},
                {h:'Bezpečí nákladu', p:'Pojištění + fotodokumentace nakládky/vykládky.'},
                {h:'Flexibilita', p:'K dispozici i o víkendu a svátcích.'}
              ].map((b,i)=> (
                <div key={i} className="rounded-xl border border-[#E6E9EC] p-4 bg-[#F7F8F9]">
                  <p className="font-semibold">{b.h}</p>
                  <p className="mt-1 text-[#1A3C6C]/80">{b.p}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CONTACT */}
      <section id="kontakt" className="py-20 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <h2 className="text-3xl font-extrabold tracking-tight">Poptávka & kontakt</h2>
            <p className="mt-3 text-[#1A3C6C]/80">Dejte nám pár detailů a obratem se ozveme s konkrétní nabídkou. Pro urgentní zásilky volejte rovnou.</p>
          </div>
          <div className="mt-8 grid md:grid-cols-3 gap-6">
            <div className="md:col-span-2 rounded-2xl border border-[#E6E9EC] p-6 bg-[#F7F8F9]">
              <form className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-sm text-[#1A3C6C]/80">Jméno a firma</label>
                  <input className="mt-1 w-full rounded-xl border border-[#1A3C6C]/30 px-4 py-2 focus:outline-none focus:ring-2 focus:ring-[#FF6B00]" placeholder="Jan Novák, ACME a.s." />
                </div>
                <div>
                  <label className="text-sm text-[#1A3C6C]/80">Email</label>
                  <input type="email" className="mt-1 w-full rounded-xl border border-[#1A3C6C]/30 px-4 py-2 focus:outline-none focus:ring-2 focus:ring-[#FF6B00]" placeholder="jan@firma.cz" />
                </div>
                <div>
                  <label className="text-sm text-[#1A3C6C]/80">Telefon</label>
                  <input className="mt-1 w-full rounded-xl border border-[#1A3C6C]/30 px-4 py-2 focus:outline-none focus:ring-2 focus:ring-[#FF6B00]" placeholder="+420 721 221 022" />
                </div>
                <div>
                  <label className="text-sm text-[#1A3C6C]/80">Termín vyzvednutí</label>
                  <input type="date" className="mt-1 w-full rounded-xl border border-[#1A3C6C]/30 px-4 py-2 focus:outline-none focus:ring-2 focus:ring-[#FF6B00]" />
                </div>
                <div className="sm:col-span-2">
                  <label className="text-sm text-[#1A3C6C]/80">Trasa / detaily zásilky</label>
                  <textarea rows={4} className="mt-1 w-full rounded-xl border border-[#1A3C6C]/30 px-4 py-2 focus:outline-none focus:ring-2 focus:ring-[#FF6B00]" placeholder="Odkud–Kam, hmotnost, rozměry, načasování…" />
                </div>
                <div className="sm:col-span-2 flex items-center gap-3">
                  <button type="button" className="rounded-2xl bg-[#FF6B00] px-5 py-3 font-semibold text-white hover:bg-[#e55f00]">Odeslat poptávku</button>
                  <a href="tel:+420721221022" className="rounded-2xl border border-[#1A3C6C] px-5 py-3 font-semibold hover:text-[#FF6B00] hover:border-[#FF6B00]">Volat: +420 721 221 022</a>
                </div>
                <p className="text-xs text-[#1A3C6C]/60 sm:col-span-2">Odesláním souhlasíte se zpracováním kontaktních údajů pro účely nabídky dopravy.</p>
              </form>
            </div>
            <div className="rounded-2xl border border-[#E6E9EC] p-6 bg-[#F7F8F9]">
              <h3 className="font-semibold">Rychlý kontakt</h3>
              <ul className="mt-3 space-y-2 text-sm">
                <li><span className="text-[#1A3C6C]/70">Dispečink: </span><a className="font-semibold hover:text-[#FF6B00]" href="tel:+420721221022">+420 721 221 022</a></li>
                <li><span className="text-[#1A3C6C]/70">Email: </span><a className="font-semibold hover:text-[#FF6B00]" href="mailto:transportation@mhtraxx.eu">transportation@mhtraxx.eu</a></li>
                <li><span className="text-[#1A3C6C]/70">Adresa: </span><span className="font-semibold">Milan Harušťák – MHTraxx, Korunní 2569/108, 101 00 Praha 10</span></li>
                <li><span className="text-[#1A3C6C]/70">IČO: </span><span className="font-semibold">86612549</span></li>
                <li><span className="text-[#1A3C6C]/70">DIČ: </span><span className="font-semibold">CZ7912100185</span></li>
              </ul>
              <div className="mt-6 rounded-xl bg-white border border-[#E6E9EC] p-4">
                <p className="text-xs text-[#1A3C6C]/80">Tip: Máte vlastní zasilatelský portál? Zřídíme přístup a napojení na Vaše workflow.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-[#1A3C6C] text-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="rounded-3xl border border-white/10 p-8 md:p-12 flex flex-col md:flex-row items-center justify-between gap-6">
            <div>
              <h3 className="text-2xl font-extrabold tracking-tight">Připraveni vyrazit?</h3>
              <p className="mt-2 text-[#E6E9EC]">Pošlete trasu a váhu – do 15 minut se ozveme s cenou a termínem.</p>
            </div>
            <a href="#kontakt" className="rounded-2xl bg-[#FF6B00] px-6 py-3 font-semibold text-white hover:bg-[#e55f00]">Poptat přepravu</a>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="py-10 bg-white border-t border-[#E6E9EC]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-sm text-[#1A3C6C]/70">© {new Date().getFullYear()} MHTraxx. Všechna práva vyhrazena.</p>
            <div className="text-sm text-[#1A3C6C]/70 flex items-center gap-3 flex-wrap justify-center">
              <a href="#op" className="hover:text-[#FF6B00]">Obchodní podmínky</a>
              <span className="mx-1">•</span>
              <a href="#gdpr" className="hover:text-[#FF6B00]">Ochrana osobních údajů</a>
              <span className="mx-1">•</span>
              <a href="/MHTraxx_GDPR_OP.pdf" className="inline-flex items-center gap-1 hover:text-[#FF6B00]" download target="_blank" rel="noopener noreferrer" title="Stáhnout PDF verzi (GDPR & OP)">
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4"><path d="M12 3a.75.75 0 0 1 .75.75v9.69l2.47-2.47a.75.75 0 1 1 1.06 1.06l-3.75 3.75a.75.75 0 0 1-1.06 0l-3.75-3.75a.75.75 0 1 1 1.06-1.06l2.47 2.47V3.75A.75.75 0 0 1 12 3Z" /><path d="M4.5 15.75a.75.75 0 0 1 .75.75v1.5A1.5 1.5 0 0 0 6.75 19.5h10.5a1.5 1.5 0 0 0 1.5-1.5v-1.5a.75.75 0 0 1 1.5 0v1.5A3 3 0 0 1 17.25 21H6.75A3 3 0 0 1 3.75 18v-1.5a.75.75 0 0 1 .75-.75Z"/></svg>
                PDF verze
              </a>
            </div>
          </div>
          <div className="mt-6 flex flex-col items-center gap-3">
            <img src="/Logo_MHTraxx.png" alt="MHTraxx logo" className="h-10 w-auto" loading="lazy" />
            <div className="text-xs text-[#1A3C6C]/60 text-center">
              Milan Harušťák – MHTraxx, Korunní 2569/108, 101 00 Praha 10
            </div>
          </div>
        </div>
      </footer>

      {/* TERMS & PRIVACY */}
      <section id="op" className="py-20 bg-white">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 space-y-6">
          <h2 className="text-2xl font-extrabold tracking-tight">Obchodní podmínky</h2>
          <p className="text-sm text-[#1A3C6C]/80">Tyto obchodní podmínky se vztahují na poskytování přepravních služeb společností MHTraxx.</p>
          <div className="space-y-4 text-sm text-[#1A3C6C]/80">
            <div>
              <h3 className="font-semibold">1. Objednávka a uzavření smlouvy</h3>
              <p>Objednávku přepravy lze učinit písemně (e-mail), telefonicky nebo prostřednictvím formuláře na webu. Smlouva o přepravě vzniká potvrzením objednávky dopravcem.</p>
            </div>
            <div>
              <h3 className="font-semibold">2. Ceny a platební podmínky</h3>
              <p>Cena přepravy je stanovena dle aktuálního ceníku nebo individuální nabídky. Standardní splatnost faktur je 14 dní, není-li dohodnuto jinak.</p>
            </div>
            <div>
              <h3 className="font-semibold">3. Povinnosti dopravce</h3>
              <p>Dopravce se zavazuje provést přepravu řádně a včas, s odbornou péčí a v souladu s platnými právními předpisy. Náklad je pojištěn dle Úmluvy CMR a vnitrostátní legislativy.</p>
            </div>
            <div>
              <h3 className="font-semibold">4. Povinnosti zákazníka</h3>
              <p>Zákazník odpovídá za správnost údajů uvedených v objednávce, včasné předání zásilky a řádné balení. V případě nepravdivých údajů nenese dopravce odpovědnost za vzniklé škody.</p>
            </div>
            <div>
              <h3 className="font-semibold">5. Reklamace</h3>
              <p>Reklamace musí být uplatněna písemně bez zbytečného odkladu, nejpozději do 7 dnů od dodání zásilky. Dopravce se zavazuje reklamaci vyřídit do 30 dnů.</p>
            </div>
            <div>
              <h3 className="font-semibold">6. Závěrečná ustanovení</h3>
              <p>Veškeré právní vztahy se řídí právním řádem České republiky. Soudní příslušnost je dle sídla společnosti MHTraxx.</p>
            </div>
          </div>
        </div>
      </section>

      <section id="gdpr" className="py-20 bg-[#E6E9EC]">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 space-y-6">
          <h2 className="text-2xl font-extrabold tracking-tight">Ochrana osobních údajů (GDPR)</h2>
          <p className="text-sm text-[#1A3C6C]/80">Společnost MHTraxx zpracovává osobní údaje v souladu s Nařízením EU 2016/679 (GDPR).</p>
          <div className="space-y-4 text-sm text-[#1A3C6C]/80">
            <div>
              <h3 className="font-semibold">1. Správce údajů</h3>
              <p>MHTraxx, IČO 86612549, DIČ CZ7912100185, se sídlem Praha. Kontakt: transportation@mhtraxx.eu, tel.: +420 721 221 022.</p>
            </div>
            <div>
              <h3 className="font-semibold">2. Rozsah zpracování</h3>
              <p>Zpracováváme jméno, kontaktní údaje, údaje o zásilce a platební údaje pouze pro účely plnění smlouvy a zákonných povinností.</p>
            </div>
            <div>
              <h3 className="font-semibold">3. Účel zpracování</h3>
              <p>Realizace přepravních služeb, fakturace, účetnictví, komunikace se zákazníkem, řešení reklamací a plnění zákonných povinností.</p>
            </div>
            <div>
              <h3 className="font-semibold">4. Doba uchování</h3>
              <p>Údaje jsou uchovávány po dobu trvání smluvního vztahu a dále po dobu vyžadovanou zákonem (např. účetní doklady 10 let).</p>
            </div>
            <div>
              <h3 className="font-semibold">5. Práva subjektů údajů</h3>
              <p>Máte právo na přístup, opravu, výmaz, omezení zpracování, přenositelnost a podání stížnosti u Úřadu pro ochranu osobních údajů.</p>
            </div>
            <div>
              <h3 className="font-semibold">6. Předávání údajů</h3>
              <p>Osobní údaje mohou být předávány smluvním partnerům (např. účetní, IT poskytovatelům) výhradně za účelem zajištění služeb. Údaje nejsou předávány mimo EU.</p>
            </div>
            <div>
              <h3 className="font-semibold">7. Cookies</h3>
              <p>Web využívá pouze technické cookies nezbytné pro funkčnost. Nepoužíváme cookies pro marketing ani sledování.</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
