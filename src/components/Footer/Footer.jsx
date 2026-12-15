import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';
export default function Footer(){
  const {i18n}=useTranslation();
  const vi=i18n.language.startsWith('vi');
  return (
    <footer className="border-t border-white/10 bg-[#070b10]">
      <div className="section-shell flex flex-col gap-5 py-8 text-sm text-[#7f8e99] sm:flex-row sm:items-center sm:justify-between">
        <p>
          © {new Date().getFullYear()} Đức Cảnh (Paul). {vi?'Kỹ sư phần mềm & Sáng lập Paul Labs.':'Software Engineer & Founder at Paul Labs.'}
        </p>
        <div className="flex flex-wrap items-center gap-6">
          <a
            className="focusable text-[#38bdf8] hover:text-[#7dd3fc] font-semibold flex items-center gap-1"
            href="http://localhost:3002"
            target="_blank"
            rel="noreferrer"
          >
            <span>Paul Labs Studio ↗</span>
          </a>
          <Link className="focusable hover:text-white" to="/services">{vi?'Dịch vụ':'Services'}</Link>
          <Link className="focusable hover:text-white" to="/projects">{vi?'Dự án':'Projects'}</Link>
          <a className="focusable hover:text-white" href="https://zalo.me/0945553908" target="_blank" rel="noreferrer">Zalo (0945 553 908)</a>
        </div>
      </div>
    </footer>
  );
}
