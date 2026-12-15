import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Link,useLocation,useNavigate } from 'react-router-dom';
import { HiOutlineBars3,HiOutlineXMark } from 'react-icons/hi2';
export default function Header(){
 const [open,setOpen]=useState(false);const {i18n}=useTranslation();const nav=useNavigate();const location=useLocation();const vi=i18n.language.startsWith('vi');
 const l=vi?{about:'Giới thiệu',services:'Dịch vụ',projects:'Dự án',contact:'Liên hệ',cta:'Trao đổi dự án'}:{about:'About',services:'Services',projects:'Projects',contact:'Contact',cta:'Start a project'};
 const go=id=>{setOpen(false);if(location.pathname!=='/'){nav('/');setTimeout(()=>document.getElementById(id)?.scrollIntoView({behavior:'smooth'}),80)}else document.getElementById(id)?.scrollIntoView({behavior:'smooth'})};
 const lang=x=>{i18n.changeLanguage(x);localStorage.setItem('language',x)};
 return <header className="fixed inset-x-0 top-0 z-50 px-3 pt-3"><nav className="mx-auto flex h-16 max-w-7xl items-center justify-between rounded-2xl border border-white/10 bg-[#12171c]/90 px-4 shadow-[inset_0_1px_rgba(255,255,255,.06)] backdrop-blur-xl md:px-6">
  <div className="flex items-center gap-3">
    <Link to="/" className="focusable shrink-0 font-semibold tracking-[-.03em]">Đức Cảnh <span className="text-[#18bff2]">(Paul)</span></Link>
    <a
      href="http://localhost:3002"
      target="_blank"
      rel="noreferrer"
      className="hidden sm:inline-flex items-center gap-1.5 rounded-full border border-[#18bff2]/40 bg-[#18bff2]/10 px-3 py-1 text-xs font-bold text-[#18bff2] hover:bg-[#18bff2]/20 transition shadow-sm"
      title="Khám phá Paul Labs - Studio giải pháp số & 27+ mẫu demo dựng sẵn"
    >
      <span className="h-1.5 w-1.5 rounded-full bg-[#18bff2] animate-pulse"></span>
      <span>Paul Labs ↗</span>
    </a>
  </div>
  <div className="hidden items-center gap-6 lg:flex">
    <a
      href="http://localhost:3002/demos"
      target="_blank"
      rel="noreferrer"
      className="focusable text-sm text-[#18bff2] hover:text-white flex items-center gap-1 font-semibold"
    >
      {vi ? '27+ Demo Mẫu' : '27+ Demos'} ↗
    </a>
    <button onClick={()=>go('about')} className="focusable text-sm text-[#b9c2ca] hover:text-white">{l.about}</button>
    <Link to="/services" className={`focusable text-sm hover:text-white ${location.pathname==='/services'?'text-[#18bff2]':'text-[#b9c2ca]'}`}>{l.services}</Link>
    <Link to="/projects" className={`focusable text-sm hover:text-white ${location.pathname==='/projects'?'text-[#18bff2]':'text-[#b9c2ca]'}`}>{l.projects}</Link>
    <button onClick={()=>go('contact')} className="focusable text-sm text-[#b9c2ca] hover:text-white">{l.contact}</button>
  </div>
  <div className="flex items-center gap-2">
    <div className="flex rounded-lg border border-white/10 p-1 text-xs">
      <button aria-label="Tiếng Việt" onClick={()=>lang('vi')} className={`focusable rounded-md px-2 py-1 ${vi?'bg-white text-[#0d1319]':'text-[#8d9aa5]'}`}>VI</button>
      <button aria-label="English" onClick={()=>lang('en')} className={`focusable rounded-md px-2 py-1 ${!vi?'bg-white text-[#0d1319]':'text-[#8d9aa5]'}`}>EN</button>
    </div>
    <a
      href="http://localhost:3002/quote"
      target="_blank"
      rel="noreferrer"
      className="focusable hidden whitespace-nowrap rounded-lg bg-[#18bff2] px-4 py-2 text-sm font-semibold text-[#071018] hover:bg-[#5bd5f8] lg:block shadow-md shadow-[#18bff2]/20"
    >
      {vi ? 'Báo giá Paul Labs ↗' : 'Paul Labs Quote ↗'}
    </a>
    <button aria-label="Menu" onClick={()=>setOpen(!open)} className="focusable p-2 text-2xl lg:hidden">{open?<HiOutlineXMark/>:<HiOutlineBars3/>}</button>
  </div>
 </nav>{open&&<div className="mx-auto mt-2 max-w-7xl rounded-2xl border border-white/10 bg-[#12171c] p-4 lg:hidden space-y-2">
   <a
     href="http://localhost:3002"
     target="_blank"
     rel="noreferrer"
     className="flex items-center justify-between rounded-xl border border-[#18bff2]/30 bg-[#18bff2]/10 p-3 font-bold text-[#18bff2]"
   >
     <span>🚀 Ghé thăm Paul Labs Studio</span>
     <span>27+ Demos ↗</span>
   </a>
   <button onClick={()=>go('about')} className="block w-full px-3 py-2 text-left">{l.about}</button>
   <Link onClick={()=>setOpen(false)} to="/services" className="block px-3 py-2">{l.services}</Link>
   <Link onClick={()=>setOpen(false)} to="/projects" className="block px-3 py-2">{l.projects}</Link>
   <button onClick={()=>go('contact')} className="block w-full px-3 py-2 text-left">{l.contact}</button>
 </div>}</header>;
}
