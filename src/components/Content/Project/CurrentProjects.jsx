import { useTranslation } from 'react-i18next';
import { HiOutlineArrowUpRight } from 'react-icons/hi2';
import financeCrm from '../../../assets/projects/finance-crm.png';
import eaglePoint from '../../../assets/projects/eagle-point.png';
import americanTopNails from '../../../assets/projects/american-top-nails.png';
import superSaleAgent from '../../../assets/projects/super-sale-agent.png';

export default function CurrentProjects() {
  const { i18n } = useTranslation();
  const vi = i18n.language.startsWith('vi');
  const projects = [
    {
      name: 'Finance CRM', image: financeCrm, type: vi ? 'Nền tảng tài chính' : 'Finance platform',
      description: vi ? 'CRM quản lý khách hàng, giao dịch và dữ liệu tài chính với front-end và back-end tách biệt.' : 'A CRM for clients, transactions and financial data with separate front-end and back-end applications.',
      stack: 'Next.js · NestJS · TypeScript', status: vi ? 'Đang phát triển' : 'In development',
    },
    {
      name: 'Eagle Point', image: eaglePoint, type: vi ? 'Dữ liệu doanh nghiệp' : 'Company intelligence',
      description: vi ? 'Nền tảng khai thác dữ liệu doanh nghiệp theo vị trí, khu vực và ngữ cảnh hoạt động.' : 'A company intelligence platform organized around location, region and operating context.',
      stack: 'Next.js · Geospatial data · API', status: vi ? 'Đang phát triển' : 'In development',
    },
    {
      name: 'American Top Nails', image: americanTopNails, type: vi ? 'Vận hành dịch vụ' : 'Service operations',
      description: vi ? 'Hệ thống quản lý lịch hẹn, khách hàng, kỹ thuật viên và hoạt động vận hành cho nail salon.' : 'Appointment, customer, technician and operational management for a nail salon.',
      stack: 'Next.js · NestJS · PostgreSQL', status: vi ? 'Đang phát triển' : 'In development',
    },
    {
      name: 'Super Sale Agent', image: superSaleAgent, type: vi ? 'AI Agent bán hàng' : 'AI sales agent',
      description: vi ? 'AI Agent hỗ trợ hội thoại, đánh giá khách hàng tiềm năng và đề xuất hành động bán hàng tiếp theo.' : 'An AI agent for sales conversations, lead scoring and next-best-action recommendations.',
      stack: 'AI Agent · MCP · RAG · Automation', status: vi ? 'Đang phát triển' : 'In development',
    },
  ];

  return <section className="section-shell py-28 md:py-40">
    <div className="grid gap-8 lg:grid-cols-[1fr_.45fr] lg:items-end">
      <div><p className="font-mono text-xs uppercase tracking-[.18em] text-[#18bff2]">{vi ? 'Đang thực hiện · 04' : 'In progress · 04'}</p><h2 className="display mt-5 max-w-4xl text-5xl font-medium md:text-7xl">{vi ? 'Bốn sản phẩm đang được xây dựng.' : 'Four products currently being built.'}</h2></div>
      <p className="max-w-md text-lg leading-relaxed text-[#9eacb7]">{vi ? 'Từ hệ thống nghiệp vụ đến AI Agent, mỗi sản phẩm được phát triển quanh một bài toán vận hành cụ thể.' : 'From operational systems to AI agents, each product is built around a specific real-world problem.'}</p>
    </div>
    <div className="mt-16 grid gap-5 lg:grid-cols-2">
      {projects.map((project, index) => <article key={project.name} className="group overflow-hidden rounded-2xl border border-white/10 bg-[#151c23]">
        <div className="relative aspect-[16/9] overflow-hidden border-b border-white/10 bg-[#091016]">
          <img src={project.image} alt={`${project.name} interface preview`} loading="lazy" className="h-full w-full object-contain p-2 transition duration-700 ease-out group-hover:scale-[1.015]" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0d1319]/70 via-transparent to-transparent" />
          <span className="absolute left-5 top-5 rounded-full border border-white/15 bg-[#071018]/75 px-3 py-1.5 font-mono text-[.62rem] uppercase tracking-wider text-white backdrop-blur-md">{project.status}</span>
        </div>
        <div className="p-6 md:p-8">
          <div className="flex items-start justify-between gap-5"><div><p className="font-mono text-[.65rem] uppercase tracking-[.15em] text-[#18bff2]">0{index + 1} · {project.type}</p><h3 className="mt-4 text-3xl font-medium md:text-4xl">{project.name}</h3></div><HiOutlineArrowUpRight className="mt-1 shrink-0 text-2xl text-[#6f808b] transition group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-[#18bff2]" /></div>
          <p className="mt-5 max-w-[58ch] leading-relaxed text-[#aebac3]">{project.description}</p>
          <p className="mt-7 border-t border-white/10 pt-5 font-mono text-xs text-[#18bff2]">{project.stack}</p>
        </div>
      </article>)}
    </div>
  </section>;
}
