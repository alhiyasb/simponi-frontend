import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import Reveal from "../animation/Reveal";
import jabar5 from "../../assets/images/jabar5.jpg";
import jabar6 from "../../assets/images/jabar6.jpg";

const services = [
  {
    icon: "📝",
    title: "Pelaporan Kasus",
    description:
      "Masyarakat dapat menyampaikan laporan pernikahan dini secara aman melalui platform digital SIMPONI.",
    to: "/pelaporan",
    image: jabar6,
  },
  {
    icon: "🔎",
    title: "Tracking Laporan",
    description:
      "Pantau perkembangan laporan secara transparan menggunakan sistem pelacakan digital.",
    to: "/tracking",
    image: jabar5,
  },
  {
    icon: "📊",
    title: "Melihat Data Transparan",
    description:
      "Akses data dan informasi secara terbuka untuk meningkatkan transparansi serta kepercayaan publik.",
    to: "/data",
    image:
      "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=900&q=80",
  },
];

const cardLinkLabel = ["Lapor Sekarang", "Tracking Sekarang", "Lihat Sekarang"];

export default function ServiceSection() {
  return (
    <section id="layanan" className="bg-white py-12 sm:py-16 lg:py-20">
      <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
        <Reveal>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: "easeOut" }}
            className="mx-auto max-w-3xl text-center"
          >
            <h2 className="text-2xl font-black leading-tight tracking-tight text-[#0071fa] sm:text-3xl md:text-4xl lg:mt-4 lg:text-5xl">
              Solusi digital yang lebih mudah, lebih aman, dan lebih transparan.
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#5F5F5F] sm:mt-5 sm:text-base lg:text-lg">
              Satu platform digital untuk membantu masyarakat melaporkan, memantau, dan
              mendapatkan informasi secara mudah dan akuntabel.
            </p>
          </motion.div>
        </Reveal>

        <Reveal delay={0.2}>
          <div className="mt-10 grid grid-cols-1 gap-5 sm:mt-14 sm:gap-6 md:grid-cols-2 lg:mt-16 lg:grid-cols-3 lg:gap-8">
            {services.map((service, index) => (
              <motion.article
                key={service.title}
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.28,
                  delay: 0.1 + index * 0.12,
                  ease: "easeOut",
                }}
                whileHover={{ y: -8, scale: 1.01 }}
                className="group flex h-full min-h-[290px] flex-col overflow-hidden rounded-2xl border border-[#D9D9D9] bg-white transition-all duration-200 hover:border-[#0071fa] sm:min-h-[340px] sm:rounded-[18px]"
              >
                <div
                  className="relative h-[72px] w-full shrink-0 bg-cover bg-center sm:h-[80px]"
                  style={{
                    backgroundImage: `linear-gradient(rgba(18, 18, 18, 0.35), rgba(18, 18, 18, 0.35)), url(${service.image})`,
                    backgroundSize: "cover",
                    backgroundPosition: "center",
                  }}
                />

                <div className="relative flex flex-1 flex-col px-4 pb-5 pt-0 sm:px-5 sm:pb-6">
                  <div className="-mt-8 flex items-center sm:-mt-9">
                    <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-full border border-[#E8E8E8] bg-white text-2xl shadow-[0_8px_18px_rgba(15,23,42,0.08)] sm:h-[72px] sm:w-[72px] sm:text-3xl">
                      {service.icon}
                    </div>
                  </div>

                  <div className="mt-4 flex-1 sm:mt-5">
                    <h3 className="text-base font-semibold leading-tight text-[#222222] transition-colors duration-200 group-hover:text-[#0071fa] sm:text-[17px]">
                      {service.title}
                    </h3>
                    <p
                      className="mt-2.5 text-xs leading-[1.6] text-[#777777] sm:mt-3 sm:text-sm"
                      style={{
                        display: "-webkit-box",
                        WebkitLineClamp: 4,
                        WebkitBoxOrient: "vertical",
                        overflow: "hidden",
                      }}
                    >
                      {service.description}
                    </p>
                  </div>

                  <Link
                    to={service.to}
                    className="mt-auto inline-flex items-center gap-2 pt-4 text-sm font-semibold text-[#1E3A5F] transition-all duration-200 hover:text-[#0071fa] sm:pt-5"
                  >
                    <span>{cardLinkLabel[index]}</span>
                    <span
                      aria-hidden="true"
                      className="transition-transform duration-200 group-hover:translate-x-1"
                    >
                      →
                    </span>
                  </Link>
                </div>
              </motion.article>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}