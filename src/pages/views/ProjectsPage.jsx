import { useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import Header from '../../components/Header/Header';
import Footer from '../../components/Footer/Footer';
import FloatingContact from '../../components/FloatingContact';
import CurrentProjects from '../../components/Content/Project/CurrentProjects';
import Project from '../../components/Content/Project/Project';
import petshop from '../../assets/react/petshop.png';
import gara from '../../assets/react/gara.jpg';
import zuntie from '../../assets/react/zuntie.jpg';

export default function ProjectsPage() {
  const { i18n } = useTranslation();
  const vi = i18n.language.startsWith('vi');

  useEffect(() => { window.scrollTo(0, 0); }, []);
  useEffect(() => { document.title = 'Portfolio | Đức Cảnh (Paul)'; }, [vi]);

  const future = vi
    ? [
        ['Pet care commerce', 'Thương mại và dịch vụ chăm sóc thú cưng.'],
        ['Zuntie workspace', 'Không gian cộng tác dành cho đội nhóm nhỏ.'],
        ['Auto garage', 'Đặt lịch và theo dõi quá trình sửa chữa xe.'],
      ]
    : [
        ['Pet care commerce', 'Commerce and care services for pet owners.'],
        ['Zuntie workspace', 'Collaboration for small teams.'],
        ['Auto garage', 'Booking and repair tracking for auto services.'],
      ];
  const images = [petshop, zuntie, gara];

  return <main className="min-h-screen overflow-hidden bg-[#0d1319] text-[#f4f7f9]">
    <Header />
    <div className="noise" />
    <section className="section-shell pb-24 pt-32">
      <p className="font-mono text-xs uppercase tracking-[.18em] text-[#18bff2]">Portfolio</p>
      <h1 className="display mt-7 max-w-5xl text-6xl font-semibold md:text-8xl">
        {vi ? 'Toàn bộ dự án, từ nền tảng đến sản phẩm thực tế.' : 'A complete project archive, from foundations to real products.'}
      </h1>
      <p className="mt-7 max-w-[62ch] text-lg text-[#aebac3]">
        {vi ? 'Các dự án đang phát triển, sản phẩm full-stack, AI Agent, automation và những bài thực hành trước đây.' : 'Active work, full-stack products, AI agents, automation and earlier practice projects.'}
      </p>
    </section>
    <CurrentProjects />
    <section className="border-y border-white/10 bg-[#11181f] py-24"><Project /></section>
    <section className="section-shell py-28 md:py-40">
      <h2 className="display max-w-4xl text-5xl font-medium md:text-7xl">{vi ? 'Các dự án trong tương lai.' : 'Future projects.'}</h2>
      <div className="mt-14 grid gap-4 md:grid-cols-3">
        {future.map((item, index) => <article key={item[0]} className="group relative min-h-[30rem] overflow-hidden rounded-2xl border border-white/10">
          <img src={images[index]} alt={item[0]} loading="lazy" className="absolute inset-0 h-full w-full object-contain p-3 brightness-105 transition duration-700 group-hover:scale-[1.02]" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#071018] via-transparent to-transparent" />
          <div className="absolute inset-x-0 bottom-0 p-7"><h3 className="text-2xl font-medium">{item[0]}</h3><p className="mt-2 text-[#c2ccd3]">{item[1]}</p></div>
        </article>)}
      </div>
    </section>
    <Footer />
    <FloatingContact />
  </main>;
}
