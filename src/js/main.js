/**
 * Karas Ashraf Yaqoub - Main Application Entrypoint
 * Coordinates Localization, Tree-shaken Lucide Icons, Mobile Navigation, Hero Slider, Video Player, and Interactive Modules.
 */

import '../css/style.css';

import {
  createIcons,
  Globe,
  ArrowRight,
  ArrowUpRight,
  Menu,
  X,
  Briefcase,
  Building2,
  FolderKanban,
  Sparkles,
  Milestone,
  Server,
  Layout,
  Database,
  TrendingUp,
  Layers,
  LayoutDashboard,
  ShoppingCart,
  PlugZap,
  Search,
  Zap,
  Code,
  Code2,
  Cpu,
  Check,
  CheckCircle,
  CheckCircle2,
  GraduationCap,
  Target,
  Store,
  Truck,
  Compass,
  FileSearch,
  Binary,
  LayoutTemplate,
  ShieldCheck,
  Rocket,
  RefreshCw,
  FileJson,
  Gauge,
  Shield,
  ShieldAlert,
  MessageSquare,
  Mail,
  Linkedin,
  Facebook,
  Github,
  Send,
  Info,
  FileText,
  Download,
  Printer,
  Award,
  Presentation,
  Users,
  ExternalLink,
  GitFork,
  Star,
  Eye,
  BookOpen,
  MapPin,
  Calendar,
  Terminal,
  Maximize2,
  ChevronLeft,
  ChevronRight,
  Play,
  Video,
  ShoppingBag,
  Tag,
  Cross
} from 'lucide';

import { translations } from './language.js';
import {
  setCurrentLanguage,
  initHeroSlider,
  initVideoPlayer,
  initProjectModal,
  initResumeModal,
  initLightbox,
  initEventFilters,
  initProjectFilters,
  initContactForm,
  initClipboard,
  initScrollEffects
} from './interactions.js';

// Tree-shaken icons map
const usedIcons = {
  Globe,
  ArrowRight,
  ArrowUpRight,
  Menu,
  X,
  Briefcase,
  Building2,
  FolderKanban,
  Sparkles,
  Milestone,
  Server,
  Layout,
  Database,
  TrendingUp,
  Layers,
  LayoutDashboard,
  ShoppingCart,
  PlugZap,
  Search,
  Zap,
  Code,
  Code2,
  Cpu,
  Check,
  CheckCircle,
  CheckCircle2,
  GraduationCap,
  Target,
  Store,
  Truck,
  Compass,
  FileSearch,
  Binary,
  LayoutTemplate,
  ShieldCheck,
  Rocket,
  RefreshCw,
  FileJson,
  Gauge,
  Shield,
  ShieldAlert,
  MessageSquare,
  Mail,
  Linkedin,
  Facebook,
  Github,
  Send,
  Info,
  FileText,
  Download,
  Printer,
  Award,
  Presentation,
  Users,
  ExternalLink,
  GitFork,
  Star,
  Eye,
  BookOpen,
  MapPin,
  Calendar,
  Terminal,
  Maximize2,
  ChevronLeft,
  ChevronRight,
  Play,
  Video,
  ShoppingBag,
  Tag,
  Cross
};

// Default language state
let activeLang = localStorage.getItem('karas_lang') || 'en';

/**
 * Apply localization dictionary and switch text & directions
 */
export function applyLanguage(lang) {
  activeLang = lang;
  localStorage.setItem('karas_lang', lang);
  setCurrentLanguage(lang);

  const dict = translations[lang] || translations['en'];
  const htmlRoot = document.documentElement;

  // Set direction and language attribute
  if (lang === 'ar') {
    htmlRoot.setAttribute('dir', 'rtl');
    htmlRoot.setAttribute('lang', 'ar');
  } else {
    htmlRoot.setAttribute('dir', 'ltr');
    htmlRoot.setAttribute('lang', 'en');
  }

  // Update text nodes
  const translatableElements = document.querySelectorAll('[data-i18n]');
  translatableElements.forEach(el => {
    const key = el.getAttribute('data-i18n');
    if (dict[key]) {
      el.innerHTML = dict[key];
    }
  });

  // Update placeholders
  const placeholderElements = document.querySelectorAll('[data-i18n-placeholder]');
  placeholderElements.forEach(el => {
    const key = el.getAttribute('data-i18n-placeholder');
    if (dict[key]) {
      el.setAttribute('placeholder', dict[key]);
    }
  });

  // Update dynamic WhatsApp pre-filled messages
  const whatsappMsg = dict['whatsapp_default_message'] || "Hello Karas, I visited your portfolio and would like to discuss a project with you.";
  const encodedMsg = encodeURIComponent(whatsappMsg);
  const whatsappUrl = `https://wa.me/201211440579?text=${encodedMsg}`;
  const whatsappLinks = document.querySelectorAll('.whatsapp-dynamic-link');
  whatsappLinks.forEach(link => {
    link.setAttribute('href', whatsappUrl);
  });

  // Re-hydrate icons inside dynamic elements
  createIcons({ icons: usedIcons });
}

/**
 * Mobile Navigation Drawer Controls
 */
function initMobileNavigation() {
  const toggleBtn = document.getElementById('mobile-menu-toggle');
  const closeBtn = document.getElementById('mobile-menu-close');
  const backdrop = document.getElementById('mobile-menu-backdrop');
  const drawer = document.getElementById('mobile-menu-drawer');
  const mobileNavLinks = document.querySelectorAll('.mobile-nav-link');

  if (!toggleBtn || !drawer || !backdrop) return;

  function openDrawer() {
    backdrop.classList.remove('hidden');
    setTimeout(() => {
      backdrop.classList.remove('opacity-0');
      drawer.classList.remove('translate-x-full');
    }, 10);
    document.body.style.overflow = 'hidden';
  }

  function closeDrawer() {
    backdrop.classList.add('opacity-0');
    drawer.classList.add('translate-x-full');
    setTimeout(() => {
      backdrop.classList.add('hidden');
      document.body.style.overflow = '';
    }, 300);
  }

  toggleBtn.addEventListener('click', openDrawer);
  if (closeBtn) closeBtn.addEventListener('click', closeDrawer);
  backdrop.addEventListener('click', closeDrawer);

  mobileNavLinks.forEach(link => {
    link.addEventListener('click', closeDrawer);
  });
}

/**
 * Navbar background transparency switch on scroll
 */
function initNavbarScrollState() {
  const navbar = document.getElementById('main-navbar');
  if (!navbar) return;

  window.addEventListener('scroll', () => {
    if (window.scrollY > 40) {
      navbar.classList.add('bg-[#171A20]/90', 'backdrop-blur-md', 'border-b', 'border-[#353A43]', 'shadow-lg');
      navbar.classList.remove('py-4');
      navbar.classList.add('py-2.5');
    } else {
      navbar.classList.remove('bg-[#171A20]/90', 'backdrop-blur-md', 'border-b', 'border-[#353A43]', 'shadow-lg');
      navbar.classList.add('py-4');
      navbar.classList.remove('py-2.5');
    }
  }, { passive: true });
}

// Bootstrap Application on DOM Ready
document.addEventListener('DOMContentLoaded', () => {
  // Initialize language
  applyLanguage(activeLang);

  // Wire language switcher buttons
  const langButtons = document.querySelectorAll('.lang-switcher-btn');
  langButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      const targetLang = activeLang === 'en' ? 'ar' : 'en';
      applyLanguage(targetLang);
    });
  });

  // Initialize interactive features
  initMobileNavigation();
  initNavbarScrollState();
  initHeroSlider();
  initVideoPlayer();
  initProjectModal();
  initResumeModal();
  initLightbox();
  initEventFilters();
  initProjectFilters();
  initContactForm();
  initClipboard();
  initScrollEffects();

  // Initial Lucide hydration
  createIcons({ icons: usedIcons });
});
