import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import App from './App';
import AboutUs from './components/AboutUs';
import ServicesPage from './components/ServicesPage';
import GalleryPage from './components/GalleryPage';
import ContactPage from './components/ContactPage';
import './index.css';

// Simple routing based on pathname
const pathname = window.location.pathname;

let ComponentToRender;
if (pathname === '/about') {
  ComponentToRender = AboutUs;
} else if (pathname === '/services') {
  ComponentToRender = ServicesPage;
} else if (pathname === '/gallery') {
  ComponentToRender = GalleryPage;
} else if (pathname === '/contact') {
  ComponentToRender = ContactPage;
} else {
  ComponentToRender = App;
}

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <ComponentToRender />
  </StrictMode>
);
