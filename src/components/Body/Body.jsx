import { useRef } from 'react';
import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { HiOutlineArrowRight } from 'react-icons/hi2';
import avt from '../../assets/avt.jpg';
import financePreview from '../../assets/node/bewarehouse.png';
import workflowPreview from '../../assets/n8n/n8naiagentfb.png';
import KineticCloud from '../Content/Service/KineticCloud';
import FreelanceCapabilities from '../Content/Service/FreelanceCapabilities';
gsap.registerPlugin(ScrollTrigger);

const copy = {
  vi: {
    role: 'Full-stack developer tại Hà Nội',
    title: 'Xây sản phẩm số', muted: 'rõ ràng và bền vững.',
    intro: 'Mình là Đức Cảnh (Paul), nhận làm landing page, website theo ngành, web app, AI Agent và tự động hóa.',
    projects: 'Xem dự án', talk: 'Trao đổi dự án',
    photo: 'Đức Cảnh (Paul) tại không gian làm việc',
    photoText: 'Biến yêu cầu phức tạp thành trải nghiệm dễ sử dụng.',
    about: 'Mình không chỉ viết code. Mình cùng khách hàng làm rõ vấn đề, chọn giải pháp phù hợp và triển khai nhanh.',
    serviceTitle: 'Giải pháp vừa đủ cho hiện tại, dễ bảo trì khi phát triển tiếp.',
    serviceText: 'Bạn làm việc trực tiếp với mình từ lúc lên ý tưởng, xác định ưu tiên đến phát triển và hỗ trợ sau triển khai.',
    services: [
      ['Landing page & website theo ngành', 'Thiết kế riêng theo dịch vụ, bán hàng, giáo dục, nhà hàng và nhu cầu kinh doanh cụ thể.', 'Next.js · React · Tailwind'],
      ['Web app & API', 'Kiến trúc dễ mở rộng, kiểm thử và bảo trì.', 'NestJS · Node.js · PostgreSQL'],
      ['AI Agent', 'Trợ lý AI có công cụ, bộ nhớ và nguồn tri thức riêng cho từng nghiệp vụ.', 'AI Agent · MCP · RAG'],
      ['Tự động hóa', 'Workflow và tích hợp hệ thống giúp giảm thao tác lặp lại.', 'n8n · Python · API'],
    ],
    clients: 'Hợp tác hiện tại.',
    clientText: 'Những mối quan hệ hợp tác mình đang duy trì, từ khách hàng quốc tế đến đội ngũ sản phẩm trong nước.',
    all: 'Xem toàn bộ dự án', journey: 'Kinh nghiệm được xây từ dự án thực tế.',
    contact: 'Bạn có dự án cần một hướng triển khai rõ ràng?', gmail: 'Mở Gmail', zalo: 'Nhắn Zalo',
  },
  en: {
    role: 'Full-stack developer in Hanoi',
    title: 'Building digital products', muted: 'with clarity and longevity.',
    intro: 'I am Đức Cảnh (Paul), building landing pages, industry websites, web apps, AI agents and automation.',
    projects: 'View projects', talk: 'Start a project',
    photo: 'Đức Cảnh (Paul) in his workspace', photoText: 'Turning complex requirements into usable digital experiences.',
    about: 'I help clients clarify the problem, choose the right solution and deliver a useful product quickly.',
    serviceTitle: 'Right-sized solutions today, maintainable as they grow.',
    serviceText: 'Work directly with me from early ideas and priorities through development and post-launch support.',
    services: [
      ['Landing pages & industry websites', 'Custom websites for services, commerce, education and specific business needs.', 'Next.js · React · Tailwind'],
      ['Web apps & APIs', 'Testable, scalable and maintainable architecture.', 'NestJS · Node.js · PostgreSQL'],
      ['AI agents', 'AI assistants with tools, memory and private knowledge for specific workflows.', 'AI Agent · MCP · RAG'],
      ['Automation', 'Workflows and integrations that reduce repetitive work.', 'n8n · Python · API'],
    ],
    clients: 'Current collaborations.', clientText: 'Ongoing relationships with international clients and local product teams.',
    all: 'View all projects', journey: 'Experience built through real projects.',
    contact: 'Have a project that needs a clear direction?', gmail: 'Open Gmail', zalo: 'Chat on Zalo',
  },
};
const technologies = ['NEXT.JS', 'NESTJS', 'REACT', 'NODE.JS', 'AI AGENTS', 'MCP', 'RAG', 'N8N', 'PYTHON', 'POSTGRESQL'];

export default function Body() {
  const scope = useRef(null);
  const { i18n } = useTranslation();
  const vi = i18n.language.startsWith('vi');
  const c = copy[vi ? 'vi' : 'en'];
  useGSAP(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const ctx = gsap.context(() => {
      gsap.from('.hero-line', { y: 60, opacity: 0, duration: 1, stagger: .1, ease: 'power3.out' });
      gsap.from('.hero-photo', { scale: .94, opacity: 0, duration: 1.1, delay: .2, ease: 'power3.out' });
      gsap.utils.toArray('.reveal').forEach((el) => gsap.from(el, { y: 36, opacity: 0, duration: .8, scrollTrigger: { trigger: el, start: 'top 88%' } }));
      gsap.to('.tech-track', { xPercent: -50, duration: 28, repeat: -1, ease: 'none' });
    }, scope);
    return () => ctx.revert();
  }, { scope });

  return <div ref={scope} id="main-content">
    <section id="about" className="section-shell grid min-h-[100dvh] scroll-mt-24 items-center gap-10 pb-16 pt-24 lg:grid-cols-[1.08fr_.92fr]">
      <div><p className="hero-line font-mono text-xs uppercase tracking-[.18em] text-[#18bff2]">{c.role}</p><h1 className="display hero-line mt-7 text-[clamp(3.5rem,7vw,7.2rem)] font-semibold">{c.title}<span className="block text-[#9db0bd]">{c.muted}</span></h1><p className="hero-line mt-7 max-w-xl text-lg text-[#bac6ce]">{c.intro}</p><div className="hero-line mt-9 flex gap-3"><Link to="/projects" className="rounded-xl bg-[#18bff2] px-6 py-4 font-semibold text-[#071018]">{c.projects}</Link><a href="https://zalo.me/0945553908" target="_blank" rel="noreferrer" className="rounded-xl border border-white/15 px-6 py-4">{c.talk}</a></div></div>
      <div className="hero-photo relative overflow-hidden rounded-2xl border border-white/10 p-2"><img src={avt} alt={c.photo} className="h-[62dvh] min-h-[30rem] w-full rounded-xl object-cover object-[center_28%] brightness-110"/><div className="absolute inset-x-2 bottom-2 bg-gradient-to-t from-[#071018] p-7 pt-28"><p className="text-xl">{c.photoText}</p></div></div>
    </section>
    <section className="section-shell py-28 md:py-40"><h2 className="reveal display max-w-6xl text-5xl md:text-7xl">{c.about}</h2><div className="reveal mt-14 grid gap-8 border-t border-white/10 pt-8 sm:grid-cols-3">{[['13+',vi?'dự án đã hoàn thiện':'completed projects'],['02',vi?'bối cảnh vận hành thực tế':'real operational contexts'],['05',vi?'nhóm giải pháp chính':'core service areas']].map(x=><div key={x[1]}><b className="font-mono text-4xl text-[#18bff2]">{x[0]}</b><p className="mt-2 text-[#9eacb7]">{x[1]}</p></div>)}</div></section>
    <section id="services" className="section-shell py-28 md:py-40"><h2 className="reveal display max-w-5xl text-5xl md:text-7xl">{c.serviceTitle}</h2><p className="reveal mt-6 max-w-[62ch] text-lg text-[#9eacb7]">{c.serviceText}</p><div className="mt-14 grid gap-4 md:grid-cols-2">{c.services.map((s,i)=><article key={s[0]} className="reveal rounded-2xl border border-white/10 bg-[#151c23] p-7"><span className="font-mono text-xs text-[#18bff2]">0{i+1}</span><h3 className="mt-16 text-3xl">{s[0]}</h3><p className="mt-4 text-[#aebac3]">{s[1]}</p><p className="mt-7 font-mono text-xs text-[#18bff2]">{s[2]}</p></article>)}</div><Link to="/services" className="mt-8 inline-flex items-center gap-3 text-[#18bff2]">{vi?'Xem chi tiết dịch vụ':'Explore services'}<HiOutlineArrowRight/></Link></section>
    <section className="overflow-hidden border-y border-white/10 py-7"><div className="tech-track flex w-max whitespace-nowrap text-2xl text-[#8fa0ac]">{[0,1].flatMap(r=>technologies.map(x=><span key={`${r}-${x}`} className="mx-8">{x}<i className="ml-16 text-[#18bff2]">•</i></span>))}</div></section>
    <KineticCloud/><FreelanceCapabilities/>
    {/* PAUL LABS STUDIO SHOWCASE SECTION */}
    <section className="section-shell py-20 md:py-28">
      <div className="relative overflow-hidden rounded-3xl border border-[#18bff2]/30 bg-gradient-to-b from-[#0c1824] via-[#0d151e] to-[#071018] p-8 md:p-14 shadow-2xl">
        <div className="absolute top-0 right-0 -mr-20 -mt-20 h-80 w-80 rounded-full bg-[#18bff2]/10 blur-3xl pointer-events-none" />
        <div className="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-10">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#18bff2]/40 bg-[#18bff2]/10 px-3.5 py-1 text-xs font-bold text-[#18bff2] tracking-wider uppercase">
              <span className="h-2 w-2 rounded-full bg-[#18bff2] animate-pulse" />
              <span>Paul Labs Studio • Thương Mại Hóa & Tự Động Hóa AI</span>
            </div>

            <h2 className="display mt-6 text-4xl sm:text-5xl md:text-6xl font-bold leading-tight text-white">
              {vi ? (
                <>Dự án số hoàn thiện — <span className="text-[#18bff2]">Chỉnh theo thương hiệu là chạy.</span></>
              ) : (
                <>Production-Ready Builds — <span className="text-[#18bff2]">Customized for your brand.</span></>
              )}
            </h2>

            <p className="mt-5 text-base sm:text-lg text-[#bac6ce] leading-relaxed">
              {vi ? (
                <>Paul Labs là digital studio do Đức Cảnh sáng lập. Nơi cung cấp hơn <strong>27+ mẫu demo dựng sẵn</strong> (Landing Page chuyển đổi cao, Web App & SaaS, E-Commerce VietQR, Tool tiện ích & Automation n8n) cùng chính sách <strong>chỉ cọc 10% khởi động</strong>, tặng kèm Tên miền + Server 1 năm và bảo hành 12 tháng trọn gói.</>
              ) : (
                <>Founded by Duc Canh, Paul Labs is a digital product studio offering <strong>27+ battle-tested pre-built solutions</strong> with direct 1:1 engineering, a 10% kickoff deposit model, free 1-year domain/hosting, and comprehensive 12-month warranty.</>
              )}
            </p>

            <div className="mt-8 grid grid-cols-2 sm:grid-cols-4 gap-4 text-xs font-mono text-[#9db0bd] border-t border-white/10 pt-6">
              <div>
                <span className="block text-[#18bff2] font-bold text-sm">10% Cọc</span>
                <span>Nghiệm thu trước</span>
              </div>
              <div>
                <span className="block text-[#18bff2] font-bold text-sm">0đ Domain & VPS</span>
                <span>Tặng 1 năm đầu</span>
              </div>
              <div>
                <span className="block text-[#18bff2] font-bold text-sm">12 Tháng</span>
                <span>Bảo hành bao trọn</span>
              </div>
              <div>
                <span className="block text-[#18bff2] font-bold text-sm">100% Code</span>
                <span>Bàn giao trọn quyền</span>
              </div>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row lg:flex-col gap-4 shrink-0">
            <a
              href="http://localhost:3002/demos"
              target="_blank"
              rel="noreferrer"
              className="flex items-center justify-center gap-2 rounded-2xl bg-[#18bff2] px-8 py-4 font-bold text-[#071018] shadow-lg shadow-[#18bff2]/25 hover:bg-[#5bd5f8] transition active:scale-95 text-center text-sm sm:text-base"
            >
              <span>{vi ? 'Xem 27+ Mẫu Demo Live' : 'Explore 27+ Live Demos'}</span>
              <HiOutlineArrowRight className="text-lg" />
            </a>
            <a
              href="http://localhost:3002/quote"
              target="_blank"
              rel="noreferrer"
              className="flex items-center justify-center gap-2 rounded-2xl border border-white/20 bg-white/5 px-8 py-4 font-semibold text-white hover:bg-white/10 transition text-center text-sm sm:text-base"
            >
              <span>{vi ? 'Nhận Báo Giá Dự Toán (0đ)' : 'Instant Cost Calculator'}</span>
            </a>
          </div>
        </div>
      </div>
    </section>
    <section className="section-shell py-28 md:py-40"><p className="font-mono text-xs uppercase tracking-[.18em] text-[#18bff2]">{vi?'Quan hệ khách hàng':'Client relationships'}</p><div className="mt-5 grid gap-10 lg:grid-cols-[.85fr_1.15fr]"><div><h2 className="reveal display max-w-xl text-5xl md:text-7xl">{c.clients}</h2><p className="mt-6 max-w-[48ch] text-lg text-[#9eacb7]">{c.clientText}</p><p className="mt-12 max-w-md border-l-2 border-[#18bff2] pl-5 text-[#c4ced5]">{vi?'Từ dự án quốc tế cần bảo trì dài hạn đến đội ngũ sản phẩm cần backend và AI Agent, mỗi hình thức hợp tác đều được làm việc trực tiếp với mình.':'From long-term international maintenance to product teams needing backend and AI agents, every collaboration works directly with me.'}</p></div><div className="grid grid-cols-2 border-l border-t border-white/10">{[['03',vi?'khách hàng & đối tác':'clients & partners'],['02',vi?'thị trường':'markets'],['01',vi?'khách hàng quốc tế':'international client'],['02',vi?'hợp tác đang duy trì':'active collaborations']].map((x,i)=><article key={x[1]} className="reveal min-h-48 border-b border-r border-white/10 p-6 md:p-8"><span className="font-mono text-[.65rem] text-[#657681]">0{i+1}</span><strong className="mt-8 block font-mono text-5xl text-[#18bff2] md:text-6xl">{x[0]}</strong><p className="mt-3 max-w-[18ch] text-[#b7c2ca]">{x[1]}</p></article>)}</div></div><div className="mt-10 flex flex-wrap gap-x-8 gap-y-3 border-t border-white/10 pt-6 text-sm text-[#8797a2]"><span><b className="text-white">WF-Joost</b> · {vi?'Hà Lan · bảo trì dài hạn':'Netherlands · long-term maintenance'}</span><span><b className="text-white">3Nest Invest</b> · Backend & AI Agent</span><span><b className="text-white">NetBase JSC</b> · Automation</span></div></section>
    <section id="projects" className="section-shell py-28 md:py-40"><p className="font-mono text-xs uppercase tracking-[.18em] text-[#18bff2]">{vi?'Sản phẩm thực tế':'Live product work'}</p><div className="mt-5 flex flex-col justify-between gap-6 lg:flex-row lg:items-end"><h2 className="reveal display max-w-5xl text-5xl md:text-7xl">{vi?'Đang được sử dụng, đồng thời tiếp tục phát triển.':'In use today, while continuing to evolve.'}</h2><p className="max-w-sm text-[#9eacb7]">{vi?'Có người dùng thực tế, có vòng phản hồi và vẫn được cải tiến theo nhu cầu vận hành.':'Real users, real feedback loops and continuous operational improvements.'}</p></div><div className="mt-14 space-y-6">{[[financePreview,'Finance CRM','01',vi?'Hệ thống quản lý tài chính và quan hệ khách hàng; front-end và back-end được phát triển song song.':'Finance and customer management with front-end and back-end evolving together.','Next.js · NestJS · TypeScript'],[workflowPreview,'WF-Joost','02',vi?'Workflow đang vận hành cho khách hàng Hà Lan, tiếp tục được theo dõi, bảo trì và điều chỉnh.':'A live Dutch client workflow under active monitoring, maintenance and iteration.','n8n · Automation · API']].map((x,i)=><article key={x[1]} className={`reveal group grid overflow-hidden rounded-2xl border border-white/10 bg-[#151c23] lg:grid-cols-[1.25fr_.75fr] ${i%2?'lg:[&>div:first-child]:order-2':''}`}><div className="relative min-h-72 overflow-hidden bg-[#0a1015]"><img src={x[0]} alt={`${x[1]} preview`} className="absolute inset-0 h-full w-full object-cover object-top transition duration-700 group-hover:scale-[1.025]"/><div className="absolute inset-0 bg-gradient-to-t from-[#071018]/65 via-transparent to-transparent"/></div><div className="flex flex-col justify-between p-7 md:p-10"><div><div className="flex items-center justify-between"><span className="font-mono text-xs text-[#18bff2]">{x[2]}</span><div className="flex gap-2"><span className="rounded-full border border-[#18bff2]/40 px-3 py-1 font-mono text-[.6rem] uppercase text-[#18bff2]">{vi?'Đang sử dụng':'In use'}</span><span className="rounded-full border border-white/15 px-3 py-1 font-mono text-[.6rem] uppercase text-[#aebac3]">{vi?'Đang phát triển':'In development'}</span></div></div><h3 className="mt-12 text-4xl md:text-5xl">{x[1]}</h3><p className="mt-5 leading-relaxed text-[#b5c1c9]">{x[3]}</p></div><p className="mt-10 font-mono text-xs text-[#18bff2]">{x[4]}</p></div></article>)}</div><Link to="/projects" className="mt-8 inline-flex items-center gap-3 rounded-xl bg-[#18bff2] px-5 py-3 font-semibold text-[#071018]">{c.all}<HiOutlineArrowRight/></Link></section>
    <section id="experience-education" className="section-shell py-28 md:py-40"><h2 className="reveal display text-5xl md:text-7xl">{c.journey}</h2><div className="mt-14 space-y-4">{[[vi?'Hiện tại':'Present','3Nest Invest',vi?'Backend Developer — NestJS API và tích hợp AI Agent.':'Backend Developer — NestJS APIs and AI Agent integration.'],['2025 — '+(vi?'hiện tại':'present'),'WF-Joost · Netherlands',vi?'Phát triển và bảo trì workflow tự động hóa.':'Automation workflow development and maintenance.'],['2024 — 2025','NetBase JSC',vi?'Phát triển workflow bằng n8n và JavaScript.':'Automation workflows with n8n and JavaScript.']].map(x=><article key={x[1]} className="reveal grid rounded-2xl border border-white/10 bg-[#151c23] p-7 md:grid-cols-[.4fr_.6fr_1fr]"><p className="font-mono text-xs text-[#18bff2]">{x[0]}</p><h3 className="text-2xl">{x[1]}</h3><p className="text-[#9eacb7]">{x[2]}</p></article>)}</div></section>
    <section id="contact" className="section-shell py-28 md:py-40"><h2 className="reveal display text-6xl md:text-8xl">{c.contact}</h2><div className="mt-10 flex gap-3"><a href="https://mail.google.com/mail/?view=cm&fs=1&to=nguyenduccanh1523@gmail.com" target="_blank" rel="noreferrer" className="rounded-xl bg-[#18bff2] px-6 py-4 font-semibold text-[#071018]">{c.gmail}</a><a href="https://zalo.me/0945553908" target="_blank" rel="noreferrer" className="rounded-xl border border-white/15 px-6 py-4">{c.zalo}</a></div></section>
  </div>;
}
