import { useEffect,useState } from 'react';
import { useTranslation } from 'react-i18next';
import ProjectCard from './ProjectCard';
import ProjectModal from './ProjectModal';
import { getProjectData } from './projectData';
export default function Project(){
 const {i18n}=useTranslation(); const vi=i18n.language.startsWith('vi'); const data=getProjectData(vi?'vi':'en'); const cats=vi?[['all','Tất cả'],['html','HTML / CSS'],['web','React / Node'],['javascript','JavaScript'],['n8n','Tự động hóa']]:[['all','All'],['html','HTML / CSS'],['web','React / Node'],['javascript','JavaScript'],['n8n','Automation']];
 const [active,setActive]=useState('all'); const [count,setCount]=useState(8); const [selected,setSelected]=useState(null);
 useEffect(()=>setCount(8),[active]); const filtered=active==='all'?data:data.filter(x=>x.category===active);
 return <section className="section-shell"><div><h2 className="display max-w-4xl text-5xl font-medium md:text-7xl">{vi?'Các dự án cũ, được giữ nguyên theo từng nhóm.':'Earlier projects, preserved by category.'}</h2><p className="mt-6 max-w-xl text-lg leading-relaxed text-[#9eacb7]">{vi?'Từ bài luyện nền tảng đến ứng dụng full-stack và workflow tự động hóa.':'From foundational exercises to full-stack applications and automation workflows.'}</p><div className="mt-8 flex flex-wrap gap-2">{cats.map(c=><button key={c[0]} onClick={()=>setActive(c[0])} className={`focusable rounded-xl border px-4 py-2 text-sm transition ${active===c[0]?'border-[#18bff2] bg-[#18bff2] text-[#071018]':'border-white/10 text-[#b9c2ca] hover:border-white/30 hover:text-white'}`}>{c[1]}</button>)}</div></div>
 <div className="mt-16 grid grid-cols-1 gap-x-5 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">{filtered.slice(0,count).map((p,i)=><ProjectCard key={`${p.title}-${i}`} {...p} onClick={()=>setSelected(p)}/>)}</div>
 {count<filtered.length&&<button onClick={()=>setCount(x=>x+8)} className="focusable mx-auto mt-12 block rounded-xl border border-white/15 px-6 py-3 hover:bg-white hover:text-black">{vi?'Xem thêm dự án':'Show more projects'}</button>}
 <ProjectModal visible={Boolean(selected)} onClose={()=>setSelected(null)} project={selected}/></section>;
}
