import { Link, useLocation } from 'react-router-dom';

type BottomLink = {
  label: string;
  href: string;
  note: string;
};

const ROUTE_LINKS: Record<string, BottomLink[]> = {
  '/': [
    { label: 'Who I Am', href: '/about', note: 'Background, focus, and the way I work.' },
    { label: 'What We Do', href: '/mvps', note: 'Systems and MVPs built to remove operational friction.' },
    { label: 'Impact', href: '/impact', note: 'Measurable outcomes, budgets, and implementation paths.' },
  ],
  '/about': [
    { label: 'What We Do', href: '/mvps', note: 'Explore the systems and MVPs delivered.' },
    { label: 'How We Deliver', href: '/projects', note: 'See the three-phase delivery model and deployed systems.' },
    { label: 'Impact', href: '/impact', note: 'Check the measurable results and investment tiers.' },
  ],
  '/philosophy': [
    { label: 'Who I Am', href: '/about', note: 'More about the person behind the systems.' },
    { label: 'What We Do', href: '/mvps', note: 'Browse capabilities and built MVPs.' },
    { label: 'How We Deliver', href: '/projects', note: 'See how a system is built and run.' },
  ],
  '/mvps': [
    { label: 'Who I Am', href: '/about', note: 'Get to know the architect.' },
    { label: 'How We Deliver', href: '/projects', note: 'Review the delivery model and production systems.' },
    { label: 'Impact', href: '/impact', note: 'See outcomes, tools, and budget tiers.' },
  ],
  '/impact': [
    { label: 'What We Do', href: '/mvps', note: 'Explore the systems and MVPs.' },
    { label: 'How We Deliver', href: '/projects', note: 'See how delivery and engagement work.' },
    { label: 'Who I Am', href: '/about', note: 'Meet the architect behind the work.' },
  ],
  '/projects': [
    { label: 'Impact', href: '/impact', note: 'See measurable outcomes and investment tiers.' },
    { label: 'What We Do', href: '/mvps', note: 'Browse capabilities and built MVPs.' },
    { label: 'Who I Am', href: '/about', note: 'Get to know the architect.' },
  ],
  '/meta-ads-performance': [
    { label: 'Back to Systems', href: '/projects', note: 'Return to the full project portfolio.' },
    { label: 'What We Do', href: '/mvps', note: 'Explore capabilities and built MVPs.' },
    { label: 'Impact', href: '/impact', note: 'See outcomes, tools, and budget tiers.' },
  ],
  '/weather-prediction': [
    { label: 'Back to Systems', href: '/projects', note: 'Return to the full project portfolio.' },
    { label: 'What We Do', href: '/mvps', note: 'Explore capabilities and built MVPs.' },
    { label: 'Impact', href: '/impact', note: 'See outcomes, tools, and budget tiers.' },
  ],
};

const FALLBACK_LINKS = ROUTE_LINKS['/'];

export function BottomLinks() {
  const { pathname } = useLocation();
  const links = ROUTE_LINKS[pathname] ?? FALLBACK_LINKS;

  return (
    <section
      aria-labelledby="bottom-links-heading"
      className="border-t-2 border-[#1A1A1A] bg-white"
    >
      <div className="mx-auto max-w-7xl px-6 py-12 md:px-12 md:py-16">
        <div className="mb-6 flex flex-wrap items-end justify-between gap-2">
          <h2
            id="bottom-links-heading"
            className="font-headline text-xs font-bold uppercase tracking-widest text-[#4A4A4A]"
          >
            Keep exploring
          </h2>
          <span className="font-mono text-[10px] uppercase tracking-widest text-[#4A4A4A]">
            Next / Page
          </span>
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-3 md:gap-6">
          {links.map((link, index) => (
            <Link
              key={link.href}
              to={link.href}
              className="group flex items-center justify-between gap-4 border-2 border-[#1A1A1A] bg-[#F4F3EF] p-5 brutal-shadow brutal-shadow-hover transition-all hover:bg-[#F5C400]"
            >
              <span className="min-w-0">
                <span className="block font-mono text-[10px] uppercase tracking-widest text-[#4A4A4A]">
                  0{index + 1} / Page
                </span>
                <span className="mt-1 block font-headline text-lg font-bold uppercase leading-tight group-hover:text-[#0047FF]">
                  {link.label}
                </span>
                <span className="mt-1 block text-sm leading-snug text-[#4A4A4A]">{link.note}</span>
              </span>
              <span
                className="material-symbols-outlined flex-none text-2xl transition-transform duration-300 group-hover:translate-x-1"
                aria-hidden="true"
              >
                arrow_forward
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}