import { useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';
import { HiOutlineArrowLeft, HiOutlineArrowRight } from 'react-icons/hi2';
import Header from '../../components/Header/Header';
import Footer from '../../components/Footer/Footer';
import FloatingContact from '../../components/FloatingContact';
import BusinessAutomation from '../../components/Content/Service/BusinessAutomation';
const ZALO = 'https://zalo.me/0945553908';

export default function ServicesPage() {
  const { i18n } = useTranslation();
  const vi = i18n.language.startsWith('vi');
  useEffect(() => { window.scrollTo(0, 0); }, []);
  useEffect(() => { document.title = 'Services | Đức Cảnh (Paul)'; }, [vi]);

  const benefits = vi ? [
    ['Tăng độ tin cậy', 'Dịch vụ và năng lực được trình bày nhất quán trên tên miền riêng.'],
    ['Nhận đúng nhu cầu', 'Nội dung được tổ chức theo hành trình và mục tiêu của khách hàng.'],
    ['Chủ động vận hành', 'Dễ cập nhật, mở rộng và không phụ thuộc hoàn toàn vào mạng xã hội.'],
    ['Có thể đo lường', 'Theo dõi nguồn truy cập và các sự kiện chuyển đổi quan trọng.'],
  ] : [
    ['Build trust', 'Present your services consistently on your own domain.'],
    ['Match intent', 'Structure content around the customer journey.'],
    ['Own operations', 'Update and scale without relying entirely on social platforms.'],
    ['Measure outcomes', 'Track acquisition and important conversion events.'],
  ];
  const solutions = vi ? [
    ['Landing page', 'Trang tập trung vào một chiến dịch, dịch vụ hoặc mục tiêu chuyển đổi cụ thể.'],
    ['Website theo ngành', 'Thiết kế riêng cho bán hàng, giáo dục, dịch vụ, nhà hàng và doanh nghiệp.'],
    ['Web app & NestJS API', 'Hệ thống quản trị và API có cấu trúc rõ ràng, dễ kiểm thử và bảo trì.'],
    ['AI Agent', 'Trợ lý AI với MCP, RAG, bộ nhớ và công cụ theo nghiệp vụ.'],
    ['Automation doanh nghiệp', 'Tự động hóa dữ liệu, email, báo cáo và quy trình lặp lại bằng n8n.'],
    ['Tối ưu & bàn giao', 'Responsive, SEO kỹ thuật, hiệu suất và tài liệu vận hành rõ ràng.'],
  ] : [
    ['Landing pages', 'Focused pages for campaigns, services and conversion goals.'],
    ['Industry websites', 'Custom sites for commerce, education, hospitality and services.'],
    ['Web apps & NestJS APIs', 'Structured, testable and maintainable operational systems.'],
    ['AI agents', 'Assistants powered by MCP, RAG, memory and business tools.'],
    ['Business automation', 'Automate data, email, reporting and repetitive processes with n8n.'],
    ['Optimization & handover', 'Responsive delivery, technical SEO, performance and documentation.'],
  ];

  return <main className="min-h-screen overflow-hidden bg-[#0d1319] text-[#f4f7f9]">
    <Header/><div className="noise"/>
    <section className="relative border-b border-white/10 pb-28 pt-28"><div className="section-shell relative"><Link to="/" className="inline-flex items-center gap-2 text-sm text-[#96a5b0]"><HiOutlineArrowLeft/>{vi?'Trang chủ':'Home'}</Link><h1 className="display mt-12 max-w-5xl text-5xl font-semibold md:text-8xl">{vi?'Landing page và website theo ngành, thiết kế đúng nhu cầu.':'Landing pages and industry websites, built around your needs.'}</h1><p className="mt-7 max-w-[62ch] text-lg text-[#b9c5ce]">{vi?'Bạn làm việc trực tiếp với mình để làm rõ vấn đề, chọn giải pháp vừa đủ, triển khai nhanh và dễ bảo trì về sau.':'Work directly with me to clarify the problem, deliver quickly and keep the result maintainable.'}</p><a href={ZALO} target="_blank" rel="noreferrer" className="mt-10 inline-flex items-center gap-3 rounded-xl bg-[#18bff2] px-6 py-4 font-semibold text-[#071018]">{vi?'Trao đổi với Paul':'Talk to Paul'}<HiOutlineArrowRight/></a></div></section>
    <section className="section-shell py-28 md:py-40"><h2 className="display max-w-4xl text-5xl md:text-7xl">{vi?'Một website tốt tạo ra giá trị gì?':'What does a well-built website deliver?'}</h2><div className="mt-14 grid gap-4 md:grid-cols-4">{benefits.map((x,i)=><article key={x[0]} className={`rounded-2xl border p-7 ${i===0?'border-[#18bff2] bg-[#18bff2] text-[#071018]':'border-white/10 bg-[#151c23]'}`}><span className="font-mono text-4xl opacity-40">0{i+1}</span><h3 className="mt-12 text-xl font-semibold">{x[0]}</h3><p className="mt-4 opacity-75">{x[1]}</p></article>)}</div></section>
    <section className="section-shell pb-32"><h2 className="display max-w-4xl text-5xl md:text-7xl">{vi?'Dịch vụ được thiết kế cho nhu cầu thực tế.':'Services designed for real operational needs.'}</h2><div className="mt-14 grid gap-4 md:grid-cols-2 lg:grid-cols-3">{solutions.map((x,i)=><article key={x[0]} className="rounded-2xl border border-white/10 bg-[#151c23] p-7"><span className="font-mono text-xs text-[#18bff2]">0{i+1}</span><h3 className="mt-12 text-2xl font-semibold">{x[0]}</h3><p className="mt-4 leading-relaxed text-[#9eacb7]">{x[1]}</p></article>)}</div></section>
    <BusinessAutomation/>
    <section className="section-shell pb-32"><div className="rounded-2xl bg-[#18bff2] p-8 text-[#071018] md:p-14"><h2 className="display max-w-4xl text-5xl md:text-7xl">{vi?'Trao đổi dự án với Paul.':'Discuss your project with Paul.'}</h2><p className="mt-6 max-w-xl">{vi?'Gửi nhu cầu hiện tại, mình sẽ đề xuất hướng triển khai phù hợp.':'Send your requirements and receive a practical implementation direction.'}</p><a href={ZALO} target="_blank" rel="noreferrer" className="mt-9 inline-flex items-center gap-3 rounded-xl bg-[#071018] px-6 py-4 font-semibold text-white">Zalo<HiOutlineArrowRight/></a></div></section>
    <Footer/><FloatingContact/>
  </main>;
}
