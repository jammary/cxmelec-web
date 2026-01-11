'use client';

import { motion } from 'framer-motion';
import { Building2, Users, Target, Award, Sparkles, Layers, CheckCircle2, Factory, ArrowRight, TrendingUp, Cpu, Workflow, ArrowUpRight, ShieldCheck } from 'lucide-react';
import Link from 'next/link';

export default function AboutCompanyPage() {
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
                <span>关于我们</span>
              </motion.div>

              <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold mb-6 leading-[1.1] tracking-tight text-[#1a1918]">
                专业芯片设计服务
              </h1>

              <p className="text-xl md:text-2xl text-[#3d3c39] mb-6 font-medium leading-relaxed">
                90+专业团队，全流程交付能力
              </p>

              <p className="text-lg text-[#5a5856] mb-8 leading-relaxed">
                覆盖10nm至110nm+工艺节点，具备从设计验证到流片量产的完整服务体系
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
                  src="https://images.unsplash.com/photo-1497366216548-37526070297c?w=1200&h=800&fit=crop" 
                  alt="Office"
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
                    <div className="text-3xl font-bold text-[#1a1918]">90+</div>
                    <div className="text-sm text-[#5a5856]">专业团队成员</div>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Core Capabilities */}
      <section className="py-24 bg-white">
        <div className="container-giga">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-20"
          >
            <h2 className="text-4xl md:text-5xl font-bold text-[#1a1918] mb-6 tracking-tight">
              核心能力
            </h2>
            <p className="text-xl text-[#5a5856] max-w-3xl mx-auto">
              全方位的芯片设计与工程服务
            </p>
          </motion.div>

          {/* Capabilities List */}
          <div className="max-w-5xl mx-auto space-y-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="flex items-start gap-6 p-8 rounded-2xl hover:bg-[#f8f6f4] transition-all"
            >
              <div className="w-16 h-16 bg-[#1a1918] rounded-2xl flex items-center justify-center flex-shrink-0">
                <Layers className="w-8 h-8 text-white" strokeWidth={1.5} />
              </div>
              <div className="flex-1">
                <h3 className="text-2xl font-bold text-[#1a1918] mb-3">
                  设计团队与工程能力
                </h3>
                <p className="text-lg text-[#5a5856] leading-relaxed mb-4">
                  多专业协同的芯片设计与工程团队，规模90余人，覆盖芯片设计、物理实现、DFT、测试及项目支持
                </p>
                <ul className="space-y-2">
                  <li className="flex items-start gap-3 text-[#5a5856]">
                    <CheckCircle2 className="w-5 h-5 text-[#1a1918] mt-1 flex-shrink-0" strokeWidth={2} />
                    <span>明确分工与协作机制，可独立承担大型复杂芯片项目的设计与交付</span>
                  </li>
                  <li className="flex items-start gap-3 text-[#5a5856]">
                    <CheckCircle2 className="w-5 h-5 text-[#1a1918] mt-1 flex-shrink-0" strokeWidth={2} />
                    <span>在模拟、数字、混合信号、存储器、IO、标准单元库等版图设计领域积累丰富经验</span>
                  </li>
                  <li className="flex items-start gap-3 text-[#5a5856]">
                    <CheckCircle2 className="w-5 h-5 text-[#1a1918] mt-1 flex-shrink-0" strokeWidth={2} />
                    <span>具备PR、DFT及测试工程能力，支持从设计验证到流片及量产的全流程服务</span>
                  </li>
                </ul>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="flex items-start gap-6 p-8 rounded-2xl hover:bg-[#f8f6f4] transition-all"
            >
              <div className="w-16 h-16 bg-[#1a1918] rounded-2xl flex items-center justify-center flex-shrink-0">
                <Factory className="w-8 h-8 text-white" strokeWidth={1.5} />
              </div>
              <div className="flex-1">
                <h3 className="text-2xl font-bold text-[#1a1918] mb-3">
                  工艺节点与晶圆厂经验
                </h3>
                <p className="text-lg text-[#5a5856] leading-relaxed mb-4">
                  覆盖10nm、14nm、16nm、20nm、28nm、40nm、65nm、90nm及110nm以上工艺节点，具备实战项目经验
                </p>
                <ul className="space-y-2">
                  <li className="flex items-start gap-3 text-[#5a5856]">
                    <CheckCircle2 className="w-5 h-5 text-[#1a1918] mt-1 flex-shrink-0" strokeWidth={2} />
                    <span>熟悉多家国际及国内主流代工厂设计规范：TSMC、UMC、GLOBALFOUNDRIES、SILTERRA、IBM、NEC、FUJITSU、TOSHIBA、SMIC、XFAB、SAMSUNG等</span>
                  </li>
                </ul>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="flex items-start gap-6 p-8 rounded-2xl hover:bg-[#f8f6f4] transition-all"
            >
              <div className="w-16 h-16 bg-[#1a1918] rounded-2xl flex items-center justify-center flex-shrink-0">
                <Workflow className="w-8 h-8 text-white" strokeWidth={1.5} />
              </div>
              <div className="flex-1">
                <h3 className="text-2xl font-bold text-[#1a1918] mb-3">
                  专业分工与协作机制
                </h3>
                <p className="text-lg text-[#5a5856] leading-relaxed mb-4">
                  长期配置模拟与数字版图、PR、DFT、测试工程师及项目支持，形成覆盖设计、实现与量产支持的完整体系
                </p>
                <ul className="space-y-2">
                  <li className="flex items-start gap-3 text-[#5a5856]">
                    <CheckCircle2 className="w-5 h-5 text-[#1a1918] mt-1 flex-shrink-0" strokeWidth={2} />
                    <span>规范化流程与统一质量标准保障多角色高效协作</span>
                  </li>
                  <li className="flex items-start gap-3 text-[#5a5856]">
                    <CheckCircle2 className="w-5 h-5 text-[#1a1918] mt-1 flex-shrink-0" strokeWidth={2} />
                    <span>确保各阶段交付稳定、可控</span>
                  </li>
                </ul>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 }}
              className="flex items-start gap-6 p-8 rounded-2xl hover:bg-[#f8f6f4] transition-all"
            >
              <div className="w-16 h-16 bg-[#1a1918] rounded-2xl flex items-center justify-center flex-shrink-0">
                <ShieldCheck className="w-8 h-8 text-white" strokeWidth={1.5} />
              </div>
              <div className="flex-1">
                <h3 className="text-2xl font-bold text-[#1a1918] mb-3">
                  服务模式与保障体系
                </h3>
                <p className="text-lg text-[#5a5856] leading-relaxed mb-4">
                  提供项目制整体交付、阶段性支持及工程师外派等多样化服务方式，匹配不同客户需求
                </p>
                <ul className="space-y-2">
                  <li className="flex items-start gap-3 text-[#5a5856]">
                    <CheckCircle2 className="w-5 h-5 text-[#1a1918] mt-1 flex-shrink-0" strokeWidth={2} />
                    <span>系统化的质量控制体系与清晰的项目管理流程</span>
                  </li>
                  <li className="flex items-start gap-3 text-[#5a5856]">
                    <CheckCircle2 className="w-5 h-5 text-[#1a1918] mt-1 flex-shrink-0" strokeWidth={2} />
                    <span>保障交付时效与项目成功率</span>
                  </li>
                </ul>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Showcase Images */}
      <section className="py-24 bg-gradient-to-b from-[#f8f6f4] to-[#e8e4db]">
        <div className="container-giga">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold text-[#1a1918] mb-6 tracking-tight">
              专业实力展示
            </h2>
            <p className="text-xl text-[#5a5856] max-w-3xl mx-auto">
              先进的技术能力与丰富的项目经验
            </p>
          </motion.div>

          {/* Two Large Images */}
          <div className="grid md:grid-cols-2 gap-8 mb-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="relative rounded-3xl overflow-hidden shadow-2xl group"
            >
              <img 
                src="https://images.unsplash.com/photo-1635070041078-e363dbe005cb?w=1200&h=800&fit=crop" 
                alt="Chip Technology"
                className="w-full h-[450px] object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-8">
                <h3 className="text-3xl font-bold text-white mb-2">芯片设计技术</h3>
                <p className="text-white/90">多工艺节点设计能力</p>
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
                src="https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?w=1200&h=800&fit=crop" 
                alt="Team Collaboration"
                className="w-full h-[450px] object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-8">
                <h3 className="text-3xl font-bold text-white mb-2">专业团队协作</h3>
                <p className="text-white/90">高效的项目交付能力</p>
              </div>
            </motion.div>
          </div>

          {/* Three Medium Images */}
          <div className="grid md:grid-cols-3 gap-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="relative rounded-3xl overflow-hidden shadow-2xl group"
            >
              <img 
                src="https://images.unsplash.com/photo-1518770660439-4636190af475?w=800&h=600&fit=crop" 
                alt="Advanced Tools"
                className="w-full h-[350px] object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-6">
                <h3 className="text-2xl font-bold text-white mb-2">先进工具平台</h3>
                <p className="text-white/90 text-sm">EDA工具与验证环境</p>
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
                src="https://images.unsplash.com/photo-1550751827-4bd374c3f58b?w=800&h=600&fit=crop" 
                alt="Quality Control"
                className="w-full h-[350px] object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-6">
                <h3 className="text-2xl font-bold text-white mb-2">质量管控体系</h3>
                <p className="text-white/90 text-sm">严格的流程规范</p>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="relative rounded-3xl overflow-hidden shadow-2xl group"
            >
              <img 
                src="https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&h=600&fit=crop" 
                alt="Project Management"
                className="w-full h-[350px] object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-6">
                <h3 className="text-2xl font-bold text-white mb-2">项目管理流程</h3>
                <p className="text-white/90 text-sm">清晰的里程碑管控</p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Service Models */}
      <section className="py-24 bg-white">
        <div className="container-giga">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-20"
          >
            <h2 className="text-4xl md:text-5xl font-bold text-[#1a1918] mb-6 tracking-tight">
              服务模式
            </h2>
            <p className="text-xl text-[#5a5856] max-w-3xl mx-auto">
              灵活的合作方式，满足不同需求
            </p>
          </motion.div>

          <div className="max-w-4xl mx-auto grid md:grid-cols-3 gap-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center p-8"
            >
              <div className="w-20 h-20 bg-[#1a1918] rounded-2xl flex items-center justify-center mx-auto mb-6">
                <Building2 className="w-10 h-10 text-white" strokeWidth={1.5} />
              </div>
              <h3 className="text-2xl font-bold text-[#1a1918] mb-4">项目制交付</h3>
              <p className="text-[#5a5856] leading-relaxed">
                从设计到流片的完整项目交付服务
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="text-center p-8"
            >
              <div className="w-20 h-20 bg-[#1a1918] rounded-2xl flex items-center justify-center mx-auto mb-6">
                <Cpu className="w-10 h-10 text-white" strokeWidth={1.5} />
              </div>
              <h3 className="text-2xl font-bold text-[#1a1918] mb-4">阶段性支持</h3>
              <p className="text-[#5a5856] leading-relaxed">
                特定阶段的专业技术支持服务
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="text-center p-8"
            >
              <div className="w-20 h-20 bg-[#1a1918] rounded-2xl flex items-center justify-center mx-auto mb-6">
                <Users className="w-10 h-10 text-white" strokeWidth={1.5} />
              </div>
              <h3 className="text-2xl font-bold text-[#1a1918] mb-4">工程师外派</h3>
              <p className="text-[#5a5856] leading-relaxed">
                专业工程师驻场技术支持服务
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-gradient-to-b from-[#f8f6f4] to-white">
        <div className="container-giga">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center max-w-3xl mx-auto"
          >
            <h2 className="text-4xl md:text-5xl font-bold text-[#1a1918] mb-6 tracking-tight">
              开始您的项目
            </h2>
            <p className="text-xl text-[#5a5856] mb-10 leading-relaxed">
              专业团队随时为您提供芯片设计服务
            </p>
            <Link
              href="/zh/contact"
              className="inline-flex items-center gap-2 px-10 py-5 bg-[#1a1918] text-white rounded-full font-semibold hover:bg-[#2c2b29] transition-all hover:shadow-xl hover:scale-[1.02] text-lg group"
            >
              联系我们
              <ArrowUpRight className="w-6 h-6 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" strokeWidth={2} />
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
