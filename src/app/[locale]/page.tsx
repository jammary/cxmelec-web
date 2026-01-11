'use client';

import { motion } from 'framer-motion';
import { useTranslations } from 'next-intl';
import Link from 'next/link';
import { 
  Cpu, 
  Award, 
  TrendingUp, 
  Users,
  Zap,
  Shield,
  Globe2,
  ArrowRight,
  Target,
  Heart,
  Sparkles
} from 'lucide-react';

export default function HomePage() {
  const t = useTranslations();

  return (
    <div className="min-h-screen bg-[#f5f1ed]">
      {/* Hero Section - Oura Ring Style */}
      <section className="relative pt-32 pb-32 overflow-hidden">
        {/* Soft gradient background */}
        <div className="absolute inset-0 bg-gradient-to-br from-[#dde8e7] via-[#e8ebe9] to-[#f0ece8]" />
        
        <div className="container-giga relative z-10">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            {/* Left - Content */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
            >
              {/* Frosted glass badge */}
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.2 }}
                className="inline-flex items-center gap-2 px-5 py-2 mb-8 bg-white/60 backdrop-blur-xl text-[#4a4540] rounded-full text-sm font-medium shadow-[0_2px_20px_rgba(0,0,0,0.06)] border border-white/50"
              >
                <Sparkles className="w-3.5 h-3.5" strokeWidth={2} />
                <span>{t('hero.badge') || 'ASIC Turnkey'}</span>
              </motion.div>

              {/* Headline with mixed fonts */}
              <h1 className="text-5xl md:text-6xl lg:text-7xl font-light mb-8 leading-[1.1] text-[#2c2824]">
                晨芯微 | ASIC{' '}
                <span className="font-serif italic font-normal">芯片设计与交付专家</span>
              </h1>

              {/* Subtitle */}
              <p className="text-lg md:text-xl text-[#5a5856] mb-10 leading-relaxed font-normal max-w-xl">
                覆盖规格定义到芯片交付的全流程服务，助力客户高效落地并稳定量产
              </p>

              {/* CTA Buttons with frosted glass */}
              <div className="flex flex-col sm:flex-row gap-4">
                <Link
                  href="/zh/products/flash"
                  className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-[#3d3935] text-white rounded-full font-medium hover:bg-[#2c2824] transition-all hover:shadow-lg group"
                >
                  {t('hero.cta') || '探索产品'}
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" strokeWidth={2} />
                </Link>
                <Link
                  href="/zh/about/company"
                  className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-white/50 backdrop-blur-xl text-[#3d3935] rounded-full font-medium hover:bg-white/70 border border-white/60 transition-all"
                >
                  {t('hero.learnMore') || '了解更多'}
                </Link>
              </div>
            </motion.div>

            {/* Right - Large Product Image */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="relative"
            >
              <div className="relative rounded-[2.5rem] overflow-hidden">
                <img 
                  src="https://images.unsplash.com/photo-1555664424-778a1e5e1b48?w=1200&h=1200&fit=crop" 
                  alt="ASIC Chip"
                  className="w-full h-auto object-cover"
                />
              </div>
              
              {/* Floating frosted glass stats card */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.6 }}
                className="absolute -bottom-8 -left-8 bg-white/70 backdrop-blur-2xl rounded-3xl p-8 shadow-[0_8px_32px_rgba(0,0,0,0.08)] border border-white/60"
              >
                <div className="flex items-center gap-5">
                  <div className="w-14 h-14 bg-[#3d3935] rounded-full flex items-center justify-center">
                    <Cpu className="w-7 h-7 text-white" strokeWidth={1.5} />
                  </div>
                  <div>
                    <p className="text-sm text-[#6b6967] mb-1 font-medium"></p>
                    <p className="text-4xl font-light text-[#2c2824]"></p>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Product Cards Section - Oura Ring Style */}
      <section className="relative py-24">
        <div className="absolute inset-0 bg-gradient-to-b from-[#f0ece8] to-[#ebe7e3]" />
        
        <div className="container-giga relative z-10">
          <div className="grid md:grid-cols-2 gap-8 max-w-6xl mx-auto">
            {/* Card 1 */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="group relative rounded-[2.5rem] overflow-hidden aspect-[4/5] cursor-pointer"
            >
              <img 
                src="https://images.unsplash.com/photo-1518770660439-4636190af475?w=800&h=1000&fit=crop" 
                alt="ASIC Design"
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#2c2824]/80 via-[#2c2824]/20 to-transparent" />
              
              <div className="absolute bottom-0 left-0 right-0 p-10">
                <h3 className="text-4xl font-light text-white mb-3 leading-tight">
                  晨芯微 | ASIC 芯片设计与交付专家
                </h3>
                <p className="text-white/90 text-base mb-6 font-light">
                  专注 ASIC 设计 · 一站式 Turnkey 芯片解决方案
                </p>
                
                <div className="flex gap-3">
                  <Link
                    href="/zh/products"
                    className="px-6 py-3 bg-white/90 backdrop-blur-md text-[#2c2824] rounded-full text-sm font-medium hover:bg-white transition-all"
                  >
                    探索产品
                  </Link>
                  <button className="px-6 py-3 bg-white/20 backdrop-blur-md text-white rounded-full text-sm font-medium border border-white/30 hover:bg-white/30 transition-all">
                    了解更多
                  </button>
                </div>
              </div>
            </motion.div>

            {/* Card 2 */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="group relative rounded-[2.5rem] overflow-hidden aspect-[4/5] cursor-pointer"
            >
              <img 
                src="https://images.unsplash.com/photo-1550751827-4bd374c3f58b?w=800&h=1000&fit=crop" 
                alt="Physical Implementation"
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#2c2824]/80 via-[#2c2824]/20 to-transparent" />
              
              <div className="absolute bottom-0 left-0 right-0 p-10">
                <h3 className="text-4xl font-light text-white mb-3 leading-tight">
                  物理实现设计
                </h3>
                <p className="text-white/90 text-base mb-6 font-light">
                  全流程版图设计服务，支持多种制程节点
                </p>
                
                <div className="flex gap-3">
                  <Link
                    href="/zh/products"
                    className="px-6 py-3 bg-white/90 backdrop-blur-md text-[#2c2824] rounded-full text-sm font-medium hover:bg-white transition-all"
                  >
                    探索产品
                  </Link>
                  <button className="px-6 py-3 bg-white/20 backdrop-blur-md text-white rounded-full text-sm font-medium border border-white/30 hover:bg-white/30 transition-all">
                    了解更多
                  </button>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Stats Section with Frosted Glass */}
      {/* <section className="relative py-24">
        <div className="absolute inset-0 bg-gradient-to-b from-[#ebe7e3] to-[#e6e2de]" />
        
        <div className="container-giga relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-5xl md:text-6xl font-light text-[#2c2824] mb-4">
              数字说话
            </h2>
          </motion.div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-5xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center p-8 rounded-3xl bg-white/50 backdrop-blur-xl hover:bg-white/70 transition-all duration-300 border border-white/60"
            >
              <div className="text-6xl font-light text-[#2c2824] mb-2">
                {t('home.milestones.founded.year') || '2005'}
              </div>
              <div className="text-[#6b6967] font-normal text-sm">
                {t('home.milestones.founded.label') || '成立年份'}
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="text-center p-8 rounded-3xl bg-white/50 backdrop-blur-xl hover:bg-white/70 transition-all duration-300 border border-white/60"
            >
              <div className="text-6xl font-light text-[#2c2824] mb-2">
                90+
              </div>
              <div className="text-[#6b6967] font-normal text-sm">
                专业工程师
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="text-center p-8 rounded-3xl bg-white/50 backdrop-blur-xl hover:bg-white/70 transition-all duration-300 border border-white/60"
            >
              <div className="text-6xl font-light text-[#2c2824] mb-2">
                2800+
              </div>
              <div className="text-[#6b6967] font-normal text-sm">
                IC交付数量
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 }}
              className="text-center p-8 rounded-3xl bg-white/50 backdrop-blur-xl hover:bg-white/70 transition-all duration-300 border border-white/60"
            >
              <div className="text-6xl font-light text-[#2c2824] mb-2">
                20+
              </div>
              <div className="text-[#6b6967] font-normal text-sm">
                年行业经验
              </div>
            </motion.div>
          </div>
        </div>
      </section> */}

      {/* Testimonial Section - Oura Style */}
      <section className="relative py-32">
        <div className="absolute inset-0 bg-gradient-to-b from-[#e6e2de] to-[#e1ddd9]" />
        
        <div className="container-giga relative z-10">
          <div className="max-w-4xl mx-auto text-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="text-5xl md:text-6xl lg:text-7xl font-light text-[#2c2824] mb-6 leading-tight">
                NovaCore 技术{' '}
                <span className="font-serif italic">让芯片设计更简单</span>
              </h2>
              
              <Link
                href="/zh/contact"
                className="inline-flex items-center justify-center gap-2 px-8 py-4 mt-8 bg-[#3d3935] text-white rounded-full font-medium hover:bg-[#2c2824] transition-all"
              >
                了解更多
              </Link>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Feature Cards Section */}
      <section className="relative py-24">
        <div className="absolute inset-0 bg-gradient-to-b from-[#e1ddd9] to-[#dcd8d4]" />
        
        <div className="container-giga relative z-10">
          <div className="grid md:grid-cols-2 gap-8">
            {/* Feature 1 */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="group relative rounded-[2.5rem] overflow-hidden bg-[#4a5a6a] aspect-video cursor-pointer"
            >
              <img 
                src="https://images.unsplash.com/photo-1541199249251-f713e6145474?w=1200&h=800&fit=crop" 
                alt="Sleep and Rest"
                className="absolute inset-0 w-full h-full object-cover opacity-60 group-hover:opacity-70 transition-opacity"
              />
              
              <div className="relative h-full flex flex-col justify-between p-10">
                <div className="inline-flex items-center gap-2 px-5 py-2 bg-white/20 backdrop-blur-md text-white rounded-full text-sm font-medium self-start border border-white/30">
                  <Shield className="w-4 h-4" />
                  <span>前端设计</span>
                </div>
                
                <div>
                  <h3 className="text-3xl font-light text-white mb-4">
                    RTL设计与验证
                  </h3>
                  <p className="text-white/90 text-base font-light">
                    完整的前端设计流程，从规格到验证全覆盖
                  </p>
                </div>
              </div>
            </motion.div>

            {/* Feature 2 */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="group relative rounded-[2.5rem] overflow-hidden bg-[#8a7a6a] aspect-video cursor-pointer"
            >
              <img 
                src="https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=1200&h=800&fit=crop" 
                alt="Wellness and Longevity"
                className="absolute inset-0 w-full h-full object-cover opacity-60 group-hover:opacity-70 transition-opacity"
              />
              
              <div className="relative h-full flex flex-col justify-between p-10">
                <div className="inline-flex items-center gap-2 px-5 py-2 bg-white/20 backdrop-blur-md text-white rounded-full text-sm font-medium self-start border border-white/30">
                  <Heart className="w-4 h-4" />
                  <span>后端实现</span>
                </div>
                
                <div>
                  <h3 className="text-3xl font-light text-white mb-4">
                    物理设计优化
                  </h3>
                  <p className="text-white/90 text-base font-light">
                    专业的版图设计，确保性能与功耗最优
                  </p>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Form Meets Function Section */}
      <section className="relative py-32">
        <div className="absolute inset-0 bg-[#dcd8d4]" />
        
        <div className="container-giga relative z-10">
          <div className="grid lg:grid-cols-2 gap-20 items-center max-w-6xl mx-auto">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <p className="text-sm text-[#6b6967] mb-4 uppercase tracking-wider font-medium">
                精准设计 · 可靠交付
              </p>
              <h2 className="text-5xl md:text-6xl font-light text-[#2c2824] mb-8 leading-tight">
                专为精准而生,{' '}
                <span className="font-serif italic">为您的产品设计</span>
              </h2>
              <p className="text-lg text-[#5a5856] leading-relaxed mb-8">
                从规格定义到芯片交付，NovaCore提供全流程的ASIC设计服务。我们的团队拥有丰富的经验，覆盖多种制程节点，支持10+晶圆厂流程，为您提供最可靠的芯片解决方案。
              </p>
              <Link
                href="/zh/products"
                className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-[#3d3935] text-white rounded-full font-medium hover:bg-[#2c2824] transition-all"
              >
                了解工作流程
              </Link>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="relative"
            >
              <div className="relative rounded-[2.5rem] overflow-hidden">
                <img 
                  src="https://images.unsplash.com/photo-1550751827-4bd374c3f58b?w=1200&h=1200&fit=crop" 
                  alt="ASIC Design Components"
                  className="w-full h-auto"
                />
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* CTA Section with Frosted Glass */}
      <section className="relative py-32">
        <div className="absolute inset-0 bg-gradient-to-b from-[#dcd8d4] to-[#d7d3cf]" />
        
        <div className="container-giga relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="max-w-4xl mx-auto text-center"
          >
            <h2 className="text-4xl md:text-5xl font-light text-[#2c2824] mb-6">
              探索我们的IC版图设计服务
            </h2>
            <p className="text-xl text-[#5a5856] mb-10 font-light">
              专业团队，丰富经验，支持多种制程和晶圆厂
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center max-w-2xl mx-auto">
              <input 
                type="text" 
                placeholder="搜索产品或服务..."
                className="px-8 py-4 rounded-full text-[#2c2824] font-normal focus:outline-none focus:ring-2 focus:ring-[#3d3935]/20 w-full sm:flex-1 bg-white/60 backdrop-blur-xl border border-white/60"
              />
              <Link
                href="/zh/contact"
                className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-[#3d3935] text-white rounded-full font-medium hover:bg-[#2c2824] transition-all"
              >
                联系我们
                <ArrowRight className="w-4 h-4" strokeWidth={2} />
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
