import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import jabar1 from '../../assets/images/jabar1.png';
import jabar2 from '../../assets/images/jabar2.png';
import jabar3 from '../../assets/images/jabar3.png';
import jabar4 from '../../assets/images/jabar4.png';

const backgroundSlides = [jabar1, jabar2, jabar3, jabar4];

const HeroSection = () => {
  const [trackingCode, setTrackingCode] = useState('');
  const [currentSlide, setCurrentSlide] = useState(0);
  const navigate = useNavigate();

  useEffect(() => {
    const intervalId = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % backgroundSlides.length);
    }, 5000);

    return () => clearInterval(intervalId);
  }, []);

  const handleTrackSubmit = (e) => {
    e.preventDefault();

    if (trackingCode.trim()) {
      navigate(`/tracking?kode=${encodeURIComponent(trackingCode.trim())}`);
    } else {
      navigate('/tracking');
    }
  };

  return (
    <section className="relative flex min-h-[580px] items-center overflow-hidden bg-[#0f172a] pb-14 pt-28 text-white sm:min-h-[660px] sm:pb-20 sm:pt-36 lg:min-h-[760px] lg:pb-24 lg:pt-40">
      <div className="absolute inset-0 overflow-hidden">
        {backgroundSlides.map((slide, index) => (
          <div
            key={slide}
            className={`absolute inset-0 bg-cover bg-center transition-opacity duration-1000 ${
              index === currentSlide ? 'opacity-100' : 'opacity-0'
            }`}
            style={{
              backgroundImage: `url(${slide})`,
              filter: 'saturate(0.7) contrast(1.05)',
            }}
          />
        ))}
      </div>

      {/* Overlay gelap tambahan di mobile agar teks kanan tetap kontras */}
      <div className="absolute inset-0 bg-[#0f172a]/55 lg:bg-transparent" />
      <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(15,23,42,0.85),rgba(15,23,42,0.55),rgba(15,23,42,0.35))] lg:bg-[linear-gradient(90deg,rgba(15,23,42,0.78),rgba(15,23,42,0.46),rgba(15,23,42,0.22))]" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(255,255,255,0.18),transparent_35%)]" />

      <div className="relative z-10 mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto w-full max-w-[1200px] pt-2 sm:pt-8 lg:-translate-y-[60px] lg:pt-20">
          <div className="max-w-2xl lg:pt-10">
            <h1 className="text-[1.75rem] font-black leading-[1.12] tracking-tight text-white sm:text-4xl md:text-5xl lg:text-[4rem] lg:leading-[1.08] lg:tracking-[-0.05em]">
              Mencegah Pernikahan Dini,
              <span className="mt-1.5 block text-white sm:mt-2">
                Wujudkan Generasi Emas.
              </span>
            </h1>

            <p className="mt-4 max-w-xl text-sm leading-relaxed text-white/85 sm:mt-6 sm:text-base lg:text-lg">
              SIMPONI menghadirkan layanan pelaporan yang aman, cepat, dan terpercaya untuk membantu
              melindungi anak serta remaja. Setiap laporan dapat dipantau dan ditindaklanjuti secara
              terarah melalui sistem digital terpadu.
            </p>

            <div className="mt-7 flex flex-col items-stretch gap-3 sm:mt-8 sm:flex-row sm:flex-wrap sm:items-center sm:gap-4">
              <Link
                to="/pelaporan"
                className="inline-flex w-full items-center justify-center gap-3 rounded-full bg-[#f8f9fa] px-6 py-3.5 text-sm font-semibold text-[#0f172a] shadow-[0_12px_30px_rgba(15,23,42,0.16)] transition hover:-translate-y-0.5 active:scale-[0.99] sm:w-auto sm:py-3"
              >
                <span className="inline-flex h-3 w-3 shrink-0 items-center justify-center rounded-full bg-[#d92d2d] sm:h-3.5 sm:w-3.5" />
                Lapor Sekarang
              </Link>

              <Link
                to="/tracking"
                className="inline-flex w-full items-center justify-center gap-3 rounded-full border border-white/40 bg-white/10 px-6 py-3.5 text-sm font-semibold text-white backdrop-blur-sm transition hover:bg-white/20 active:scale-[0.99] sm:w-auto sm:py-3"
              >
                Tracking Laporan
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;