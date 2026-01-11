'use client';

import { motion } from 'framer-motion';
import { Cpu, Zap, Sparkles, ArrowRight, ChevronRight } from 'lucide-react';
import Link from 'next/link';

export default function ProductsPage() {
  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section - Oura Ring Style */}
      <section className="relative pt-40 pb-32 overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center max-w-4xl mx-auto"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.1, duration: 0.6 }}
              className="inline-flex items-center gap-2 px-4 py-2 mb-8 bg-black text-white rounded-full text-xs font-medium tracking-wide uppercase"
            >
              Products
            </motion.div>

            <h1 className="text-5xl md:text-7xl lg:text-8xl font-light mb-8 leading-[1.05] tracking-tight text-black">
              专业芯片设计服务
            </h1>

            <p className="text-xl md:text-2xl text-gray-600 mb-12 font-light leading-relaxed max-w-2xl mx-auto">
              从规格定义到芯片交付的全流程 ASIC 设计解决方案
            </p>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.4, duration: 0.6 }}
            >
              <Link
                href="#products"
                className="inline-flex items-center gap-2 px-8 py-4 bg-black text-white rounded-full font-medium hover:bg-gray-900 transition-all hover:scale-[1.02] group"
              >
                探索产品
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" strokeWidth={1.5} />
              </Link>
            </motion.div>
          </motion.div>
        </div>

        {/* Decorative Element */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-gradient-to-br from-gray-100 via-gray-50 to-transparent rounded-full blur-3xl opacity-40 -z-10" />
      </section>

      {/* Products Grid - Oura Style */}
      <section id="products" className="py-32 bg-gray-50">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-20"
          >
            <h2 className="text-4xl md:text-5xl font-light text-black mb-6 tracking-tight">
              产品中心
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto font-light">
              高性能芯片解决方案，满足各种应用需求
            </p>
          </motion.div>

          {/* Product Categories - Minimalist Cards */}
          <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
            {/* IC版图设计服务 */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="group relative bg-white rounded-2xl p-8 hover:shadow-2xl transition-all duration-500 border border-gray-100"
            >
              <div className="mb-6">
                <div className="w-12 h-12 bg-black rounded-full flex items-center justify-center mb-6">
                  <Cpu className="w-6 h-6 text-white" strokeWidth={1.5} />
                </div>
                <h3 className="text-2xl font-medium text-black mb-3">IC版图设计服务</h3>
                <p className="text-gray-600 font-light leading-relaxed">
                  从规格定义到芯片交付的全流程ASIC设计解决方案，支持500nm ~ 12nm工艺节点
                </p>
              </div>
              <Link
                href="#services"
                className="inline-flex items-center gap-2 text-black font-medium group-hover:gap-3 transition-all"
              >
                了解详情
                <ChevronRight className="w-5 h-5" strokeWidth={1.5} />
              </Link>
            </motion.div>

            {/* Flash存储产品 */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="group relative bg-white rounded-2xl p-8 hover:shadow-2xl transition-all duration-500 border border-gray-100"
            >
              <div className="mb-6">
                <div className="w-12 h-12 bg-black rounded-full flex items-center justify-center mb-6">
                  <Zap className="w-6 h-6 text-white" strokeWidth={1.5} />
                </div>
                <h3 className="text-2xl font-medium text-black mb-3">闪存 (Flash)</h3>
                <p className="text-gray-600 font-light leading-relaxed">
                  SPI NOR/NAND Flash系列，支持车规级应用，ISO 26262 ASIL D认证
                </p>
              </div>
              <Link
                href="/zh/products/flash"
                className="inline-flex items-center gap-2 text-black font-medium group-hover:gap-3 transition-all"
              >
                查看产品
                <ChevronRight className="w-5 h-5" strokeWidth={1.5} />
              </Link>
            </motion.div>

            {/* MCU微控制器 */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 }}
              className="group relative bg-white rounded-2xl p-8 hover:shadow-2xl transition-all duration-500 border border-gray-100"
            >
              <div className="mb-6">
                <div className="w-12 h-12 bg-black rounded-full flex items-center justify-center mb-6">
                  <Cpu className="w-6 h-6 text-white" strokeWidth={1.5} />
                </div>
                <h3 className="text-2xl font-medium text-black mb-3">32位微控制器 (MCU)</h3>
                <p className="text-gray-600 font-light leading-relaxed">
                  基于ARM Cortex-M系列内核，高性能低功耗，支持车规级和工业级应用
                </p>
              </div>
              <Link
                href="/zh/products/mcu"
                className="inline-flex items-center gap-2 text-black font-medium group-hover:gap-3 transition-all"
              >
                查看产品
                <ChevronRight className="w-5 h-5" strokeWidth={1.5} />
              </Link>
            </motion.div>

            {/* DRAM存储器 */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4 }}
              className="group relative bg-white rounded-2xl p-8 hover:shadow-2xl transition-all duration-500 border border-gray-100"
            >
              <div className="mb-6">
                <div className="w-12 h-12 bg-black rounded-full flex items-center justify-center mb-6">
                  <Sparkles className="w-6 h-6 text-white" strokeWidth={1.5} />
                </div>
                <h3 className="text-2xl font-medium text-black mb-3">111利基型DRAM</h3>
                <p className="text-gray-600 font-light leading-relaxed">
                  高性能动态随机存取存储器，适用于高速数据处理和缓存应用
                </p>
              </div>
              <Link
                href="/zh/products/dram"
                className="inline-flex items-center gap-2 text-black font-medium group-hover:gap-3 transition-all"
              >
                查看产品
                <ChevronRight className="w-5 h-5" strokeWidth={1.5} />
              </Link>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Design Services Section - Clean List */}
      <section id="services" className="py-32 bg-white">
        <div className="max-w-5xl mx-auto px-6 lg:px-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-20"
          >
            <h2 className="text-4xl md:text-5xl font-light text-black mb-6 tracking-tight">
              设计服务能力
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto font-light">
              完整的ASIC设计流程，从概念到量产
            </p>
          </motion.div>

          <div className="space-y-1">
            {[
              {
                title: '多样化应用支持',
                description: '涵盖 AI、多媒体、接口、处理器、车载、工控、消费电子等多个应用领域',
                tags: ['AI芯片', '多媒体处理', 'USB接口', 'CPU/GPU', '车载电子', '工控系统']
              },
              {
                title: '工艺制程先进',
                description: '支持 TSMC、GF、UMC、SMIC、NEXCHIP、DB 等主流工艺厂商 500nm ~ 12nm 工艺节点',
                tags: ['TSMC', 'GlobalFoundries', 'UMC', 'SMIC', 'NEXCHIP', 'DB']
              },
              {
                title: '规模与速度兼具',
                description: '项目规模横跨 1M ~ 2000M 以上门数，承接 3 ~ 24个月不同周期项目需求',
                tags: ['1M-2000M 门数', '3-24个月周期', '灵活交付']
              },
              {
                title: '全流程技术覆盖',
                description: '从设计、物理实现到封装测试，提供完整的 Turnkey 解决方案',
                tags: ['前端设计', '物理实现', '验证测试', '封装交付']
              }
            ].map((service, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="py-8 border-b border-gray-100 last:border-0"
              >
                <h3 className="text-2xl font-medium text-black mb-3">{service.title}</h3>
                <p className="text-gray-600 font-light leading-relaxed mb-4">{service.description}</p>
                <div className="flex flex-wrap gap-2">
                  {service.tags.map((tag) => (
                    <span key={tag} className="px-3 py-1 bg-gray-100 text-gray-700 rounded-full text-sm font-light">
                      {tag}
                    </span>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Technology Showcase - Oura Style */}
      <section className="py-32 bg-gray-50">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-20"
          >
            <h2 className="text-4xl md:text-5xl font-light text-black mb-6 tracking-tight">
              技术实力
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto font-light">
              先进的工艺技术和设计能力
            </p>
          </motion.div>

          {/* Single Large Image */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="relative rounded-3xl overflow-hidden shadow-2xl mb-12"
          >
            <img 
              src="https://images.unsplash.com/photo-1591799265444-d66432b91588?w=1600&h=900&fit=crop" 
              alt="ASIC Technology"
              className="w-full h-[500px] object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent" />
            <div className="absolute bottom-0 left-0 right-0 p-12">
              <h3 className="text-4xl font-light text-white mb-3">精密芯片设计</h3>
              <p className="text-xl text-white/90 font-light">从概念到量产的完整解决方案</p>
            </div>
          </motion.div>

          {/* Three Column Cards */}
          <div className="grid md:grid-cols-3 gap-8">
            {[
              { title: '版图设计', desc: '精密的物理设计与优化' },
              { title: '验证测试', desc: '全面的功能与性能验证' },
              { title: '封装交付', desc: '可靠的封装与测试服务' }
            ].map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-white rounded-2xl p-8 border border-gray-100"
              >
                <h4 className="text-xl font-medium text-black mb-2">{item.title}</h4>
                <p className="text-gray-600 font-light">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section - Minimalist */}
      <section className="py-32 bg-black text-white">
        <div className="max-w-4xl mx-auto px-6 lg:px-12 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-5xl font-light mb-6 tracking-tight">
              开始您的芯片项目
            </h2>
            <p className="text-xl text-gray-400 mb-12 font-light max-w-2xl mx-auto">
              联系我们的专家团队，获取专业的ASIC设计解决方案
            </p>
            <Link
              href="/zh/contact"
              className="inline-flex items-center gap-2 px-8 py-4 bg-white text-black rounded-full font-medium hover:bg-gray-100 transition-all hover:scale-[1.02] group"
            >
              立即咨询
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" strokeWidth={1.5} />
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
