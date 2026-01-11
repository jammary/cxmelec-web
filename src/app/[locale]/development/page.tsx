'use client';

import { motion } from 'framer-motion';
import { Leaf, Users, Heart, Target, Sparkles, ArrowRight, ArrowUpRight, TrendingUp } from 'lucide-react';
import Link from 'next/link';

export default function DevelopmentPage() {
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
                <span>可持续发展</span>
              </motion.div>

              <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold mb-6 leading-[1.1] tracking-tight text-[#1a1918]">
                共创可持续未来
              </h1>

              <p className="text-xl md:text-2xl text-[#3d3c39] mb-6 font-medium leading-relaxed">
                致力于环境保护与社会责任
              </p>

              <p className="text-lg text-[#5a5856] mb-8 leading-relaxed">
                以负责任的态度推动科技创新，为客户、员工和社会创造可持续价值
              </p>

              <div className="flex flex-col sm:flex-row gap-4">
                <Link
                  href="/zh/contact"
                  className="inline-flex items-center gap-2 px-8 py-4 bg-[#1a1918] text-white rounded-full font-semibold hover:bg-[#2c2b29] transition-all hover:shadow-xl hover:scale-[1.02] group"
                >
                  了解更多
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
                  src="https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?w=1200&h=800&fit=crop" 
                  alt="Sustainability"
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
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-[#1a1918] rounded-xl flex items-center justify-center">
                    <TrendingUp className="w-6 h-6 text-white" strokeWidth={2} />
                  </div>
                  <div>
                    <div className="text-3xl font-bold text-[#1a1918]"></div>
                    <div className="text-sm text-[#5a5856]"></div>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Values Grid - Card Style */}
      <section className="py-24 bg-white">
        <div className="container-giga">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-20"
          >
            <h2 className="text-4xl md:text-5xl font-bold text-[#1a1918] mb-6 tracking-tight">
              核心价值观
            </h2>
            <p className="text-xl text-[#5a5856] max-w-3xl mx-auto">
              以可持续发展理念指导企业运营
            </p>
          </motion.div>

          {/* Grid Layout for Values */}
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 max-w-6xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="bg-gradient-to-br from-[#f8f6f4] to-white p-8 rounded-3xl border border-[#e8e4db] hover:shadow-2xl transition-all group"
            >
              <div className="w-20 h-20 bg-gradient-to-br from-[#1a1918] to-[#2c2b29] rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform mx-auto">
                <Leaf className="w-10 h-10 text-white" strokeWidth={1.5} />
              </div>
              <h3 className="text-2xl font-bold text-[#1a1918] mb-4 text-center">
                环境保护
              </h3>
              <p className="text-[#5a5856] leading-relaxed text-center">
                推行绿色设计理念，优化设计流程减少资源消耗
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="bg-gradient-to-br from-[#f8f6f4] to-white p-8 rounded-3xl border border-[#e8e4db] hover:shadow-2xl transition-all group"
            >
              <div className="w-20 h-20 bg-gradient-to-br from-[#1a1918] to-[#2c2b29] rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform mx-auto">
                <Users className="w-10 h-10 text-white" strokeWidth={1.5} />
              </div>
              <h3 className="text-2xl font-bold text-[#1a1918] mb-4 text-center">
                员工发展
              </h3>
              <p className="text-[#5a5856] leading-relaxed text-center">
                重视员工成长与职业发展，营造积极向上的工作环境
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="bg-gradient-to-br from-[#f8f6f4] to-white p-8 rounded-3xl border border-[#e8e4db] hover:shadow-2xl transition-all group"
            >
              <div className="w-20 h-20 bg-gradient-to-br from-[#1a1918] to-[#2c2b29] rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform mx-auto">
                <Heart className="w-10 h-10 text-white" strokeWidth={1.5} />
              </div>
              <h3 className="text-2xl font-bold text-[#1a1918] mb-4 text-center">
                社会责任
              </h3>
              <p className="text-[#5a5856] leading-relaxed text-center">
                积极参与社会公益事业，回馈社会，推动行业健康发展
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 }}
              className="bg-gradient-to-br from-[#f8f6f4] to-white p-8 rounded-3xl border border-[#e8e4db] hover:shadow-2xl transition-all group"
            >
              <div className="w-20 h-20 bg-gradient-to-br from-[#1a1918] to-[#2c2b29] rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform mx-auto">
                <Target className="w-10 h-10 text-white" strokeWidth={1.5} />
              </div>
              <h3 className="text-2xl font-bold text-[#1a1918] mb-4 text-center">
                长期目标
              </h3>
              <p className="text-[#5a5856] leading-relaxed text-center">
                制定并执行长期可持续发展战略，实现企业长远发展
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Image Showcase */}
      <section className="py-24 bg-gradient-to-b from-[#f8f6f4] to-[#e8e4db]">
        <div className="container-giga">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold text-[#1a1918] mb-6 tracking-tight">
              我们的承诺
            </h2>
            <p className="text-xl text-[#5a5856] max-w-3xl mx-auto">
              用行动践行可持续发展理念
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="relative rounded-3xl overflow-hidden shadow-2xl group"
            >
              <img 
                src="https://images.unsplash.com/photo-1497366216548-37526070297c?w=1200&h=800&fit=crop" 
                alt="Team Environment"
                className="w-full h-[400px] object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-8">
                <h3 className="text-3xl font-bold text-white mb-2">优质工作环境</h3>
                <p className="text-white/90">为员工创造舒适、高效的工作空间</p>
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
                src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=1200&h=800&fit=crop" 
                alt="Team Collaboration"
                className="w-full h-[400px] object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-8">
                <h3 className="text-3xl font-bold text-white mb-2">团队协作创新</h3>
                <p className="text-white/90">鼓励团队合作，推动技术创新</p>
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
              携手共建可持续未来
            </h2>
            <p className="text-xl text-[#5a5856] mb-10 leading-relaxed">
              与我们一起推动可持续发展，创造更美好的明天
            </p>
            <Link
              href="/zh/contact"
              className="inline-flex items-center gap-2 px-10 py-5 bg-[#1a1918] text-white rounded-full font-semibold hover:bg-[#2c2b29] transition-all hover:shadow-xl hover:scale-[1.02] text-lg group"
            >
              了解更多
              <ArrowUpRight className="w-6 h-6 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" strokeWidth={2} />
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
