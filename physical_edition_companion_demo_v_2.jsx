import React, { useEffect, useMemo, useState } from 'react';

// PHYSICAL EDITION INTERACTIVE — V12 STABLE
// Direction: V9 clarity + keynote motion + art-first premium DA

const artworks = [
  {
    id: 'lauryn',
    title: 'Lauryn Hill — Physical Edition',
    vertical: 'Music',
    partner: 'Spotify',
    partnerColor: '#1DB954',
    partnerText: '#07140b',
    image: 'https://i.imgur.com/5jgTIwg.jpeg',
    makingOf: 'https://i.imgur.com/xnhAg6x.jpeg',
    subtitle: 'Voice, memory and cultural legacy',
    reason:
      'Yann chose Lauryn Hill because she embodies authorship, independence, soul and cultural memory — an artist whose work still speaks across generations.',
    anecdote:
      'The piece opens a conversation about rare artists who become more than performers: they become cultural reference points.',
    layers: ['Voice-over', 'Cultural anecdotes', 'Studio making-of', 'Track references'],
    sponsorFeature: 'Discover the sound layer behind the artwork.',
    collectionTitle: 'Discover Lauryn Hill Discography',
    collectionGrid: 2,
    sponsorItems: [
      { title: 'The Score — Fugees', image: 'https://i.imgur.com/4dRSzZk.jpeg' },
      { title: 'The Miseducation of Lauryn Hill', image: 'https://i.imgur.com/t2jbx0Q.jpeg' },
    ],
  },
  {
    id: 'eddie',
    title: 'Eddie Murphy — Physical Edition',
    vertical: 'Movies',
    partner: 'Netflix',
    partnerColor: '#E50914',
    partnerText: '#ffffff',
    image: 'https://i.imgur.com/huxSYRg.jpeg',
    makingOf: 'https://i.imgur.com/B3oU2i8.jpeg',
    subtitle: 'Comedy, cinema and Black entertainment legacy',
    reason:
      'Yann chose Eddie Murphy because his career connects stand-up, cinema, charisma and global pop culture impact — entertainment as cultural power.',
    anecdote:
      'The work reframes Eddie Murphy not only as a comedian, but as one of the defining entertainment architects of modern Black cinema.',
    layers: ['Scene references', 'Career timeline', 'Making-of video', 'Cultural impact notes'],
    sponsorFeature: 'Discover Eddie Murphy filmography.',
    collectionTitle: 'Discover Eddie Murphy Filmography',
    collectionGrid: 3,
    sponsorItems: [
      { title: 'Beverly Hills Cop', image: 'https://i.imgur.com/hNCMl3b.jpeg' },
      { title: 'Nutty Professor', image: 'https://i.imgur.com/lxZ0YNS.jpeg' },
      { title: 'Coming to America', image: 'https://i.imgur.com/VIeo4St.jpeg' },
      { title: 'Raw', image: 'https://i.imgur.com/Zxtm5UA.jpeg' },
      { title: '48 Hours', image: 'https://i.imgur.com/0siFc0G.jpeg' },
      { title: 'Dolemite Is My Name', image: 'https://i.imgur.com/ngalR7O.jpeg' },
    ],
  },
  {
    id: 'serena',
    title: 'Serena Williams — Physical Edition',
    vertical: 'Sport',
    partner: 'Nike',
    partnerColor: '#111111',
    partnerText: '#ffffff',
    image: 'https://i.imgur.com/dp5zYxk.jpeg',
    makingOf: 'https://i.imgur.com/dp5zYxk.jpeg',
    subtitle: 'Performance, dominance and legacy',
    reason:
      'Yann chose Serena because she represents excellence under pressure: sport, style, identity, dominance and global cultural influence in one figure.',
    anecdote:
      'The work positions Serena as a cultural icon beyond trophies — a visual symbol of power, discipline and self-definition.',
    layers: ['Performance archive', 'Voice narration', 'Legacy timeline', 'Making-of clip'],
    sponsorFeature: 'Explore performance, style and legacy.',
    collectionTitle: 'Explore Serena Legacy',
    collectionGrid: 2,
    sponsorItems: [
      { title: 'Grand Slam moments', image: 'https://i.imgur.com/dp5zYxk.jpeg' },
      { title: 'Training mindset', image: 'https://i.imgur.com/dp5zYxk.jpeg' },
      { title: 'Style archive', image: 'https://i.imgur.com/dp5zYxk.jpeg' },
      { title: 'Legacy timeline', image: 'https://i.imgur.com/dp5zYxk.jpeg' },
    ],
  },
];

const steps = [
  { id: 'intro', label: 'Intro', title: 'Cultural OS' },
  { id: 'universe', label: 'Universe', title: 'Music / Movies / Sport' },
  { id: 'scan', label: 'Scan', title: 'Artwork Recognition' },
  { id: 'reveal', label: 'Reveal', title: 'Artwork Unlocked' },
  { id: 'experience', label: 'Experience', title: 'Experience Layer' },
  { id: 'makingof', label: 'Making-of', title: 'Making-of Video' },
  { id: 'partner', label: 'Partner', title: 'Brand Layer' },
  { id: 'memory', label: 'Memory', title: 'Memory Pass' },
  { id: 'proof', label: 'Proof', title: 'Operator Proof' },
];

const keynoteDurations = {
  intro: 4200,
  universe: 5200,
  scan: 5200,
  reveal: 4200,
  experience: 6200,
  makingof: 5200,
  partner: 6200,
  memory: 4800,
  proof: 6200,
};

function ArtworkImage({ src, alt, className = '' }) {
  return (
    <div className={`overflow-hidden bg-stone-200 ${className}`}>
      <img src={src} alt={alt} className="h-full w-full object-cover" />
    </div>
  );
}

function PhoneFrame({ children }) {
  return (
    <div className="mx-auto h-[730px] w-[395px] rounded-[3.1rem] border border-stone-300 bg-stone-950 p-3 shadow-2xl shadow-stone-950/20">
      <div className="flex h-full flex-col overflow-hidden rounded-[2.55rem] bg-[#f6f0e7]">
        <div className="flex items-center justify-center py-3">
          <div className="h-1.5 w-20 rounded-full bg-stone-300" />
        </div>
        <div className="flex-1 overflow-hidden">{children}</div>
      </div>
    </div>
  );
}

function Pill({ children, tone = 'light', style }) {
  const cls =
    tone === 'dark'
      ? 'rounded-full bg-stone-950 px-3 py-1.5 text-[10px] font-semibold uppercase tracking-[0.22em] text-white'
      : 'rounded-full bg-white px-3 py-1.5 text-[10px] font-semibold uppercase tracking-[0.22em] text-stone-500 shadow-sm';
  return (
    <div className={cls} style={style}>
      {children}
    </div>
  );
}

function MetricCard({ label, value }) {
  return (
    <div className="rounded-3xl bg-white p-4 shadow-sm">
      <div className="text-[10px] uppercase tracking-[0.22em] text-stone-400">{label}</div>
      <div className="mt-2 text-xl font-semibold tracking-[-0.04em] text-stone-950">{value}</div>
    </div>
  );
}

function IntroScreen({ goNext }) {
  return (
    <div className="flex h-full flex-col justify-between bg-[#f6f0e7] px-6 pb-8 pt-6 text-stone-950">
      <div>
        <div className="flex items-center justify-between">
          <Pill>Physical Edition</Pill>
          <div className="text-xs font-semibold text-stone-400">Demo Day Preview</div>
        </div>
        <h1 className="mt-9 text-5xl font-semibold leading-[0.92] tracking-[-0.075em]">
          Not a museum app.
          <br />A culture operating layer.
        </h1>
        <p className="mt-5 text-base leading-7 text-stone-600">
          Scan an artwork. Unlock its story, sound, making-of, memory and sponsor layer.
        </p>
      </div>
      <div className="space-y-3">
        <div className="rounded-[2rem] bg-white p-5 shadow-sm">
          <div className="text-sm font-semibold">The category exists. The taste does not.</div>
          <p className="mt-2 text-sm leading-6 text-stone-500">
            Physical Edition takes visitor technology and makes it cultural, desirable and scalable across entertainment.
          </p>
        </div>
        <button onClick={goNext} className="w-full rounded-2xl bg-stone-950 py-4 text-sm font-semibold text-white">
          Start keynote flow
        </button>
      </div>
    </div>
  );
}

function UniverseScreen({ setSelectedIndex, goScan }) {
  return (
    <div className="h-full bg-[#f6f0e7] px-6 pb-8 pt-5 text-stone-950">
      <div className="text-xs font-semibold uppercase tracking-[0.28em] text-[#9b5a2e]">Entertainment universe</div>
      <h2 className="mt-4 text-4xl font-semibold leading-none tracking-[-0.065em]">One system. Three cultural worlds.</h2>
      <p className="mt-4 text-sm leading-6 text-stone-600">
        Music, movies and sport become interactive cultural objects inside the same companion logic.
      </p>
      <div className="mt-6 space-y-3">
        {artworks.map((artwork, index) => (
          <button
            key={artwork.id}
            onClick={() => {
              setSelectedIndex(index);
              goScan();
            }}
            className="w-full text-left"
          >
            <div className="flex items-center gap-4 rounded-3xl bg-white p-3 shadow-sm transition hover:scale-[0.99]">
              <ArtworkImage src={artwork.image} alt={artwork.title} className="h-24 w-24 rounded-2xl" />
              <div className="min-w-0 flex-1">
                <div className="text-[10px] font-semibold uppercase tracking-[0.22em]" style={{ color: artwork.partnerColor }}>
                  {artwork.vertical} / {artwork.partner}
                </div>
                <div className="mt-1 text-base font-semibold leading-tight">{artwork.title}</div>
                <div className="mt-1 text-xs leading-5 text-stone-500">{artwork.subtitle}</div>
              </div>
            </div>
          </button>
        ))}
      </div>
    </div>
  );
}

function ScanScreen({ artwork, goNext, scanPhase }) {
  const status = scanPhase === 0 ? 'Scanning…' : scanPhase === 1 ? 'Analyzing visual signature…' : 'Match found';
  const recognized = scanPhase >= 2;

  return (
    <div className="h-full bg-[#f6f0e7] px-6 pb-8 pt-5 text-stone-950">
      <div className="text-xs font-semibold uppercase tracking-[0.28em] text-[#9b5a2e]">Artwork Recognition</div>
      <h2 className="mt-4 text-4xl font-semibold leading-none tracking-[-0.065em]">Point. Scan. Unlock.</h2>
      <p className="mt-4 text-sm leading-6 text-stone-600">
        The camera recognizes the physical work and launches the dedicated cultural experience.
      </p>
      <div className="mt-6 rounded-[2rem] bg-stone-950 p-4 shadow-sm">
        <div className="relative h-80 overflow-hidden rounded-[1.5rem] bg-stone-200">
          <ArtworkImage src={artwork.image} alt={artwork.title} className="h-full w-full" />
          <div className="absolute inset-0 bg-black/25" />
          <div className="absolute inset-5 rounded-[1.25rem] border-2 border-white/90" />
          <div className="absolute left-5 top-5 rounded-full bg-black/60 px-3 py-1.5 text-[10px] font-semibold uppercase tracking-[0.2em] text-white backdrop-blur">
            Camera active
          </div>
          <div
            className="absolute right-5 top-5 rounded-full px-3 py-1.5 text-[10px] font-semibold uppercase tracking-[0.2em] text-white backdrop-blur"
            style={{ backgroundColor: recognized ? artwork.partnerColor : 'rgba(0,0,0,0.65)', color: artwork.partner === 'Spotify' && recognized ? '#07140b' : '#fff' }}
          >
            {status}
          </div>
          <div className="absolute left-8 right-8 top-[43%] h-0.5 bg-white shadow-[0_0_24px_rgba(255,255,255,1)]" />
          <div className="absolute left-[18%] top-12 h-10 w-10 border-l-2 border-t-2 border-white" />
          <div className="absolute right-[18%] top-12 h-10 w-10 border-r-2 border-t-2 border-white" />
          <div className="absolute bottom-24 left-[18%] h-10 w-10 border-b-2 border-l-2 border-white" />
          <div className="absolute bottom-24 right-[18%] h-10 w-10 border-b-2 border-r-2 border-white" />
          <div className="absolute bottom-5 left-5 right-5 rounded-2xl bg-black/72 p-3 text-white backdrop-blur">
            <div className="text-xs uppercase tracking-[0.22em] text-white/55">
              {recognized ? 'Recognized artwork' : 'Recognition in progress'}
            </div>
            <div className="mt-1 text-base font-semibold">
              {recognized ? artwork.title : 'Hold camera on artwork'}
            </div>
          </div>
        </div>
      </div>
      <button
        onClick={goNext}
        className="mt-5 w-full rounded-2xl py-4 text-sm font-semibold text-white"
        style={{ backgroundColor: recognized ? artwork.partnerColor : '#111111', color: recognized && artwork.partner === 'Spotify' ? '#07140b' : '#fff' }}
      >
        {recognized ? 'Open dedicated experience' : 'Scanning artwork…'}
      </button>
    </div>
  );
}

function RevealScreen({ artwork, goNext }) {
  return (
    <div className="relative h-full bg-stone-950 text-white">
      <ArtworkImage src={artwork.image} alt={artwork.title} className="h-full w-full" />
      <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/15 to-transparent" />
      <div className="absolute bottom-8 left-6 right-6">
        <div className="mb-3 inline-flex rounded-full px-3 py-1.5 text-[10px] font-semibold uppercase tracking-[0.22em]" style={{ backgroundColor: artwork.partnerColor, color: artwork.partnerText }}>
          {artwork.vertical} unlocked
        </div>
        <h2 className="text-4xl font-semibold leading-none tracking-[-0.065em]">{artwork.title}</h2>
        <p className="mt-3 text-sm leading-6 text-white/70">{artwork.subtitle}</p>
        <button onClick={goNext} className="mt-5 rounded-2xl bg-white px-5 py-3 text-sm font-semibold text-stone-950">
          Open experience layer
        </button>
      </div>
    </div>
  );
}

function ExperienceScreen({ artwork, goNext }) {
  return (
    <div className="h-full bg-[#f6f0e7] px-6 pb-8 pt-5 text-stone-950">
      <div className="text-xs font-semibold uppercase tracking-[0.28em] text-[#9b5a2e]">Experience Layer</div>
      <h2 className="mt-4 text-4xl font-semibold leading-none tracking-[-0.065em]">Not information. Cultural access.</h2>
      <div className="mt-6 space-y-3">
        <div className="rounded-3xl bg-white p-4 shadow-sm">
          <div className="text-base font-semibold">Why Yann chose this work</div>
          <p className="mt-2 text-sm leading-6 text-stone-500">{artwork.reason}</p>
        </div>
        <div className="rounded-3xl bg-white p-4 shadow-sm">
          <div className="text-base font-semibold">Cultural anecdote</div>
          <p className="mt-2 text-sm leading-6 text-stone-500">{artwork.anecdote}</p>
        </div>
        <div className="grid grid-cols-2 gap-3">
          {artwork.layers.map((layer) => (
            <div key={layer} className="rounded-2xl bg-white p-3 text-sm font-semibold shadow-sm">
              {layer}
            </div>
          ))}
        </div>
      </div>
      <button onClick={goNext} className="mt-5 w-full rounded-2xl bg-stone-950 py-4 text-sm font-semibold text-white">
        Watch making-of
      </button>
    </div>
  );
}

function MakingOfScreen({ artwork, goNext }) {
  return (
    <div className="h-full bg-[#f6f0e7] px-6 pb-8 pt-5 text-stone-950">
      <div className="text-xs font-semibold uppercase tracking-[0.28em] text-[#9b5a2e]">Making-of Video</div>
      <h2 className="mt-4 text-4xl font-semibold leading-none tracking-[-0.065em]">From studio process to cultural artifact.</h2>
      <div className="relative mt-6 overflow-hidden rounded-[2rem] bg-stone-950 shadow-sm">
        <ArtworkImage src={artwork.makingOf} alt={`${artwork.title} making of`} className="h-80 w-full" />
        <div className="absolute inset-0 bg-black/25" />
        <div className="absolute left-1/2 top-1/2 flex h-16 w-16 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-white/90 text-2xl text-black">
          ▶
        </div>
        <div className="absolute bottom-4 left-4 right-4 rounded-2xl bg-black/65 p-3 text-white backdrop-blur">
          <div className="text-xs uppercase tracking-[0.22em] text-white/55">Video layer</div>
          <div className="mt-1 text-sm font-semibold">Studio / materials / process / decisions</div>
        </div>
      </div>
      <button onClick={goNext} className="mt-5 w-full rounded-2xl bg-stone-950 py-4 text-sm font-semibold text-white">
        Continue to partner layer
      </button>
    </div>
  );
}

function PartnerScreen({ artwork, goNext }) {
  const gridClass = artwork.collectionGrid === 3 ? 'grid-cols-3' : 'grid-cols-2';
  const imageHeight = artwork.collectionGrid === 3 ? 'h-28' : 'h-36';

  return (
    <div className="h-full bg-[#f6f0e7] px-6 pb-8 pt-5 text-stone-950">
      <div className="text-xs font-semibold uppercase tracking-[0.28em]" style={{ color: artwork.partnerColor }}>
        Partner Layer
      </div>
      <div className="mt-5 rounded-[2rem] p-6 shadow-sm" style={{ backgroundColor: artwork.partnerColor, color: artwork.partnerText }}>
        <div className="text-4xl font-black leading-none tracking-[-0.07em]">Powered by {artwork.partner}</div>
        <p className="mt-4 text-sm leading-6 opacity-75">{artwork.sponsorFeature}</p>
      </div>

      <div className="mt-5 rounded-[2rem] bg-white p-4 shadow-sm">
        <div className="text-sm font-semibold">{artwork.collectionTitle}</div>
        <div className={`mt-4 grid ${gridClass} gap-3`}>
          {artwork.sponsorItems.map((item) => (
            <div key={item.title} className="overflow-hidden rounded-2xl bg-stone-100">
              <img src={item.image} alt={item.title} className={`${imageHeight} w-full object-cover`} />
            </div>
          ))}
        </div>
      </div>

      <button onClick={goNext} className="mt-5 w-full rounded-2xl bg-stone-950 py-4 text-sm font-semibold text-white">
        Save memory pass
      </button>
    </div>
  );
}

function MemoryScreen({ artwork, goNext }) {
  return (
    <div className="h-full bg-[#f6f0e7] px-6 pb-8 pt-5 text-stone-950">
      <div className="text-xs font-semibold uppercase tracking-[0.28em] text-[#9b5a2e]">Memory Pass</div>
      <h2 className="mt-4 text-4xl font-semibold leading-none tracking-[-0.065em]">A visit people keep.</h2>
      <p className="mt-4 text-sm leading-6 text-stone-600">The visit becomes a saved digital object: artwork, story, making-of, partner layer and recap.</p>
      <div className="mt-6 rounded-[2rem] bg-white p-4 shadow-sm">
        <ArtworkImage src={artwork.image} alt={artwork.title} className="h-44 rounded-[1.5rem]" />
        <div className="mt-4 text-xl font-semibold tracking-[-0.04em]">{artwork.vertical} Memory Pass</div>
        <div className="mt-2 text-sm text-stone-500">1 artwork saved • 4 layers unlocked • {artwork.partner} layer added</div>
      </div>
      <button onClick={goNext} className="mt-5 w-full rounded-2xl bg-stone-950 py-4 text-sm font-semibold text-white">
        Show proof
      </button>
    </div>
  );
}

function ProofScreen({ restart }) {
  return (
    <div className="h-full bg-[#f6f0e7] px-6 pb-8 pt-5 text-stone-950">
      <div className="text-xs font-semibold uppercase tracking-[0.28em] text-[#9b5a2e]">Operator Dashboard</div>
      <h2 className="mt-4 text-4xl font-semibold leading-none tracking-[-0.065em]">Proof across entertainment verticals.</h2>
      <div className="mt-6 grid grid-cols-2 gap-3">
        <MetricCard label="Visitors" value="3,240" />
        <MetricCard label="Scan rate" value="61%" />
        <MetricCard label="Avg session" value="8m 04s" />
        <MetricCard label="CRM opt-in" value="34%" />
        <MetricCard label="Sponsor recall" value="71%" />
        <MetricCard label="Memory saves" value="1,206" />
      </div>
      <div className="mt-5 rounded-[2rem] bg-stone-950 p-5 text-white shadow-sm">
        <div className="text-sm font-semibold">Investor read</div>
        <p className="mt-2 text-sm leading-6 text-white/65">Music with Spotify. Movies with Netflix. Sport with Nike. One cultural companion system, multiple monetizable verticals.</p>
      </div>
      <button onClick={restart} className="mt-5 w-full rounded-2xl bg-white py-4 text-sm font-semibold text-stone-950 shadow-sm">
        Restart demo
      </button>
    </div>
  );
}

function CurrentScreen({ stepId, artwork, setSelectedIndex, setStepIndex, scanPhase }) {
  const goNext = () => setStepIndex((i) => Math.min(i + 1, steps.length - 1));
  const goScan = () => setStepIndex(2);
  const restart = () => setStepIndex(0);

  if (stepId === 'intro') return <IntroScreen goNext={goNext} />;
  if (stepId === 'universe') return <UniverseScreen setSelectedIndex={setSelectedIndex} goScan={goScan} />;
  if (stepId === 'scan') return <ScanScreen artwork={artwork} goNext={goNext} scanPhase={scanPhase} />;
  if (stepId === 'reveal') return <RevealScreen artwork={artwork} goNext={goNext} />;
  if (stepId === 'experience') return <ExperienceScreen artwork={artwork} goNext={goNext} />;
  if (stepId === 'makingof') return <MakingOfScreen artwork={artwork} goNext={goNext} />;
  if (stepId === 'partner') return <PartnerScreen artwork={artwork} goNext={goNext} />;
  if (stepId === 'memory') return <MemoryScreen artwork={artwork} goNext={goNext} />;
  return <ProofScreen restart={restart} />;
}

export default function PhysicalEditionCompanionDemo() {
  const [stepIndex, setStepIndex] = useState(0);
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);
  const [scanPhase, setScanPhase] = useState(0);

  const current = steps[stepIndex];
  const artwork = artworks[selectedIndex];
  const progress = useMemo(() => ((stepIndex + 1) / steps.length) * 100, [stepIndex]);

  useEffect(() => {
    if (current.id !== 'scan') {
      setScanPhase(0);
      return;
    }
    const t1 = setTimeout(() => setScanPhase(1), 1300);
    const t2 = setTimeout(() => setScanPhase(2), 2700);
    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
    };
  }, [current.id, selectedIndex]);

  useEffect(() => {
    if (!isPlaying) return;
    const duration = keynoteDurations[current.id] || 5000;
    const timer = setTimeout(() => {
      setStepIndex((prev) => {
        if (prev >= steps.length - 1) return 0;
        return prev + 1;
      });
    }, duration);
    return () => clearTimeout(timer);
  }, [isPlaying, stepIndex, current.id]);

  return (
    <div className="min-h-screen bg-[#f6f0e7] p-6 text-stone-950 md:p-10">
      <div className="mx-auto max-w-7xl">
        <div className="mb-8 grid gap-6 lg:grid-cols-[1.1fr_0.9fr] lg:items-end">
          <div>
            <div className="mb-4 inline-flex rounded-full bg-white px-4 py-2 text-xs font-semibold uppercase tracking-[0.24em] text-[#9b5a2e] shadow-sm">V12 — keynote-ready product demo</div>
            <h1 className="max-w-4xl text-5xl font-semibold leading-[0.92] tracking-[-0.075em] md:text-7xl">A culture operating layer for physical art.</h1>
            <p className="mt-5 max-w-2xl text-base leading-7 text-stone-600 md:text-lg">Beautiful enough for art. Clear enough for investors. Built to show scan, experience, memory, sponsor proof and scale.</p>
          </div>
          <div className="rounded-[2rem] bg-white p-5 shadow-sm">
            <div className="flex items-center justify-between">
              <div>
                <div className="text-xs uppercase tracking-[0.24em] text-stone-400">Current moment</div>
                <div className="mt-1 text-xl font-semibold">{current.title}</div>
              </div>
              <div className="rounded-full bg-stone-950 px-3 py-1 text-sm font-semibold text-white">{stepIndex + 1}/{steps.length}</div>
            </div>
            <div className="mt-5 h-2 overflow-hidden rounded-full bg-stone-100">
              <div className="h-full rounded-full bg-[#9b5a2e] transition-all duration-500" style={{ width: `${progress}%` }} />
            </div>
            <div className="mt-5 flex flex-wrap gap-2">
              {steps.map((step, i) => (
                <button key={step.id} onClick={() => setStepIndex(i)} className={`rounded-full px-4 py-2 text-xs font-semibold transition ${i === stepIndex ? 'bg-stone-950 text-white' : 'bg-stone-100 text-stone-600 hover:bg-stone-200'}`}>
                  {step.label}
                </button>
              ))}
            </div>
            <button onClick={() => setIsPlaying((v) => !v)} className="mt-4 w-full rounded-2xl bg-[#f6f0e7] py-3 text-sm font-semibold text-stone-700">
              {isPlaying ? 'Pause keynote flow' : 'Play keynote flow'}
            </button>
          </div>
        </div>

        <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
          <PhoneFrame>
            <CurrentScreen stepId={current.id} artwork={artwork} setSelectedIndex={setSelectedIndex} setStepIndex={setStepIndex} scanPhase={scanPhase} />
          </PhoneFrame>

          <div className="space-y-5">
            <div className="rounded-[2rem] bg-white p-6 shadow-sm">
              <div className="text-sm font-semibold uppercase tracking-[0.22em] text-stone-400">Narrative logic</div>
              <div className="mt-5 grid gap-4 md:grid-cols-2">
                <div className="rounded-3xl bg-[#f6f0e7] p-5">
                  <div className="text-lg font-semibold">Visitor magic</div>
                  <p className="mt-2 text-sm leading-6 text-stone-600">The visitor scans a real artwork and unlocks its deeper cultural world.</p>
                </div>
                <div className="rounded-3xl bg-[#f6f0e7] p-5">
                  <div className="text-lg font-semibold">Investor logic</div>
                  <p className="mt-2 text-sm leading-6 text-stone-600">Each interaction creates CRM, usage data, sponsor proof and a repeatable city playbook.</p>
                </div>
              </div>
            </div>

            <div className="rounded-[2rem] bg-stone-950 p-6 text-white shadow-sm">
              <div className="text-sm font-semibold uppercase tracking-[0.22em] text-white/35">Positioning</div>
              <p className="mt-4 text-lg leading-8 text-white/85">Headphones existed before Beats. Museum apps exist today. Physical Edition makes the cultural companion desirable — across music, movies and sport.</p>
            </div>

            <div className="rounded-[2rem] bg-white p-6 shadow-sm">
              <div className="text-sm font-semibold uppercase tracking-[0.22em] text-stone-400">Selected vertical</div>
              <div className="mt-4 flex items-center gap-4">
                <ArtworkImage src={artwork.image} alt={artwork.title} className="h-20 w-20 rounded-2xl" />
                <div>
                  <div className="text-[10px] font-semibold uppercase tracking-[0.22em]" style={{ color: artwork.partnerColor }}>{artwork.vertical} / {artwork.partner}</div>
                  <div className="mt-1 text-lg font-semibold">{artwork.title}</div>
                </div>
              </div>
            </div>

            <div className="flex gap-3">
              <button onClick={() => setStepIndex((i) => Math.max(0, i - 1))} className="rounded-full bg-white px-5 py-3 text-sm font-semibold text-stone-700 shadow-sm transition hover:bg-stone-100">← Previous</button>
              <button onClick={() => setStepIndex((i) => Math.min(steps.length - 1, i + 1))} className="rounded-full bg-stone-950 px-5 py-3 text-sm font-semibold text-white shadow-sm transition hover:opacity-90">Next →</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
