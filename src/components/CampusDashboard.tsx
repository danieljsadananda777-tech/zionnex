import { BookOpen, Users, ClipboardCheck, LayoutDashboard, TrendingUp, Bell, Search, GraduationCap } from 'lucide-react';

/** Illustrative dashboard mock-up built with CSS (not a screenshot, no real data). */
export default function CampusDashboard() {
  const nav = [LayoutDashboard, BookOpen, Users, GraduationCap, ClipboardCheck, TrendingUp];
  return (
    <div className="relative" aria-hidden>
      <div className="absolute -inset-6 rounded-[40px] bg-gradient-to-br from-brand/40 via-cyan/20 to-transparent blur-3xl" />
      <div className="gradient-border-dark relative overflow-hidden rounded-3xl shadow-[0_40px_80px_-30px_rgba(0,0,0,0.7)]">
        {/* window bar */}
        <div className="flex items-center gap-2 border-b border-white/10 bg-navy-950/60 px-4 py-3">
          <span className="h-2.5 w-2.5 rounded-full bg-red-400/80" />
          <span className="h-2.5 w-2.5 rounded-full bg-amber-300/80" />
          <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/80" />
          <span className="ml-3 hidden truncate rounded-md bg-white/5 px-3 py-1 text-[11px] text-mist/50 sm:block">zioncampus.zionnex.com</span>
        </div>

        <div className="flex min-h-[300px] sm:min-h-[360px]">
          {/* sidebar */}
          <div className="flex w-14 flex-col items-center gap-3 border-r border-white/10 bg-navy-950/40 py-4 sm:w-16">
            <span className="mb-2 h-8 w-8 rounded-lg bg-gradient-to-br from-brand to-cyan" />
            {nav.map((Icon, i) => (
              <span key={i} className={`flex h-9 w-9 items-center justify-center rounded-lg ${i === 0 ? 'bg-brand/30 text-cyan ring-1 ring-cyan/30' : 'text-mist/40'}`}>
                <Icon size={16} />
              </span>
            ))}
          </div>

          {/* main */}
          <div className="flex-1 space-y-4 p-4 sm:p-5">
            <div className="flex items-center justify-between gap-3">
              <div>
                <span className="block h-2.5 w-24 rounded-full bg-white/70" />
                <span className="mt-2 block h-2 w-36 rounded-full bg-white/20" />
              </div>
              <div className="flex items-center gap-2 text-mist/50">
                <span className="hidden h-8 items-center gap-2 rounded-lg bg-white/5 px-3 sm:flex"><Search size={13} /><span className="h-1.5 w-14 rounded-full bg-white/15" /></span>
                <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-white/5"><Bell size={14} /></span>
              </div>
            </div>

            <div className="grid grid-cols-3 gap-3">
              {[
                { Icon: BookOpen, label: 'Courses' },
                { Icon: Users, label: 'Students' },
                { Icon: ClipboardCheck, label: 'Assessments' },
              ].map(({ Icon, label }) => (
                <div key={label} className="rounded-xl bg-white/[0.04] p-3 ring-1 ring-white/10">
                  <Icon size={15} className="text-cyan" />
                  <p className="mt-2 truncate text-[10px] font-semibold text-mist/60 sm:text-[11px]">{label}</p>
                  <span className="mt-1.5 block h-2 w-3/5 rounded-full bg-white/30" />
                </div>
              ))}
            </div>

            <div className="grid gap-3 sm:grid-cols-[1.5fr_1fr]">
              <div className="rounded-xl bg-white/[0.04] p-3 ring-1 ring-white/10">
                <p className="text-[11px] font-semibold text-mist/60">Learning progress</p>
                <svg viewBox="0 0 200 70" className="mt-2 h-20 w-full" preserveAspectRatio="none">
                  <defs>
                    <linearGradient id="dashArea" x1="0" x2="0" y1="0" y2="1">
                      <stop offset="0%" stopColor="#22D3EE" stopOpacity="0.45" />
                      <stop offset="100%" stopColor="#22D3EE" stopOpacity="0" />
                    </linearGradient>
                  </defs>
                  <path d="M0,55 C25,50 35,30 60,34 S100,18 125,24 S165,8 200,10 L200,70 L0,70 Z" fill="url(#dashArea)" />
                  <path d="M0,55 C25,50 35,30 60,34 S100,18 125,24 S165,8 200,10" fill="none" stroke="#22D3EE" strokeWidth="2" />
                </svg>
              </div>
              <div className="space-y-2.5 rounded-xl bg-white/[0.04] p-3 ring-1 ring-white/10">
                <p className="text-[11px] font-semibold text-mist/60">Course completion</p>
                {[85, 62, 74].map((w, i) => (
                  <span key={i} className="block h-2 rounded-full bg-white/10">
                    <span className="block h-full rounded-full bg-gradient-to-r from-brand to-cyan" style={{ width: `${w}%` }} />
                  </span>
                ))}
              </div>
            </div>

            <div className="space-y-2">
              {[0, 1].map((i) => (
                <div key={i} className="flex items-center gap-3 rounded-xl bg-white/[0.03] px-3 py-2.5 ring-1 ring-white/5">
                  <span className="h-7 w-7 shrink-0 rounded-full bg-gradient-to-br from-electric/60 to-cyan/40" />
                  <span className="h-2 w-1/3 rounded-full bg-white/25" />
                  <span className="ml-auto h-5 w-14 rounded-full bg-cyan/15 ring-1 ring-cyan/25" />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
