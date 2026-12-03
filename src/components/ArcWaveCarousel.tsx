import React, { useState, useEffect, useRef, useCallback } from 'react';
import { ChevronLeft, ChevronRight, ArrowUpRight } from 'lucide-react';
import { stepCardOnWheel } from '../utils/cardWheelNav';
import { ScrollReveal } from './ScrollReveal';

export interface UpcomingProject {
  id: string;
  image: string;
  title: string;
  category: string;
  location: string;
  tons: string;
  description: string;
  status: string;
}

const UPCOMING_PROJECTS: UpcomingProject[] = [
  {
    id: 'up-1',
    image: '/upcoming/image.png',
    title: 'Horizon Logistics Hub',
    category: 'Distribution & High-Bay',
    location: 'Dallas, TX',
    tons: '1,450 Tons',
    description: 'High-clearance portal frame distribution terminal with automated crane bays and mezzanine staging.',
    status: 'Tender Modeling'
  },
  {
    id: 'up-2',
    image: '/upcoming/image copy.png',
    title: 'Titan Heavy Processing Facility',
    category: 'Heavy Industrial',
    location: 'Birmingham, AL',
    tons: '2,800 Tons',
    description: 'Heavy industrial furnace and crane runway framing designed for extreme thermal and dynamic loads.',
    status: 'Tekla Detailing'
  },
  {
    id: 'up-3',
    image: '/upcoming/image copy 2.png',
    title: 'Apex BioPharma Research Campus',
    category: 'Life Sciences & Tech',
    location: 'Raleigh, NC',
    tons: '920 Tons',
    description: 'Vibration-isolated structural steel framing with custom MEP penthouse support framing.',
    status: 'Shop Drawings'
  },
  {
    id: 'up-4',
    image: '/upcoming/image copy 3.png',
    title: 'St. Jude Specialty Pavilion',
    category: 'Healthcare & Medical',
    location: 'Memphis, TN',
    tons: '1,680 Tons',
    description: 'AISC 341 Seismic Moment Frame hospital addition with cantilevered architectural ambulance drop-off canopy.',
    status: 'Pre-Bid BIM'
  },
  {
    id: 'up-5',
    image: '/upcoming/image copy 4.png',
    title: 'Cascade Multi-Modal Transit Terminal',
    category: 'Transportation Infrastructure',
    location: 'Seattle, WA',
    tons: '3,100 Tons',
    description: 'Long-span structural steel bowstring trusses spanning active commuter rail corridors.',
    status: 'Tender Detailing'
  },
  {
    id: 'up-6',
    image: '/upcoming/image copy 5.png',
    title: 'Metropolitan Hyperscale Data Center',
    category: 'Mission Critical',
    location: 'Ashburn, VA',
    tons: '4,200 Tons',
    description: 'Ultra-heavy structural framing for generator galleries, battery enclosures, and rooftop chillers.',
    status: 'In Detailing'
  },
  {
    id: 'up-7',
    image: '/upcoming/image copy 6.png',
    title: 'Vanguard Commercial Office Tower',
    category: 'Commercial High-Rise',
    location: 'Atlanta, GA',
    tons: '2,150 Tons',
    description: 'Multi-level composite steel decking with moment connections and tuned mass damper steel.',
    status: 'ABM Takeoff'
  },
  {
    id: 'up-8',
    image: '/upcoming/image copy 8.png',
    title: 'Gulf Coast Petrochem Piperack',
    category: 'Industrial Oil & Gas',
    location: 'Houston, TX',
    tons: '1,890 Tons',
    description: 'Multi-tier modular piperack frames and equipment maintenance access platforms with galvanized finish.',
    status: '3D Modeling'
  },
  {
    id: 'up-9',
    image: '/upcoming/image copy 9.png',
    title: 'Summit Valley Aviation Hangar',
    category: 'Aviation & Defense',
    location: 'Denver, CO',
    tons: '1,320 Tons',
    description: '240-foot clear span steel box trusses accommodating wide-body commercial aircraft.',
    status: 'Pre-Bid Model'
  },
  {
    id: 'up-10',
    image: '/upcoming/image copy 10.png',
    title: 'Olympus Athletic Arena Concourse',
    category: 'Sports & Entertainment',
    location: 'Phoenix, AZ',
    tons: '2,650 Tons',
    description: 'Curved spatial steel tubular trusses with suspended lighting grids and scoreboard support structure.',
    status: 'Tekla Detailing'
  },
  {
    id: 'up-11',
    image: '/upcoming/image copy 11.png',
    title: 'Piedmont Manufacturing Complex',
    category: 'Industrial Manufacturing',
    location: 'Greenville, SC',
    tons: '1,750 Tons',
    description: 'Gable portal frames with integrated monorail cranes and exterior silo transfer towers.',
    status: 'Shop Drawings'
  },
  {
    id: 'up-12',
    image: '/upcoming/image copy 12.png',
    title: 'Centennial Cold Storage Facility',
    category: 'Food & Beverage',
    location: 'Omaha, NE',
    tons: '880 Tons',
    description: 'Thermally broken structural framing supporting thermal insulated panels and refrigeration racks.',
    status: 'Tender Detailing'
  },
  {
    id: 'up-13',
    image: '/upcoming/image copy 13.png',
    title: 'Solstice Renewable Substation',
    category: 'Power & Energy',
    location: 'Bakersfield, CA',
    tons: '640 Tons',
    description: 'Substation dead-end structures, bus supports, and transformer firewall frames in galvanized steel.',
    status: 'BIM Review'
  },
  {
    id: 'up-14',
    image: '/upcoming/image copy 14.png',
    title: 'Aegis Maritime Port Derrick',
    category: 'Marine & Port Infrastructure',
    location: 'Long Beach, CA',
    tons: '2,400 Tons',
    description: 'High-corrosion offshore-rated steel framing for heavy cargo transfer derrick cranes.',
    status: 'In Detailing'
  },
  {
    id: 'up-15',
    image: '/upcoming/image copy 15.png',
    title: 'Skyline Pedestrian Overpass',
    category: 'Civic Pedestrian Bridge',
    location: 'Austin, TX',
    tons: '520 Tons',
    description: 'Curved box-girder bridge with architectural cable-suspension stays and decorative perforated fascia.',
    status: 'Shop Drawings'
  },
  {
    id: 'up-16',
    image: '/upcoming/image copy 16.png',
    title: 'Northstar Automotive Assembly Plant',
    category: 'Automotive & Advanced Mfg',
    location: 'Detroit, MI',
    tons: '3,850 Tons',
    description: 'High-density mezzanine tooling structure with automated guided vehicle (AGV) floor reinforcement.',
    status: 'ABM Takeoff'
  },
  {
    id: 'up-17',
    image: '/upcoming/image copy 17.png',
    title: 'Ironwood Mixed-Use Complex',
    category: 'Mixed-Use Commercial',
    location: 'Nashville, TN',
    tons: '1,980 Tons',
    description: 'Structural steel podium framing with deep plate transfer girders supporting upper residential levels.',
    status: '3D BIM Detailing'
  },
  {
    id: 'up-18',
    image: '/upcoming/image copy 18.png',
    title: 'Equinox Battery Megafactory',
    category: 'Clean Energy & Storage',
    location: 'Reno, NV',
    tons: '4,600 Tons',
    description: 'Ultra-wide modular manufacturing bays with fire-barrier separation trusses and overhead conveyors.',
    status: 'Tekla Detailing'
  },
  {
    id: 'up-19',
    image: '/upcoming/image copy 19.png',
    title: 'Canyon Ridge Performing Arts Center',
    category: 'Cultural & Auditorium',
    location: 'Salt Lake City, UT',
    tons: '1,150 Tons',
    description: 'Complex theatrical rigging grid, acoustic isolation ceiling hangers, and tiered balcony cantilevers.',
    status: 'Pre-Bid Review'
  },
  {
    id: 'up-20',
    image: '/upcoming/image copy 20.png',
    title: 'Frontier Mining Conveyor System',
    category: 'Mining & Extraction',
    location: 'Elko, NV',
    tons: '2,250 Tons',
    description: 'Overland conveyor galleries and transfer stations spanning rugged elevation transitions.',
    status: 'Shop Drawings'
  },
  {
    id: 'up-21',
    image: '/upcoming/image copy 21.png',
    title: 'Pacific Gateway Air Cargo Facility',
    category: 'Logistics & Aviation',
    location: 'Oakland, CA',
    tons: '1,820 Tons',
    description: 'Seismically rated sorting facility featuring high-clearance canopy overhangs for freight trailers.',
    status: 'Tender Modeling'
  },
  {
    id: 'up-22',
    image: '/upcoming/image copy 22.png',
    title: 'Silverline Regional Medical Center',
    category: 'Healthcare & Critical Care',
    location: 'Charlotte, NC',
    tons: '1,420 Tons',
    description: 'AISC 341 seismic drift-resistant braced frames for an 8-story acute care surgical addition.',
    status: 'Shop Drawings'
  },
  {
    id: 'up-23',
    image: '/upcoming/image copy 23.png',
    title: 'Highland Modular Energy Skid',
    category: 'Modular Industrial',
    location: 'Midland, TX',
    tons: '2,900 Tons',
    description: 'Skid-mounted modular gas processing units with integrated lifting lugs and transport stiffeners.',
    status: '3D Modeling'
  },
  {
    id: 'up-24',
    image: '/upcoming/image copy 24.png',
    title: 'Beacon Point Waterfront Promenade',
    category: 'AESS Architectural Steel',
    location: 'Tampa, FL',
    tons: '730 Tons',
    description: 'Architecturally Exposed Structural Steel (AESS 3 & 4) shade canopies with hidden fastener detailing.',
    status: 'Pre-Bid BIM'
  },
  {
    id: 'up-25',
    image: '/upcoming/image copy 25.png',
    title: 'Keystone Aggregates Silo Tower',
    category: 'Bulk Handling Materials',
    location: 'Pittsburgh, PA',
    tons: '1,560 Tons',
    description: 'Heavy hopper support frames with high-abrasion wear plate detailing and vibratory feeder mounts.',
    status: 'Tekla Detailing'
  },
  {
    id: 'up-26',
    image: '/upcoming/image copy 26.png',
    title: 'Sierra Vista Tech Research Center',
    category: 'Corporate Innovation',
    location: 'San Jose, CA',
    tons: '2,050 Tons',
    description: 'Open-concept atrium with multi-story architecturally exposed structural steel feature staircases.',
    status: 'Tender Model'
  },
  {
    id: 'up-27',
    image: '/upcoming/image copy 27.png',
    title: 'Crestview Multi-Tier Parking Facility',
    category: 'Parking & Infrastructure',
    location: 'Columbus, OH',
    tons: '1,600 Tons',
    description: 'Long-span composite beam design eliminating interior columns for maximized vehicle throughput.',
    status: 'Shop Drawings'
  },
  {
    id: 'up-28',
    image: '/upcoming/image copy 28.png',
    title: 'Endeavour Aerospace Cleanroom Annex',
    category: 'Aerospace Engineering',
    location: 'Huntsville, AL',
    tons: '1,340 Tons',
    description: 'Class 10,000 cleanroom truss framing with zero-tolerance roof deflection criteria for sensitive equipment.',
    status: 'In Detailing'
  },
  {
    id: 'up-29',
    image: '/upcoming/image copy 29.png',
    title: 'Timberland Processing Sawmill Line',
    category: 'Lumber & Heavy Equipment',
    location: 'Portland, OR',
    tons: '1,120 Tons',
    description: 'Vibration-isolated saw decks and elevated cyclone dust filtration ductwork support framing.',
    status: 'Pre-Bid Takeoff'
  },
  {
    id: 'up-30',
    image: '/upcoming/image copy 30.png',
    title: 'Blue Ridge Water Treatment Facility',
    category: 'Water & Utilities',
    location: 'Roanoke, VA',
    tons: '890 Tons',
    description: 'Stainless and hot-dipped galvanized catwalks, clarifier bridges, and tank covers.',
    status: '3D BIM Detailing'
  },
  {
    id: 'up-31',
    image: '/upcoming/image copy 31.png',
    title: 'Altair Advanced Semiconductor Fab',
    category: 'High-Tech Microelectronics',
    location: 'Chandler, AZ',
    tons: '5,100 Tons',
    description: 'Sub-fab heavy steel waffle framing engineered for nanometer-scale vibration suppression.',
    status: 'Tekla Detailing'
  },
  {
    id: 'up-32',
    image: '/upcoming/image copy 32.png',
    title: 'Liberty Regional Distribution Center',
    category: 'E-Commerce Logistics',
    location: 'Indianapolis, IN',
    tons: '2,300 Tons',
    description: 'Standardized joist and girder framing system with pre-engineered perimeter bracing and dock shelters.',
    status: 'Shop Drawings'
  },
  {
    id: 'up-33',
    image: '/upcoming/image copy 33.png',
    title: 'Pioneer Grain Elevator Headhouse',
    category: 'Agricultural Infrastructure',
    location: 'Des Moines, IA',
    tons: '1,780 Tons',
    description: '180-foot vertical headhouse tower with distributor floor framing and exterior conveyor bridges.',
    status: 'Tender Detailing'
  }
];

const clamp = (val: number, min: number, max: number) => (val < min ? min : val > max ? max : val);
const smoothstep = (x: number) => {
  const t = clamp(x, 0, 1);
  return t * t * (3 - 2 * t);
};

// Modular distance around a ring of length 'total'
const ringMod = (diff: number, total: number) => {
  let m = ((diff % total) + total) % total;
  if (m > total / 2) m -= total;
  return m;
};

interface ArcWaveCarouselProps {
  onOpenEnquire?: () => void;
}

export const ArcWaveCarousel: React.FC<ArcWaveCarouselProps> = ({ onOpenEnquire }) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);

  const items = UPCOMING_PROJECTS;
  const itemCount = items.length;

  // Responsive container sizing
  const [containerSize, setContainerSize] = useState({ w: 1200, h: 560 });

  // Layout parameters
  const baseCardW = 340;
  const baseCardH = 480;
  const baseGap = 16;
  const baseRadius = 1100;
  const basePersp = 1200;
  const maxTurn = 56;
  const visibleArc = 82;
  const opacityFalloff = 0.65;
  const blurEdge = 4.5;
  const darkening = 0.55;
  const driftSpeed = 1 / 3; // Advance smoothly 1 card every 3 seconds

  const maxScale = containerSize.w >= 1700 ? 1.28 : containerSize.w >= 1440 ? 1.12 : 1;
  const scaleRatio = Math.min(maxScale, containerSize.w / 1100, containerSize.h / 540);
  const scale = clamp(scaleRatio, 0.68, maxScale);
  const cardW = baseCardW * scale;
  const cardH = baseCardH * scale;
  const gap = baseGap * scale;
  const corner = 20 * scale;
  const radius = baseRadius * scale;
  const persp = basePersp * scale;
  const cardStride = (cardW + gap) / radius;

  // Carousel physics & animation state in refs (completely independent of React re-renders)
  const stateRef = useRef({
    pos: 0,
    vel: 0,
    aim: null as number | null,
    grabbed: false,
    wheelHold: false,
    hovered: false,
    lastTouch: 0
  });

  const dragDistanceRef = useRef(0);
  const didDragRef = useRef(false);
  const wheelTimerRef = useRef<number | null>(null);
  const wheelPassIdxRef = useRef<number | null>(null);
  const lastWheelStepRef = useRef<number>(0);
  const lastWheelEdgeRef = useRef<number>(0);

  // Resize handler
  useEffect(() => {
    const el = containerRef.current;
    const updateSize = () => {
      if (containerRef.current) {
        const rect = containerRef.current.getBoundingClientRect();
        setContainerSize({
          w: Math.max(320, rect.width),
          h: Math.max(480, rect.height)
        });
      }
    };
    updateSize();
    const ro = typeof ResizeObserver !== 'undefined' && el ? new ResizeObserver(updateSize) : null;
    if (ro && el) ro.observe(el);
    window.addEventListener('resize', updateSize);
    return () => {
      ro?.disconnect();
      window.removeEventListener('resize', updateSize);
    };
  }, []);

  // Bring clicked card to center
  const bringToCenter = useCallback(
    (targetIndex: number) => {
      const s = stateRef.current;
      const currentPos = s.pos;
      const total = itemCount;
      const normPos = ((currentPos % total) + total) % total;
      let delta = targetIndex - normPos;
      while (delta > total / 2) delta -= total;
      while (delta < -total / 2) delta += total;
      s.aim = Math.round(currentPos + delta);
      s.wheelHold = false;
      s.lastTouch = performance.now();
    },
    [itemCount]
  );

  // Step left / right with buttons
  const step = useCallback((direction: number) => {
    const s = stateRef.current;
    const basePos = s.aim !== null ? s.aim : s.pos;
    s.aim = Math.round(basePos) + direction;
    s.wheelHold = false;
    s.lastTouch = performance.now();
  }, []);

  // Update card transforms directly via DOM refs (Runs 60-120fps with zero React re-render overhead)
  const updateCardsDOM = useCallback(
    (pos: number) => {
      for (let i = 0; i < itemCount; i++) {
        const cardEl = cardRefs.current[i];
        if (!cardEl) continue;

        const offset = ringMod(i - pos, itemCount);
        const angleRad = offset * cardStride;
        const angleDeg = (angleRad * 180) / Math.PI;
        const normDist = Math.abs(angleDeg) / visibleArc;

        if (normDist >= 1) {
          if (cardEl.style.visibility !== 'hidden') {
            cardEl.style.visibility = 'hidden';
            cardEl.style.opacity = '0';
            cardEl.style.pointerEvents = 'none';
          }
          continue;
        }

        cardEl.style.visibility = 'visible';
        const edgeFade = normDist > 0.72 ? 1 - smoothstep((normDist - 0.72) / 0.28) : 1;
        const alpha = clamp(1 - opacityFalloff * normDist, 0, 1) * edgeFade;
        const blur = blurEdge * Math.pow(normDist, 1.3) * scale;
        const dim = clamp(darkening * normDist, 0, 1);
        const layer = 500 - Math.round(Math.abs(offset) * 20);

        const x = radius * Math.sin(angleRad);
        const z = radius * (Math.cos(angleRad) - 1);
        const turn = clamp(angleDeg, -maxTurn, maxTurn);

        cardEl.style.opacity = alpha.toFixed(4);
        cardEl.style.zIndex = String(layer);
        cardEl.style.transform = `translate(-50%, -50%) translate3d(${x.toFixed(2)}px, 0px, ${z.toFixed(2)}px) rotateY(${turn.toFixed(3)}deg) scale(1)`;
        cardEl.style.filter = blur > 0.08 ? `blur(${blur.toFixed(2)}px)` : 'none';

        const isInteractive = alpha > 0.25;
        cardEl.style.pointerEvents = isInteractive ? 'auto' : 'none';

        const dimOverlay = cardEl.querySelector('.card-dim') as HTMLElement;
        if (dimOverlay) {
          dimOverlay.style.opacity = dim.toFixed(3);
        }
      }
    },
    [itemCount, cardStride, visibleArc, opacityFalloff, blurEdge, scale, darkening, radius, maxTurn]
  );

  // Stable animation loop that runs continuously without unmounting or restarting
  useEffect(() => {
    let rafId: number;
    let lastTime = performance.now();

    const loop = (time: number) => {
      const dt = Math.min(0.05, (time - lastTime) / 1000);
      lastTime = time;

      const s = stateRef.current;
      if (s.grabbed) {
        // Direct tracking handled in pointerMove
      } else if (s.aim !== null) {
        const diff = s.aim - s.pos;
        if (Math.abs(diff) < 0.0008) {
          s.pos = s.aim;
          s.aim = null;
          s.vel = 0;
        } else {
          // Slow, elegant deceleration for smooth transitions
          s.pos += diff * 0.05;
        }
      } else if (!s.hovered && !s.wheelHold) {
        const timeSinceTouch = time - s.lastTouch;
        if (timeSinceTouch > 1500) {
          s.pos += driftSpeed * dt;
        }
      }

      updateCardsDOM(s.pos);
      rafId = requestAnimationFrame(loop);
    };

    rafId = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(rafId);
  }, [updateCardsDOM, driftSpeed]);

  // Pointer drag interaction (works for both mouse drag & touch swipe)
  const handlePointerDown = (e: React.PointerEvent) => {
    if (e.pointerType === 'mouse' && e.button !== 0) return;

    const s = stateRef.current;
    const startX = e.clientX;
    const startY = e.clientY;
    const startPos = s.pos;
    let isDragging = false;
    dragDistanceRef.current = 0;

    const onPointerMove = (evt: PointerEvent) => {
      const dx = evt.clientX - startX;
      const dy = evt.clientY - startY;
      const dist = Math.hypot(dx, dy);
      dragDistanceRef.current = dist;

      if (!isDragging) {
        if (dist > 6) {
          isDragging = true;
          didDragRef.current = true;
          s.grabbed = true;
          s.aim = null;
          s.wheelHold = false;
          s.vel = 0;
          if (containerRef.current) {
            containerRef.current.style.cursor = 'grabbing';
          }
        }
      }

      if (isDragging) {
        const totalStridePx = cardW + gap;
        s.pos = startPos - (dx / totalStridePx) * 0.75;
        s.lastTouch = performance.now();
      }
    };

    const onPointerUp = () => {
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerup', onPointerUp);
      window.removeEventListener('pointercancel', onPointerUp);

      const s = stateRef.current;
      if (isDragging) {
        s.grabbed = false;
        // Snap to nearest card with velocity consideration
        s.aim = Math.round(s.pos);
        s.lastTouch = performance.now();

        if (containerRef.current) {
          containerRef.current.style.cursor = 'grab';
        }
        setTimeout(() => {
          didDragRef.current = false;
        }, 80);
      } else {
        didDragRef.current = false;
      }
    };

    window.addEventListener('pointermove', onPointerMove);
    window.addEventListener('pointerup', onPointerUp);
    window.addEventListener('pointercancel', onPointerUp);
  };

  // Wheel handling: horizontal swipe/Shift+wheel spins continuously; mouse scroll wheel steps smoothly and exits cleanly at edges
  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const onWheel = (e: WheelEvent) => {
      const absX = Math.abs(e.deltaX);
      const absY = Math.abs(e.deltaY);

      if (absX > absY || e.shiftKey) {
        e.preventDefault();
        const delta = e.shiftKey ? e.deltaY : e.deltaX;
        const s = stateRef.current;
        const dampened = clamp(delta / 1200, -0.3, 0.3);
        s.aim = (s.aim === null ? s.pos : s.aim) + dampened;
        s.wheelHold = true;
        s.lastTouch = performance.now();

        if (wheelTimerRef.current) window.clearTimeout(wheelTimerRef.current);
        wheelTimerRef.current = window.setTimeout(() => {
          s.wheelHold = false;
          s.aim = Math.round(s.aim === null ? s.pos : s.aim);
          s.lastTouch = performance.now();
        }, 200);
        return;
      }

      if (wheelPassIdxRef.current === null) {
        wheelPassIdxRef.current = e.deltaY > 0 ? 0 : itemCount - 1;
      }
      const currentPassIdx = wheelPassIdxRef.current;

      stepCardOnWheel(e, {
        currentIdx: currentPassIdx,
        maxIdx: itemCount - 1,
        lastWheelTime: lastWheelStepRef,
        lastEdgeTime: lastWheelEdgeRef,
        stepCooldownMs: 220,
        edgeSettleMs: 120,
        onStep: (nextIdx) => {
          const dir = nextIdx > currentPassIdx ? 1 : -1;
          wheelPassIdxRef.current = nextIdx;
          step(dir);
        },
      });
    };

    el.addEventListener('wheel', onWheel, { passive: false });
    return () => {
      el.removeEventListener('wheel', onWheel);
      if (wheelTimerRef.current) window.clearTimeout(wheelTimerRef.current);
    };
  }, [itemCount, step]);

  return (
    <div className="w-full relative py-6 sm:py-8 select-none overflow-hidden">
      {/* Section Header */}
      <div className="shell mb-4">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-4 border-b border-slate-200/80">
          <div>
            <ScrollReveal delay={0} className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#f47106]/10 text-[#f47106] text-xs font-mono font-bold tracking-wider uppercase mb-3">
              <span className="w-1.5 h-1.5 rounded-full bg-[#f47106]" />
              <span>Upcoming Fabrication &amp; Tender Models</span>
            </ScrollReveal>
            <ScrollReveal delay={0.05}>
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-display font-extrabold text-slate-900 tracking-tight">
                Upcoming Projects Pipeline<span className="text-[#0099ff]">.</span>
              </h2>
            </ScrollReveal>
            <ScrollReveal delay={0.1}>
              <p className="text-slate-600 text-xs sm:text-sm mt-1.5 max-w-2xl leading-relaxed">
                Explore 3D structural models currently in pre-bid estimation, advance bill of materials (ABM), and fabrication detailing across North America.
              </p>
            </ScrollReveal>
          </div>

          {/* Navigation Controls */}
          <ScrollReveal delay={0.1} className="flex items-center gap-3 self-start md:self-end">
            <button
              onClick={() => step(-1)}
              aria-label="Previous model"
              className="w-10 h-10 rounded-xl bg-white border border-slate-200 hover:border-[#f47106] hover:bg-[#f47106]/5 text-slate-700 hover:text-[#f47106] flex items-center justify-center transition-all shadow-sm active:scale-95 cursor-pointer"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              onClick={() => step(1)}
              aria-label="Next model"
              className="w-10 h-10 rounded-xl bg-white border border-slate-200 hover:border-[#f47106] hover:bg-[#f47106]/5 text-slate-700 hover:text-[#f47106] flex items-center justify-center transition-all shadow-sm active:scale-95 cursor-pointer"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </ScrollReveal>
        </div>
      </div>

      {/* 3D Arc Wave Carousel Stage */}
      <ScrollReveal delay={0.08}>
      <div
        ref={containerRef}
        role="region"
        aria-roledescription="carousel"
        aria-label="Upcoming Steel Projects 3D Arc Wave"
        onPointerDown={handlePointerDown}
        onPointerEnter={() => {
          stateRef.current.hovered = true;
        }}
        onPointerLeave={() => {
          stateRef.current.hovered = false;
          stateRef.current.lastTouch = performance.now() - 600;
          wheelPassIdxRef.current = null;
        }}
        className="relative w-full overflow-hidden cursor-grab active:cursor-grabbing"
        style={{
          height: `${Math.max(430, Math.round(cardH + 115 * scale))}px`,
          touchAction: 'pan-y'
        }}
      >
        {/* Left & Right Vignette Edge Fades (Smoothly feathering into page background) */}
        <div
          className="pointer-events-none absolute top-0 bottom-0 left-0 w-24 sm:w-48 z-40"
          style={{
            background: 'linear-gradient(90deg, rgba(248, 250, 252, 0.98) 0%, rgba(248, 250, 252, 0.7) 40%, transparent 100%)'
          }}
        />
        <div
          className="pointer-events-none absolute top-0 bottom-0 right-0 w-24 sm:w-48 z-40"
          style={{
            background: 'linear-gradient(270deg, rgba(248, 250, 252, 0.98) 0%, rgba(248, 250, 252, 0.7) 40%, transparent 100%)'
          }}
        />

        {/* 3D Perspective Plane */}
        <div
          className="absolute inset-0"
          style={{
            perspective: `${persp}px`,
            perspectiveOrigin: '50% 50%'
          }}
        >
          {items.map((project, index) => (
            <div
              key={`arc-card-${index}`}
              ref={el => {
                cardRefs.current[index] = el;
              }}
              role="button"
              tabIndex={0}
              onClick={e => {
                e.stopPropagation();
                if (didDragRef.current) return;
                bringToCenter(index);
              }}
              onKeyDown={e => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  bringToCenter(index);
                }
              }}
              className="group absolute left-1/2 top-1/2 rounded-[22px] overflow-hidden bg-slate-900 border border-slate-700/60 shadow-[0_24px_50px_rgba(0,0,0,0.35)] outline-none will-change-transform transition-shadow duration-300 hover:shadow-[0_28px_65px_rgba(244,113,6,0.22)] hover:border-[#f47106]/70 cursor-pointer"
              style={{
                width: `${cardW}px`,
                height: `${cardH}px`,
                borderRadius: `${corner}px`,
                visibility: 'hidden',
                transform: 'translate(-50%, -50%)'
              }}
            >
              {/* Project Image */}
              <img
                src={project.image}
                alt={project.title}
                draggable={false}
                loading="lazy"
                decoding="async"
                className="w-full h-full object-cover block select-none pointer-events-none transform transition-transform duration-700 ease-out group-hover:scale-105"
              />

              {/* Distance Dimming Layer */}
              <div
                className="card-dim absolute inset-0 bg-black pointer-events-none transition-opacity duration-150"
                style={{ opacity: 0 }}
              />

              {/* Subtle permanent bottom gradient for readable text */}
              <div
                className="absolute inset-x-0 bottom-0 h-44 pointer-events-none z-10"
                style={{
                  background: 'linear-gradient(to top, rgba(15, 23, 42, 0.95) 0%, rgba(15, 23, 42, 0.65) 55%, transparent 100%)'
                }}
              />

              {/* Top Status & Weight Tags */}
              <div className="absolute top-4 inset-x-4 flex items-center justify-between z-20 pointer-events-none">
                <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-slate-950/75 backdrop-blur-md border border-white/15 text-[11px] font-mono text-white/90">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                  <span>{project.status}</span>
                </div>

                <div className="inline-flex items-center px-2.5 py-1 rounded-full bg-black/60 backdrop-blur-md border border-white/10 text-[10px] font-mono font-bold text-[#f47106]">
                  <span>{project.tons}</span>
                </div>
              </div>

              {/* Bottom Content Card & Hover Details */}
              <div className="absolute inset-x-0 bottom-0 p-5 z-20 flex flex-col justify-end text-left pointer-events-none">
                <span className="text-[10px] font-mono uppercase tracking-widest font-extrabold text-[#f47106] mb-1">
                  {project.category}
                </span>

                <h3 className="text-lg font-display font-bold text-white tracking-tight leading-snug drop-shadow-sm group-hover:text-amber-100 transition-colors">
                  {project.title}
                </h3>

                <div className="flex items-center gap-2 text-slate-300 text-xs mt-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#0099ff] flex-shrink-0" />
                  <span className="font-medium truncate">{project.location}</span>
                </div>

                {/* Expandable Veil on Hover or Keyboard/Tap Focus */}
                <div className="max-h-0 opacity-0 group-hover:max-h-24 group-hover:opacity-100 group-focus-within:max-h-24 group-focus-within:opacity-100 transition-all duration-300 ease-out overflow-hidden pt-0 group-hover:pt-2.5 group-focus-within:pt-2.5">
                  <p className="text-slate-300 text-xs leading-relaxed line-clamp-2">
                    {project.description}
                  </p>
                  {onOpenEnquire && (
                    <button
                      onClick={e => {
                        e.stopPropagation();
                        onOpenEnquire();
                      }}
                      className="pointer-events-auto mt-2 inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-[#f47106] text-white text-[11px] font-bold font-mono tracking-wide hover:bg-[#d96204] transition-colors cursor-pointer shadow-sm"
                    >
                      <span>Inquire On Scope</span>
                      <ArrowUpRight className="w-3 h-3" />
                    </button>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
      </ScrollReveal>
    </div>
  );
};
