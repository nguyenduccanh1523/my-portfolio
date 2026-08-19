import { useTranslation } from 'react-i18next';
import Header from '../../components/Header/Header';
import Body from '../../components/Body/Body';
import Footer from '../../components/Footer/Footer';
import FloatingContact from '../../components/FloatingContact';
export default function Home(){const {i18n}=useTranslation();const vi=i18n.language.startsWith('vi');return <main className="relative w-full max-w-full overflow-x-hidden bg-[#0d1319] text-[#f4f7f9]"><a href="#main-content" className="focusable fixed left-4 top-4 z-[70] -translate-y-24 bg-[#18bff2] px-4 py-3 text-[#071018] focus:translate-y-0">{vi?'Bỏ qua đến nội dung':'Skip to content'}</a><div className="noise"/><Header/><Body/><Footer/><FloatingContact/></main>}
