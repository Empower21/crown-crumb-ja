import { testimonials } from '@/data/testimonials';

const avatarColors = ['#C9BCEF', '#CCFF00', '#FF5DA2'];

export function TestimonialsSection() {
  return (
    <section className="bg-cc-lime border-y-[3px] border-cc-ink py-16 px-6">
      <div className="max-w-[1180px] mx-auto">
        <span className="font-heading text-xs uppercase tracking-[0.05em] text-cc-plum">
          Happy Vendors
        </span>
        <h2 className="font-heading uppercase text-[clamp(34px,5vw,50px)] leading-[0.92] tracking-[-0.02em] mt-1.5 mb-8">
          What our customers say
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {testimonials.slice(0, 3).map((t, i) => (
            <div
              key={t.id}
              className="bg-cc-cream border-[3px] border-cc-ink rounded-[22px] p-6 shadow-[6px_6px_0_#1A1020] flex flex-col gap-3.5"
            >
              <p className="font-semibold text-[15px] leading-relaxed text-cc-ink">
                “{t.quote}”
              </p>
              <div className="flex items-center gap-3 mt-auto">
                <span
                  className="w-[42px] h-[42px] rounded-full border-2 border-cc-ink flex items-center justify-center font-heading text-[17px]"
                  style={{ background: avatarColors[i % avatarColors.length] }}
                >
                  {t.name.charAt(0)}
                </span>
                <div>
                  <div className="font-heading text-sm">{t.name}</div>
                  <div className="text-xs font-semibold text-cc-lav-deep">
                    {t.business}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
