'use client';

import { useTranslations, useLocale } from 'next-intl';
import Link from 'next/link';
import { 
  Linkedin, 
  Youtube,
  ArrowRight
} from 'lucide-react';

export function Footer() {
  const t = useTranslations();
  const locale = useLocale();

  const footerSections: Array<{
    title: string;
    links: Array<{ label: string; href: string; external?: boolean }>;
  }> = [
    {
      title: '我们的公司',
      links: [
        { label: '关于我们', href: '/about/company' },
        { label: '公司简介', href: '/about' },
        { label: '职业发展', href: '/about/careers' },
        { label: '新闻中心', href: '/about/news' },
        { label: '联系我们', href: '/contact' }
      ]
    },
    {
      title: '支持',
      links: [
        { label: 'ASIC设计', href: '/asic' },
        // { label: '质量保证', href: '/quality' },
        { label: '应用领域', href: '/applications' },
        { label: 'IC版图设计', href: '/chips' },
        // { label: '可持续发展', href: '/development' }
      ]
    },
    {
      title: '与我们合作',
      links: [
        { label: '关于我们', href: '/about' },
        { label: '公司介绍', href: '/about/company' },
        { label: '加入我们', href: '/about/careers' },
        { label: '联系我们', href: '/contact' }
      ]
    },
    {
      title: '联系我们',
      links: [
        { label: '产品中心', href: '/products' },
        { label: 'Flash芯片', href: '/products/flash' },
        { label: 'DRAM芯片', href: '/products/dram' },
        { label: 'MCU芯片', href: '/products/mcu' },
        { label: 'Sensor芯片', href: '/products/sensor' },
        { label: '技术支持', href: '/asic' },
        { label: '联系我们', href: '/contact' }
      ]
    }
  ];

  return (
    <footer className="bg-[#3d3d3d] text-gray-400">
      <div className="container-giga py-20">
        {/* 顶部订阅区域 */}
        <div className="mb-16">
          {/* <h2 className="text-4xl md:text-5xl font-serif text-[#b8b8b8] mb-6 leading-tight">
            Receive articles,<br />
            tips, and offers<br />
            from NovaCore
          </h2> */}
          <div className="max-w-md">
            {/* <div className="flex items-center gap-0 bg-[#707070] rounded-full overflow-hidden p-1">
              <input
                type="email"
                placeholder="Email address"
                className="flex-1 px-6 py-3 bg-transparent text-white placeholder:text-gray-400 focus:outline-none text-base"
              />
              <button
                className="p-3 hover:bg-[#5a5a5a] rounded-full transition-colors"
                aria-label="Submit"
              >
                <ArrowRight className="w-5 h-5 text-white" strokeWidth={2} />
              </button>
            </div> */}
          </div>
        </div>

        {/* 主要链接区域 */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          {footerSections.map((section, index) => (
            <div key={index}>
              <h4 className="text-[#b8b8b8] font-medium mb-6 text-base tracking-wide">
                {section.title}
              </h4>
              <ul className="space-y-4">
                {section.links.map((link, linkIndex) => (
                  <li key={linkIndex}>
                    <Link 
                      href={link.external ? link.href : `/${locale}${link.href}`}
                      className="text-gray-400 hover:text-white transition-colors text-base inline-flex items-center gap-1 group"
                      {...(link.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                    >
                      {link.label}
                      {link.external && (
                        <ArrowRight className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity" strokeWidth={2} />
                      )}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* 底部信息 */}
        <div className="pt-8 border-t border-gray-600">
          {/* <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-2"> */}
            {/* <div className="text-gray-500 text-sm leading-relaxed max-w-2xl">
              We care about protecting your data. <br />
              Read more in our{' '}
              <Link href={`/${locale}/privacy`} className="text-gray-400 hover:text-white underline transition-colors">
                Privacy Policy
              </Link>
              .
            </div> */}
            <div className="flex flex-wrap justify-center items-center ">
            <div className="flex flex-wrap  gap-5 text-gray-500 text-sm">
            <div className="flex flex-wrap  gap-1 text-gray-500 text-sm">
            <img src="/images/beian.png" width="20" height="20"></img>
            <a href="https://beian.mps.gov.cn/#/query/webSearch?code=34010202602140"  rel="noreferrer" target="_blank">皖公网安备34010202602140号</a>
             </div>
            <a href="https://beian.miit.gov.cn/" target="_blank">皖ICP备2026002109号-1</a>
           </div>
           </div>
            {/* <div className="flex flex-wrap gap-6 text-gray-500 text-sm">
              <Link href={`/${locale}/terms`} className="hover:text-white transition-colors">
                Terms of Service
              </Link>
              <Link href={`/${locale}/sitemap`} className="hover:text-white transition-colors">
                Site Map
              </Link>
              <Link href={`/${locale}/accessibility`} className="hover:text-white transition-colors">
                Accessibility
              </Link>
              <span>© 2024 NovaCore Health Oy</span>
            </div> */}
          </div>
        {/* </div> */}
      </div>
    </footer>
  );
}
