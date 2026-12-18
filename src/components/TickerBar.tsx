import { motion, useReducedMotion } from 'framer-motion';

const DEFAULT_ITEMS = [
  'Business process automation',
  'AI payment OCR',
  'Executive analytics',
  'Marketing attribution',
  'Self-hosted infrastructure',
  'NLP & data science',
];

type TickerBarProps = {
  items?: string[];
  duration?: number;
};

export function TickerBar({ items = DEFAULT_ITEMS, duration = 28 }: TickerBarProps) {
  const reduce = useReducedMotion();
  const loop = [...items, ...items];

  return (
    <div className="overflow-hidden border-b-2 border-[#1A1A1A] bg-[#F5C400]" data-ticker="true" aria-hidden="true">
      <motion.div
        className="flex w-max items-center gap-8 py-2.5 font-headline text-xs font-bold uppercase tracking-widest"
        animate={reduce ? undefined : { x: ['0%', '-50%'] }}
        transition={reduce ? undefined : { duration, repeat: Infinity, ease: 'linear' }}
      >
        {loop.map((item, index) => (
          <span key={`${item}-${index}`} className="flex items-center gap-8 whitespace-nowrap">
            <span>{item}</span>
            <span className="inline-block h-2 w-2 border-2 border-[#1A1A1A] bg-white" />
          </span>
        ))}
      </motion.div>
    </div>
  );
}