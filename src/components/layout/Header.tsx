'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useTranslations } from 'next-intl';
import { Menu, X, Search, Globe, Building2, Users, FileText, Phone } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

// 图标组件
const MenuIcons = {
  flash: () => (
    <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
      <path d="M13 2L3 14h8l-1 8 10-12h-8l1-8z" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  ),
  mcu: () => (
    <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
      <rect x="4" y="4" width="16" height="16" rx="2"/>
      <rect x="9" y="9" width="6" height="6"/>
      <path d="M9 1v3M15 1v3M9 20v3M15 20v3M20 9h3M20 14h3M1 9h3M1 14h3" strokeLinecap="round"/>
    </svg>
  ),
  dram: () => (
    <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
      <rect x="2" y="2" width="20" height="8" rx="2"/>
      <rect x="2" y="14" width="20" height="8" rx="2"/>
      <path d="M6 6h.01M6 18h.01" strokeLinecap="round"/>
    </svg>
  ),
  sensor: () => (
    <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
      <path d="M5 12.55a11 11 0 0114.08 0M1.42 9a16 16 0 0121.16 0M8.53 16.11a6 6 0 016.95 0M12 20h.01" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  ),
  company: () => (
    <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
      <path d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0H5m14 0h2m-16 0H3" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  ),
  career: () => <Users className="w-6 h-6" strokeWidth={1.5} />,
  news: () => <FileText className="w-6 h-6" strokeWidth={1.5} />,
  contact: () => <Phone className="w-6 h-6" strokeWidth={1.5} />,
  building: () => <Building2 className="w-6 h-6" strokeWidth={1.5} />,
};

export function Header() {
  const t = useTranslations();
  const pathname = usePathname();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);

  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileMenuOpen]);

  const closeDropdown = () => setActiveDropdown(null);

  const navigation = [
    { name: t('nav.home'), href: '/zh' },
    {
      name: t('nav.products'),
      href: '/zh/products',
      submenu: [
        // { name: 'IC版图设计', href: '/zh/chips', icon: 'mcu' },
        // { name: t('nav.flash'), href: '/zh/products/flash', icon: 'flash' },
        // { name: t('nav.mcu'), href: '/zh/products/mcu', icon: 'mcu' },
        // { name: t('nav.dram'), href: '/zh/products/dram', icon: 'dram' },
        // { name: t('nav.sensor'), href: '/zh/products/sensor', icon: 'sensor' },
      ]
    },
    { name: t('nav.applications'), href: '/zh/applications' },
    { name: t('nav.asic'), href: '/zh/asic' },
    // { name: t('nav.quality'), href: '/zh/quality' },
    { name: t('nav.development'), href: '/zh/development' },
    {
      name: t('nav.about'),
      href: '/zh/about',
      submenu: [
        { name: t('footer.company'), href: '/zh/about/company', icon: 'building' },
        { name: t('footer.careers'), href: '/zh/about/careers', icon: 'career' },
        { name: t('footer.news'), href: '/zh/about/news', icon: 'news' },
        { name: t('footer.contact'), href: '/zh/contact', icon: 'contact' },
      ]
    },
  ];

  return (
    <>
      {/* 头部导航栏 - Modern Glass Effect */}
      <header 
        className="fixed top-0 w-full z-50 bg-white/80 backdrop-blur-2xl border-b border-white/60 transition-all duration-300 shadow-sm"
        onMouseLeave={() => setActiveDropdown(null)}
      >
        <nav className="max-w-[1400px] mx-auto px-4 sm:px-6 md:px-8 lg:px-12">
          <div className="flex items-center justify-between h-16 lg:h-20">
            <meta name="baidu-site-verification" content="codeva-TrwF4oQC3F" />
            
            {/* Logo */}
            <Link 
              href="/zh" 
              className="text-xl lg:text-2xl xl:text-3xl font-light tracking-tight text-[#0c0a09] transition-none"
              onClick={closeDropdown}
            >
              NovaCore
            </Link>

            {/* Desktop Navigation */}
            <div className="hidden lg:flex items-center space-x-8 xl:space-x-10">
              {navigation.map((item) => {
                const isHomePage = item.href === '/zh';
                const isActive = isHomePage 
                  ? pathname === item.href
                  : pathname === item.href || pathname.startsWith(item.href + '/');
                const isHovered = activeDropdown === item.name;
                
                return (
                  <div
                    key={item.name}
                    className="relative group py-1"
                    onMouseEnter={() => item.submenu && item.submenu.length > 0 && setActiveDropdown(item.name)}
                  >
                    <Link
                      href={item.href}
                      className={`text-[15px] xl:text-base transition-colors font-semibold ${
                        isActive || isHovered
                          ? 'text-[#0369a1]' 
                          : 'text-[#57534e] hover:text-[#0369a1]'
                      }`}
                      onClick={closeDropdown}
                    >
                      {item.name}
                    </Link>
                    {/* 下划线效果 */}
                    <span 
                      className={`absolute -bottom-1 left-1/2 -translate-x-1/2 w-full h-[2px] bg-gradient-to-r from-[#0ea5e9] to-[#0369a1] transition-all duration-300 origin-center ${
                        isActive || isHovered
                          ? 'scale-x-100' 
                          : 'scale-x-0 group-hover:scale-x-100'
                      }`}
                    />
                  </div>
                );
              })}
            </div>

            {/* Right Icons */}
            <div className="hidden lg:flex items-center space-x-6">
              <button className="flex items-center gap-2 px-5 py-2.5 bg-gradient-to-r from-[#0ea5e9]/10 to-[#0369a1]/10 rounded-full border border-[#0ea5e9]/30 text-[#0369a1] hover:bg-gradient-to-r hover:from-[#0ea5e9]/20 hover:to-[#0369a1]/20 transition-all font-semibold">
                <Globe className="w-4 h-4" strokeWidth={2} />
                <span className="text-sm">中文</span>
              </button>
            </div>

            {/* Mobile Menu Button */}
            <button
              className="lg:hidden p-2 text-[#0c0a09]"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </nav>

        {/* Dropdown Menu - 毛玻璃效果 */}
        <AnimatePresence>
          {activeDropdown && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
              className="absolute top-full left-0 w-full bg-white/90 backdrop-blur-2xl border-t border-white/60 shadow-lg overflow-hidden z-50"
              onMouseLeave={closeDropdown}
            >
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.2, delay: 0.05 }}
                className="max-w-[1400px] mx-auto px-8 lg:px-12 py-8"
              >
                {navigation.map((item) => {
                  if (item.submenu && item.submenu.length > 0 && activeDropdown === item.name) {
                    return (
                      <div key={item.name} className="flex justify-center gap-20">
                        <div>
                          <ul className="space-y-4">
                            {item.submenu.map((subItem) => {
                              const IconComponent = MenuIcons[subItem.icon as keyof typeof MenuIcons] || MenuIcons.flash;
                              return (
                                <li key={subItem.name}>
                                  <Link
                                    href={subItem.href}
                                    className="flex items-center gap-4 text-[#0c0a09] hover:text-[#0369a1] transition-colors group"
                                    onClick={closeDropdown}
                                  >
                                    <span className="text-[#57534e] group-hover:text-[#0369a1] transition-colors">
                                      <IconComponent />
                                    </span>
                                    <span className="text-base font-semibold">{subItem.name}</span>
                                  </Link>
                                </li>
                              );
                            })}
                          </ul>
                        </div>
                      </div>
                    );
                  }
                  return null;
                })}
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* Mobile Menu - 毛玻璃效果 */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, x: '100%' }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: '100%' }}
            transition={{ type: 'tween', duration: 0.3 }}
            className="fixed inset-0 z-50 lg:hidden bg-white/95 backdrop-blur-2xl"
          >
            <div className="flex flex-col h-full">
              {/* Mobile Header */}
              <div className="flex items-center justify-between h-16 px-6 border-b border-[#0369a1]/20">
                <Link href="/zh" className="text-xl font-light text-[#0c0a09]" onClick={() => setMobileMenuOpen(false)}>
                  NovaCore
                </Link>
                <button onClick={() => setMobileMenuOpen(false)} className="p-2">
                  <X className="w-6 h-6 text-[#0c0a09]" />
                </button>
              </div>

              {/* Mobile Menu Items */}
              <div className="flex-1 overflow-y-auto px-6 py-8 space-y-6">
                {navigation.map((item) => (
                  <div key={item.name}>
                    <Link
                      href={item.href}
                      className="block text-lg font-semibold text-[#0c0a09] mb-3"
                      onClick={() => setMobileMenuOpen(false)}
                    >
                      {item.name}
                    </Link>
                    {item.submenu && item.submenu.length > 0 && (
                      <div className="pl-4 space-y-2">
                        {item.submenu.map((subItem) => (
                          <Link
                            key={subItem.href}
                            href={subItem.href}
                            className="block text-base text-[#57534e] hover:text-[#0369a1]"
                            onClick={() => setMobileMenuOpen(false)}
                          >
                            {subItem.name}
                          </Link>
                        ))}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
