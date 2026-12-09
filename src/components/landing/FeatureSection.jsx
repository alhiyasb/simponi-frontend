import heroImage from "../../assets/images/jabar4.png";
import Reveal from "../animation/Reveal";

const features = [
  "Pelaporan aman dan mudah diakses masyarakat",
  "Pemantauan laporan secara transparan",
  "Pendampingan melalui layanan terkait",
  "Data tersimpan dalam sistem digital",
];

export default function FeatureSection() {
  return (
    <section className="relative overflow-hidden bg-white py-10 sm:py-14 lg:py-20">
      <div className="absolute -left-20 top-10 h-48 w-48 rounded-full bg-neutral-100 blur-3xl sm:h-72 sm:w-72" />
      <div className="absolute right-0 top-20 h-56 w-56 rounded-full bg-neutral-200/80 blur-3xl sm:h-80 sm:w-80" />

      <div className="relative mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
          <div>
            <Reveal>
              <h2 className="text-2xl font-black leading-tight tracking-tight text-[#0071fa] sm:text-3xl md:text-4xl lg:mt-5 lg:text-5xl">
                Solusi digital untuk perlindungan masyarakat.
              </h2>
            </Reveal>

            <Reveal>
              <p className="mt-4 max-w-xl text-sm leading-relaxed text-neutral-700 sm:mt-6 sm:text-base lg:text-lg">
                SIMPONI hadir sebagai platform digital yang membantu masyarakat melakukan
                pelaporan, monitoring, dan mendapatkan pendampingan secara cepat dan
                transparan.
              </p>
            </Reveal>

            <div className="mt-6 space-y-3 sm:mt-8 sm:space-y-4">
              {features.map((item, index) => (
                <Reveal key={index}>
                  <button
                    type="button"
                    className="group flex w-full items-center gap-3 rounded-2xl border border-neutral-200 bg-white p-3 text-left shadow-[0_8px_20px_rgba(0,0,0,0.04)] transition-all duration-200 hover:border-[#0071FA] focus:border-[#0071FA] active:border-[#0071FA] sm:gap-4 sm:rounded-[24px] sm:p-3.5"
                  >
                    <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#0071FA] text-xs font-bold text-white shadow-sm transition-colors duration-200 sm:h-9 sm:w-9 sm:text-sm">
                      ✓
                    </div>

                    <p className="text-sm font-medium leading-snug text-black transition-colors duration-200 group-hover:text-[#0071FA] group-focus:text-[#0071FA] group-active:text-[#0071FA] sm:text-base">
                      {item}
                    </p>
                  </button>
                </Reveal>
              ))}
            </div>
          </div>

          <div className="relative">
            <div className="absolute inset-0 rounded-full bg-neutral-200/70 blur-3xl" />

            <Reveal>
              <div className="relative overflow-hidden rounded-[28px] border border-neutral-200 bg-white p-2 shadow-[0_25px_60px_rgba(0,0,0,0.08)] sm:rounded-[40px] sm:p-2.5 lg:rounded-[52px] lg:p-3">
                <img
                  src={heroImage}
                  alt="SIMPONI"
                  className="h-[260px] w-full rounded-[20px] object-cover sm:h-[380px] sm:rounded-[32px] md:h-[440px] lg:h-[520px] lg:rounded-[40px]"
                />
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}