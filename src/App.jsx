import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import Home from './pages/views/Home';
import ServicesPage from './pages/views/ServicesPage';
import ProjectsPage from './pages/views/ProjectsPage';
export default function App(){return <BrowserRouter><Routes><Route path="/" element={<Home/>}/><Route path="/services" element={<ServicesPage/>}/><Route path="/projects" element={<ProjectsPage/>}/><Route path="*" element={<Navigate to="/" replace/>}/></Routes></BrowserRouter>}
