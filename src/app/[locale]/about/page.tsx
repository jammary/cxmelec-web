'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { Building2, Users, Newspaper, Phone, ArrowRight, Sparkles, ArrowUpRight } from 'lucide-react';

export default function AboutPage() {
  return (
    <div className="min-h-screen">
      {/* Hero Section - Split Layout */}
      <section className="relative pt-32 pb-24 overflow-hidden bg-gradient-to-br from-[#d4dfe5] via-[#dce3e6] to-[#e3e5e3]">
        <div className="container-giga relative z-10">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            {/* Left - Content */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              className="px-8"
            >
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.2 }}
                className="inline-flex items-center gap-2 px-6 py-2.5 mb-8 bg-white/70 backdrop-blur-2xl text-[#2c2b29] rounded-full text-sm font-semibold shadow-lg border border-white/40"
              >
                <Sparkles className="w-4 h-4 text-[#3d3c39]" strokeWidth={2} />
                <span>关于晨芯科技</span>
              </motion.div>

              <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold mb-6 leading-[1.1] tracking-tight text-[#1a1918]">
                专业ASIC设计服务
              </h1>

              <p className="text-xl md:text-2xl text-[#3d3c39] mb-6 font-medium leading-relaxed">
                为全球客户提供高质量芯片设计
              </p>

              <p className="text-lg text-[#5a5856] mb-8 leading-relaxed">
                90+专业工程师团队，2800+IC交付数量，覆盖10+制程节点
              </p>

              <div className="flex flex-col sm:flex-row gap-4">
                <Link
                  href="/zh/contact"
                  className="inline-flex items-center gap-2 px-8 py-4 bg-[#1a1918] text-white rounded-full font-semibold hover:bg-[#2c2b29] transition-all hover:shadow-xl hover:scale-[1.02] group"
                >
                  联系我们
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" strokeWidth={2} />
                </Link>
              </div>
            </motion.div>

            {/* Right - Image */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="relative"
            >
              <div className="relative rounded-3xl overflow-hidden shadow-2xl">
                <img 
                  src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=1200&h=800&fit=crop" 
                  alt="Company"
                  className="w-full h-auto object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-tr from-[#1a1918]/10 to-transparent" />
              </div>

              {/* Floating Stats */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.6 }}
                className="absolute -bottom-8 -left-8 bg-white/90 backdrop-blur-2xl p-6 rounded-2xl shadow-2xl border border-white/60"
              >
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <div className="text-2xl font-bold text-[#1a1918]">90+</div>
                    <div className="text-xs text-[#5a5856]">专业工程师</div>
                  </div>
                  <div>
                    <div className="text-2xl font-bold text-[#1a1918]">2800+</div>
                    <div className="text-xs text-[#5a5856]">IC交付</div>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Navigation Section - Oura Ring Style */}
      <section className="py-24 bg-white">
        <div className="container-giga">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-20"
          >
            <h2 className="text-4xl md:text-5xl font-bold text-[#1a1918] mb-6 tracking-tight">
              探索更多
            </h2>
            <p className="text-xl text-[#5a5856] max-w-3xl mx-auto">
              深入了解晨芯科技
            </p>
          </motion.div>

          {/* Navigation Grid - Image Cards */}
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <Link href="/zh/about/company">
                <div className="relative h-[400px] rounded-3xl overflow-hidden group cursor-pointer">
                  <img 
                    src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=800&h=800&fit=crop" 
                    alt="Company"
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent" />
                  
                  <div className="absolute inset-0 flex flex-col justify-end p-8">
                    <div className="w-14 h-14 bg-white/10 backdrop-blur-md rounded-2xl flex items-center justify-center mb-6 group-hover:bg-white/20 transition-all">
                      <Building2 className="w-7 h-7 text-white" strokeWidth={1.5} />
                    </div>
                    
                    <h3 className="text-2xl font-bold text-white mb-3">
                      公司简介
                    </h3>
                    <p className="text-white/90 text-sm leading-relaxed">
                      了解晨芯科技的发展历程、企业文化和核心价值观
                    </p>
                    
                    <div className="mt-4 inline-flex items-center gap-2 text-white/80 group-hover:text-white transition-colors">
                      <span className="text-sm font-medium">了解更多</span>
                      <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" strokeWidth={2} />
                    </div>
                  </div>
                </div>
              </Link>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
            >
              <Link href="/zh/about/careers">
                <div className="relative h-[400px] rounded-3xl overflow-hidden group cursor-pointer">
                  <img 
                    src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=800&h=800&fit=crop" 
                    alt="Careers"
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent" />
                  
                  <div className="absolute inset-0 flex flex-col justify-end p-8">
                    <div className="w-14 h-14 bg-white/10 backdrop-blur-md rounded-2xl flex items-center justify-center mb-6 group-hover:bg-white/20 transition-all">
                      <Users className="w-7 h-7 text-white" strokeWidth={1.5} />
                    </div>
                    
                    <h3 className="text-2xl font-bold text-white mb-3">
                      加入我们
                    </h3>
                    <p className="text-white/90 text-sm leading-relaxed">
                      探索职业发展机会，与顶尖团队一起成长
                    </p>
                    
                    <div className="mt-4 inline-flex items-center gap-2 text-white/80 group-hover:text-white transition-colors">
                      <span className="text-sm font-medium">了解更多</span>
                      <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" strokeWidth={2} />
                    </div>
                  </div>
                </div>
              </Link>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
            >
              <Link href="/zh/about/news">
                <div className="relative h-[400px] rounded-3xl overflow-hidden group cursor-pointer">
                  <img 
                    src="https://images.unsplash.com/photo-1504711434969-e33886168f5c?w=800&h=800&fit=crop" 
                    alt="News"
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent" />
                  
                  <div className="absolute inset-0 flex flex-col justify-end p-8">
                    <div className="w-14 h-14 bg-white/10 backdrop-blur-md rounded-2xl flex items-center justify-center mb-6 group-hover:bg-white/20 transition-all">
                      <Newspaper className="w-7 h-7 text-white" strokeWidth={1.5} />
                    </div>
                    
                    <h3 className="text-2xl font-bold text-white mb-3">
                      新闻动态
                    </h3>
                    <p className="text-white/90 text-sm leading-relaxed">
                      获取最新的公司新闻、产品发布和行业动态
                    </p>
                    
                    <div className="mt-4 inline-flex items-center gap-2 text-white/80 group-hover:text-white transition-colors">
                      <span className="text-sm font-medium">了解更多</span>
                      <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" strokeWidth={2} />
                    </div>
                  </div>
                </div>
              </Link>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 }}
            >
              <Link href="/zh/contact">
                <div className="relative h-[400px] rounded-3xl overflow-hidden group cursor-pointer">
                  <img 
                    src="https://images.unsplash.com/photo-1423666639041-f56000c27a9a?w=800&h=800&fit=crop" 
                    alt="Contact"
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent" />
                  
                  <div className="absolute inset-0 flex flex-col justify-end p-8">
                    <div className="w-14 h-14 bg-white/10 backdrop-blur-md rounded-2xl flex items-center justify-center mb-6 group-hover:bg-white/20 transition-all">
                      <Phone className="w-7 h-7 text-white" strokeWidth={1.5} />
                    </div>
                    
                    <h3 className="text-2xl font-bold text-white mb-3">
                      联系我们
                    </h3>
                    <p className="text-white/90 text-sm leading-relaxed">
                      与我们取得联系，开启合作之旅
                    </p>
                    
                    <div className="mt-4 inline-flex items-center gap-2 text-white/80 group-hover:text-white transition-colors">
                      <span className="text-sm font-medium">了解更多</span>
                      <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" strokeWidth={2} />
                    </div>
                  </div>
                </div>
              </Link>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Image Showcase */}
      <section className="py-24 bg-gradient-to-b from-[#f8f6f4] to-[#e8e4db]">
        <div className="container-giga">
          <div className="grid md:grid-cols-2 gap-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="relative rounded-3xl overflow-hidden shadow-2xl group"
            >
              <img 
                src="https://images.unsplash.com/photo-1552664730-d307ca884978?w=1200&h=800&fit=crop" 
                alt="Team Work"
                className="w-full h-[400px] object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-8">
                <h3 className="text-3xl font-bold text-white mb-2">专业团队</h3>
                <p className="text-white/90">经验丰富的工程师团队</p>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="relative rounded-3xl overflow-hidden shadow-2xl group"
            >
              <img 
                src="https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=1200&h=800&fit=crop" 
                alt="Innovation"
                className="w-full h-[400px] object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-8">
                <h3 className="text-3xl font-bold text-white mb-2">创新技术</h3>
                <p className="text-white/90">持续技术创新与研发</p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-white">
        <div className="container-giga">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center max-w-3xl mx-auto"
          >
            <h2 className="text-4xl md:text-5xl font-bold text-[#1a1918] mb-6 tracking-tight">
              准备好开始合作了吗？
            </h2>
            <p className="text-xl text-[#5a5856] mb-10 leading-relaxed">
              联系我们，探讨如何为您的项目提供专业的IC设计服务
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href="/zh/contact"
                className="inline-flex items-center gap-2 px-10 py-5 bg-[#1a1918] text-white rounded-full font-semibold hover:bg-[#2c2b29] transition-all hover:shadow-xl hover:scale-[1.02] text-lg group"
              >
                联系我们
                <ArrowUpRight className="w-6 h-6 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" strokeWidth={2} />
              </Link>
              <Link
                href="/zh/products"
                className="inline-flex items-center gap-2 px-10 py-5 bg-white text-[#1a1918] rounded-full font-semibold border-2 border-[#1a1918] hover:bg-[#f8f6f4] transition-all hover:shadow-xl hover:scale-[1.02] text-lg group"
              >
                查看服务
                <ArrowRight className="w-6 h-6 group-hover:translate-x-1 transition-transform" strokeWidth={2} />
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
