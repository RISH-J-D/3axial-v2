import React, { useState } from 'react';
import { motion } from 'framer-motion';

export interface TestimonialCardData {
  quote: string;
  author: string;
  role: string;
  avatar: string;
  bgColor: string;
}

const DEFAULT_TESTIMONIALS: TestimonialCardData[] = [
  {
    quote: '"3 Axial turned our complex Tekla modeling into clean, fabrication-ready drawings."',
    author: 'Marisol Vega',
    role: 'Product Lead, Halcyon',
    avatar: 'https://framerusercontent.com/images/nubr9cdGhMLeU4dFFBs2d1xWPCM.jpg?width=735&height=914',
    bgColor: 'rgb(243, 243, 243)',
  },
  {
    quote: '"I stopped chasing updates in chat. 3 Axial just delivers on schedule with zero clashes."',
    author: 'Idris Okafor',
    role: 'Engineering Manager, Northbound',
    avatar: 'https://framerusercontent.com/images/c7jqc38iC51KnFbcRdwiq65TncI.png?width=904&height=1200',
    bgColor: 'rgb(230, 126, 94)',
  },
  {
    quote: '"Our design reviews went from messy RFI threads to a single, clear model timeline."',
    author: 'Chloe Brennan',
    role: 'Design Lead, Fernweh',
    avatar: 'https://framerusercontent.com/images/FnA0lOktORlmJAnlNebTalpe6ZM.png?width=1796&height=2400',
    bgColor: 'rgb(153, 209, 183)',
  },
  {
    quote: '"Setup and connection coordination took zero friction. Our shop floor was running smoothly."',
    author: 'Kenji Mori',
    role: 'Operations Head, Bluepine',
    avatar: 'https://framerusercontent.com/images/N1JlQm7o4uyWW9iqV5Rz9BMeA.jpg?width=736&height=919',
    bgColor: 'rgb(180, 182, 219)',
  },
  {
    quote: '"Finally, a steel detailing engineering team that feels like it was built by people who fabricate."',
    author: 'Anika Rao',
    role: 'Engineering Lead, Quillon',
    avatar: 'https://framerusercontent.com/images/8AAka4kpCJPbCDFyL0hnLCHR8.jpg?width=736&height=1189',
    bgColor: 'rgb(244, 177, 131)',
  },
  {
    quote: '"We cut our fabrication revision cycles in half and delivered every tier on time."',
    author: 'Tobias Lindqvist',
    role: 'COO, Ember & Oak',
    avatar: 'https://framerusercontent.com/images/vAf5jLVz6kxeV8RctOw3i3ARE.jpg?width=1200&height=1500',
    bgColor: 'rgb(240, 211, 109)',
  },
];

const ROTATIONS = [-5, 3, -1, 4, -3, 6];

export const FramerTestimonialDeck: React.FC = () => {
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(2);

  return (
    <div className="w-full flex items-center justify-center py-6 overflow-visible select-none">
      {/* Desktop / Tablet View: Overlapping cards */}
      <div
        className="hidden md:flex relative items-stretch justify-center w-full max-w-[1050px] min-h-[360px] overflow-visible py-8"
        aria-label="Client Perspectives Deck"
        role="list"
      >
        {DEFAULT_TESTIMONIALS.map((card, idx) => {
          const isHovered = hoveredIdx === idx;
          const rot = ROTATIONS[idx % ROTATIONS.length];
          const marginLeft = idx === 0 ? '0px' : '-100px';

          return (
            <motion.div
              key={idx}
              tabIndex={0}
              role="listitem"
              aria-label={`Testimonial from ${card.author}`}
              onMouseEnter={() => setHoveredIdx(idx)}
              onFocus={() => setHoveredIdx(idx)}
              style={{
                backgroundColor: card.bgColor,
                marginLeft: marginLeft,
                zIndex: isHovered ? 40 : idx + 1,
              }}
              animate={{
                y: isHovered ? -26 : 0,
                scale: isHovered ? 1.09 : 1,
                rotate: isHovered ? 0 : rot,
                boxShadow: isHovered
                  ? '0 25px 50px -12px rgba(0, 0, 0, 0.25)'
                  : '0 8px 20px -4px rgba(0, 0, 0, 0.08)',
              }}
              transition={{
                duration: 0.35,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="relative w-[256px] h-[320px] p-[29px] rounded-[28px] cursor-pointer flex flex-col justify-between outline-none shrink-0 border border-black/5"
            >
              <div className="text-black font-sans text-[17px] font-medium tracking-tight leading-snug">
                {card.quote}
              </div>

              <div className="mt-4 flex items-center gap-2.5">
                <img
                  src={card.avatar}
                  alt={card.author}
                  loading="lazy"
                  decoding="async"
                  className="w-11 h-11 rounded-full object-cover shrink-0 border border-white/50"
                />
                <div className="min-w-0">
                  <div className="text-black font-sans text-xs font-semibold tracking-tight">
                    {card.author}
                  </div>
                  <div className="text-neutral-700 text-[11px] font-sans font-medium mt-0.5">
                    {card.role}
                  </div>
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* Mobile Swipeable View */}
      <div className="md:hidden w-full overflow-x-auto no-scrollbar snap-x snap-mandatory flex gap-4 px-4 py-4">
        {DEFAULT_TESTIMONIALS.map((card, idx) => (
          <div
            key={idx}
            style={{ backgroundColor: card.bgColor }}
            className="snap-center shrink-0 w-[260px] h-[310px] p-6 rounded-[26px] flex flex-col justify-between shadow-md border border-black/5"
          >
            <div className="text-black font-sans text-base font-medium leading-snug">
              {card.quote}
            </div>
            <div className="flex items-center gap-2.5">
              <img
                src={card.avatar}
                alt={card.author}
                className="w-10 h-10 rounded-full object-cover shrink-0"
              />
              <div className="min-w-0">
                <div className="text-black font-sans text-xs font-semibold">
                  {card.author}
                </div>
                <div className="text-neutral-700 text-[11px] font-sans font-medium">
                  {card.role}
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
