'use client';

import { motion } from 'framer-motion';
import { useTranslations } from 'next-intl';
import Link from 'next/link';
import { 
  Cpu, 
  Award, 
  Users,
  Zap,
  ArrowRight,
  Shield,
  Globe2,
  TrendingUp,
  Sparkles,
  ChevronRight,
  Lightbulb,
  Target,
  Gem
} from 'lucide-react';

export default function HomePage() {
  const t = useTranslations();

  return (
    <div className="min-h-screen bg-[#fafaf9] text-[#1c1917] selection:bg-[#e0f2fe] selection:text-[#1c1917]">
      {/* Hero Section - Modern & Vibrant */}
      <section className="relative min-h-screen flex items-center overflow-hidden bg-gradient-to-br from-[#fefefe] via-[#f8f9fa] to-[#f0f4f8]">
        {/* Vibrant ambient light orbs */}
        <div className="absolute top-[-15%] right-[-8%] w-[800px] h-[800px] bg-gradient-radial from-[#bfdbfe]/40 via-[#dbeafe]/20 to-transparent blur-[140px] rounded-full" />
        <div className="absolute bottom-[-10%] left-[-10%] w-[900px] h-[900px] bg-gradient-radial from-[#e0f2fe]/35 to-transparent blur-[150px] rounded-full" />
        <div className="absolute top-[40%] right-[20%] w-[400px] h-[400px] bg-gradient-radial from-[#fef3c7]/30 to-transparent blur-[100px] rounded-full" />

        <div className="container-giga relative z-10 pt-32 pb-20">
          <div className="max-w-7xl mx-auto">
            {/* Badge */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="inline-flex items-center gap-2 px-6 py-3 mb-10 bg-white/70 backdrop-blur-xl rounded-full border border-white/80 shadow-lg"
            >
              <Sparkles className="w-4 h-4 text-[#0ea5e9]" strokeWidth={2} />
              <span className="text-sm font-semibold text-[#0369a1] tracking-wide">芯片设计领域的创新者</span>
            </motion.div>

            {/* Main Heading */}
            <motion.h1 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.1 }}
              className="text-6xl md:text-7xl lg:text-8xl font-light mb-8 leading-[1.05] tracking-tight text-[#0c0a09] max-w-5xl"
            >
              安徽晨芯微半导体
            </motion.h1>
            
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.2 }}
              className="text-2xl md:text-3xl text-[#44403c] mb-12 font-light max-w-3xl leading-relaxed"
            >
              芯片设计与系统方案的全方位定制服务
              <span className="block mt-3 text-xl md:text-2xl text-[#0369a1] font-normal">
                从设计到量产，赋能多元化行业应用
              </span>
            </motion.p>

            {/* Glass Stats Card */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.3 }}
              className="inline-flex gap-12 px-12 py-7 bg-white/60 backdrop-blur-2xl rounded-[2.5rem] border border-white/80 shadow-2xl mb-12"
            >
              <div className="text-center">
                <div className="text-5xl font-light text-[#0c0a09] mb-2">98%+</div>
                <div className="text-xs text-[#57534e] uppercase tracking-wider font-semibold">首次成功率</div>
              </div>
              <div className="w-px bg-gradient-to-b from-transparent via-[#0c0a09]/20 to-transparent" />
              <div className="text-center">
                <div className="text-5xl font-light text-[#0c0a09] mb-2">2800+</div>
                <div className="text-xs text-[#57534e] uppercase tracking-wider font-semibold">Tape-out 交付</div>
              </div>
              <div className="w-px bg-gradient-to-b from-transparent via-[#0c0a09]/20 to-transparent" />
              <div className="text-center">
                <div className="text-5xl font-light text-[#0c0a09] mb-2">90+</div>
                <div className="text-xs text-[#57534e] uppercase tracking-wider font-semibold">设计工程师</div>
              </div>
            </motion.div>

            {/* CTA Buttons */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.4 }}
              className="flex flex-wrap gap-5"
            >
              <Link href="/zh/products">
                <button className="px-12 py-5 bg-gradient-to-r from-[#0c4a6e] to-[#0369a1] text-white rounded-full font-semibold hover:shadow-2xl hover:shadow-[#0369a1]/30 transition-all hover:scale-[1.03] flex items-center gap-3 group">
                  探索服务能力
                  <ChevronRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" strokeWidth={2.5} />
                </button>
              </Link>
              <Link href="/zh/contact">
                <button className="px-12 py-5 bg-white/70 backdrop-blur-xl border-2 border-[#0369a1]/30 text-[#0c4a6e] rounded-full font-semibold hover:bg-white hover:border-[#0369a1] transition-all hover:shadow-xl">
                  联系我们
                </button>
              </Link>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Company Introduction - AMD Style with Image */}
      <section className="relative min-h-[85vh] overflow-hidden bg-gradient-to-br from-[#0c4a6e] via-[#075985] to-[#0e7490]">
        <div className="grid lg:grid-cols-2 min-h-[85vh]">
          {/* Left - Image */}
          <div className="relative h-[400px] lg:h-auto order-2 lg:order-1">
            <img 
              src="/images/xinpiansheji.png" 
              alt="Chip Design Technology" 
              className="w-full h-full object-cover opacity-40"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-[#0c4a6e] via-[#0c4a6e]/60 to-transparent" />
          </div>
          
          {/* Right - Content */}
          <div className="flex items-center p-12 lg:p-20 order-1 lg:order-2 relative">
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="max-w-2xl"
            >
              <div className="inline-flex items-center gap-2 px-5 py-2 mb-8 bg-white/10 backdrop-blur-xl rounded-full border border-white/20">
                <Lightbulb className="w-4 h-4 text-[#7dd3fc]" strokeWidth={2} />
                <span className="text-sm font-semibold text-white/90 tracking-wide">关于我们</span>
              </div>

              <h2 className="text-4xl md:text-5xl font-light text-white mb-8 leading-tight">
                专注芯片设计
                <span className="block mt-2 text-[#7dd3fc] font-normal">全方位定制服务</span>
              </h2>
              
              <p className="text-lg text-white/90 leading-relaxed mb-6 font-light">
                专注于芯片设计与系统方案的全方位定制服务，业务涵盖 <span className="text-[#7dd3fc] font-semibold">SoC 芯片设计与 IP 定制</span>、芯片量产管理以及应用方案推广。
              </p>

              <p className="text-lg text-white/90 leading-relaxed mb-8 font-light">
                致力于满足 <span className="text-[#7dd3fc] font-semibold">人工智能、汽车电子、生物医疗、智慧城市</span> 等多元化行业应用领域的需求。
              </p>

              <div className="grid grid-cols-2 gap-4 mb-10">
                {['人工智能', '汽车电子', '生物医疗', '智慧城市'].map((item) => (
                  <div key={item} className="flex items-center gap-3 px-4 py-3 bg-white/10 backdrop-blur-md rounded-xl border border-white/20">
                    <div className="w-2 h-2 bg-[#7dd3fc] rounded-full" />
                    <span className="text-white/95 font-medium">{item}</span>
                  </div>
                ))}
              </div>

              <Link href="/zh/about/company">
                <button className="px-8 py-4 bg-white text-[#0c4a6e] rounded-full font-semibold hover:bg-[#7dd3fc] hover:scale-105 transition-all flex items-center gap-2 group">
                  了解更多
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" strokeWidth={2} />
                </button>
              </Link>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Core Technology Areas - AMD Style with Vibrant Blue */}
      <section className="py-32 bg-gradient-to-br from-[#0c4a6e] via-[#064e3b] to-[#0e7490] text-white relative overflow-hidden">
        {/* Background Decorative Elements */}
        <div className="absolute top-0 right-[10%] w-96 h-96 bg-gradient-radial from-[#38bdf8]/15 to-transparent blur-3xl" />
        <div className="absolute bottom-0 left-[5%] w-[500px] h-[500px] bg-gradient-radial from-[#22d3ee]/10 to-transparent blur-3xl" />
        <div className="absolute inset-0 opacity-5">
          <div className="absolute inset-0" style={{
            backgroundImage: 'radial-gradient(circle at 2px 2px, white 1px, transparent 0)',
            backgroundSize: '48px 48px'
          }} />
        </div>
        
        <div className="container-giga relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-20"
          >
            <div className="inline-flex items-center gap-2 px-5 py-2 mb-6 bg-white/5 backdrop-blur-xl rounded-full border border-white/10">
              <Target className="w-4 h-4 text-[#7dd3fc]" strokeWidth={2} />
              <span className="text-sm font-semibold text-white/90 tracking-wide">核心技术领域</span>
            </div>
            <h2 className="text-5xl md:text-6xl font-light mb-6">技术专长</h2>
            <p className="text-xl text-white/70 max-w-3xl mx-auto font-light">
              掌握自研高效能及高可靠性 IP 与高端芯片设计等核心技术
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8 max-w-7xl mx-auto">
            {[
              { 
                icon: Cpu, 
                title: '高效能运算芯片', 
                desc: '专注于高性能计算芯片设计，为 AI 和数据中心提供强大算力支持',
                color: 'from-[#3b82f6] to-[#2563eb]'
              },
              { 
                icon: Shield, 
                title: '车规级芯片', 
                desc: '符合车规标准的高可靠性芯片解决方案，赋能智能驾驶和车载系统',
                color: 'from-[#0ea5e9] to-[#0284c7]'
              },
              { 
                icon: Gem, 
                title: '生物医疗芯片', 
                desc: '为医疗设备和健康监测提供专业芯片方案，助力医疗科技创新',
                color: 'from-[#06b6d4] to-[#0891b2]'
              }
            ].map((item, index) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.15 }}
                className="group relative"
              >
                <div className="relative p-8 bg-white/5 backdrop-blur-md rounded-2xl border border-white/10 hover:border-white/30 transition-all duration-500 h-full overflow-hidden">
                  {/* Gradient Accent */}
                  <div className={`absolute top-0 left-0 right-0 h-1 bg-gradient-to-r ${item.color}`} />
                  
                  <div className={`w-16 h-16 bg-gradient-to-br ${item.color} rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-500`}>
                    <item.icon className="w-8 h-8 text-white" strokeWidth={1.5} />
                  </div>
                  
                  <h3 className="text-2xl font-semibold mb-4 text-white group-hover:text-[#7dd3fc] transition-colors">
                    {item.title}
                  </h3>
                  <p className="text-white/70 leading-relaxed font-light">
                    {item.desc}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Service Models - AMD Split Screen Layout with Vibrant Colors */}
      <section className="relative">
        {/* Service 1 - SoC Design */}
        <div className="grid lg:grid-cols-2 min-h-[85vh]">
          {/* Left - Content */}
          <div className="bg-gradient-to-br from-[#f8fafc] to-[#e0f2fe] flex items-center p-12 lg:p-20 relative overflow-hidden">
            {/* Decorative elements */}
            <div className="absolute top-0 right-0 w-64 h-64 bg-gradient-radial from-[#bae6fd]/30 to-transparent blur-3xl" />
            <div className="absolute bottom-0 left-0 w-80 h-80 bg-gradient-radial from-[#e0f2fe]/40 to-transparent blur-3xl" />
            
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="max-w-xl relative z-10"
            >
              <div className="w-16 h-16 bg-gradient-to-br from-[#0ea5e9] to-[#0284c7] rounded-2xl flex items-center justify-center mb-8 shadow-lg shadow-[#0ea5e9]/30">
                <Cpu className="w-9 h-9 text-white" strokeWidth={1.5} />
              </div>
              <h3 className="text-5xl md:text-6xl font-light text-[#0c0a09] mb-6 leading-tight">
                SoC 芯片设计<br />与 IP 定制
              </h3>
              <p className="text-xl text-[#44403c] leading-relaxed mb-8 font-light">
                提供从架构设计到物理实现的完整 SoC 解决方案。拥有丰富的 IP 库和定制化设计能力，满足不同应用场景的需求。
              </p>
              <div className="space-y-4 mb-10">
                {['自研高性能 IP 核', '全流程 SoC 设计', '多工艺节点支持'].map((item) => (
                  <div key={item} className="flex items-start gap-4">
                    <div className="w-6 h-6 bg-[#0ea5e9] rounded-lg flex items-center justify-center flex-shrink-0 mt-0.5">
                      <ChevronRight className="w-4 h-4 text-white" strokeWidth={3} />
                    </div>
                    <span className="text-lg text-[#292524] font-medium">{item}</span>
                  </div>
                ))}
              </div>
              <Link href="/zh/products">
                <button className="px-8 py-4 bg-gradient-to-r from-[#0ea5e9] to-[#0284c7] text-white rounded-full font-semibold hover:shadow-xl hover:shadow-[#0ea5e9]/40 transition-all hover:scale-105 flex items-center gap-2 group">
                  了解详情
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </button>
              </Link>
            </motion.div>
          </div>
          
          {/* Right - Image */}
          <div className="relative h-[450px] lg:h-auto">
            <img 
              src="/images/xinpian.jpeg" 
              alt="SoC Design" 
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-br from-[#0ea5e9]/10 to-transparent mix-blend-overlay" />
          </div>
        </div>

        {/* Service 2 - Production Management */}
        <div className="grid lg:grid-cols-2 min-h-[85vh]">
          {/* Left - Image */}
          <div className="relative h-[450px] lg:h-auto order-2 lg:order-1">
            <img 
              src="/images/houduan.jpg" 
              alt="Production Management" 
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-bl from-[#06b6d4]/10 to-transparent mix-blend-overlay" />
          </div>
          
          {/* Right - Content */}
          <div className="bg-gradient-to-br from-white to-[#f0fdfa] flex items-center p-12 lg:p-20 order-1 lg:order-2 relative overflow-hidden">
            <div className="absolute top-0 left-0 w-64 h-64 bg-gradient-radial from-[#ccfbf1]/40 to-transparent blur-3xl" />
            
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="max-w-xl relative z-10"
            >
              <div className="w-16 h-16 bg-gradient-to-br from-[#06b6d4] to-[#0891b2] rounded-2xl flex items-center justify-center mb-8 shadow-lg shadow-[#06b6d4]/30">
                <TrendingUp className="w-9 h-9 text-white" strokeWidth={1.5} />
              </div>
              <h3 className="text-5xl md:text-6xl font-light text-[#0c0a09] mb-6 leading-tight">
                芯片量产<br />管理服务
              </h3>
              <p className="text-xl text-[#44403c] leading-relaxed mb-8 font-light">
                从工程样片到大规模量产的全程管理服务。凭借卓越的技术实力和服务水平，帮助客户实现芯片的快速量产和市场导入。
              </p>
              <div className="space-y-4 mb-10">
                {['Tape-out 流程管理', '测试与验证支持', '量产质量保障'].map((item) => (
                  <div key={item} className="flex items-start gap-4">
                    <div className="w-6 h-6 bg-[#06b6d4] rounded-lg flex items-center justify-center flex-shrink-0 mt-0.5">
                      <ChevronRight className="w-4 h-4 text-white" strokeWidth={3} />
                    </div>
                    <span className="text-lg text-[#292524] font-medium">{item}</span>
                  </div>
                ))}
              </div>
              <Link href="/zh/development">
                <button className="px-8 py-4 bg-gradient-to-r from-[#06b6d4] to-[#0891b2] text-white rounded-full font-semibold hover:shadow-xl hover:shadow-[#06b6d4]/40 transition-all hover:scale-105 flex items-center gap-2 group">
                  了解详情
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </button>
              </Link>
            </motion.div>
          </div>
        </div>

        {/* Service 3 - Application Solutions */}
        <div className="grid lg:grid-cols-2 min-h-[85vh]">
          {/* Left - Content */}
          <div className="bg-gradient-to-br from-[#fefce8] to-[#fef3c7] flex items-center p-12 lg:p-20 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-80 h-80 bg-gradient-radial from-[#fde68a]/40 to-transparent blur-3xl" />
            <div className="absolute bottom-0 left-0 w-64 h-64 bg-gradient-radial from-[#fef3c7]/50 to-transparent blur-3xl" />
            
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="max-w-xl relative z-10"
            >
              <div className="w-16 h-16 bg-gradient-to-br from-[#f59e0b] to-[#d97706] rounded-2xl flex items-center justify-center mb-8 shadow-lg shadow-[#f59e0b]/30">
                <Globe2 className="w-9 h-9 text-white" strokeWidth={1.5} />
              </div>
              <h3 className="text-5xl md:text-6xl font-light text-[#0c0a09] mb-6 leading-tight">
                应用方案<br />推广服务
              </h3>
              <p className="text-xl text-[#44403c] leading-relaxed mb-8 font-light">
                提供完整的应用方案和技术支持，帮助客户快速实现产品落地。已成功协助多家行业客户完成前沿芯片的设计开发与量产。
              </p>
              <div className="space-y-4 mb-10">
                {['完整应用方案', '技术支持服务', '市场推广协助'].map((item) => (
                  <div key={item} className="flex items-start gap-4">
                    <div className="w-6 h-6 bg-[#f59e0b] rounded-lg flex items-center justify-center flex-shrink-0 mt-0.5">
                      <ChevronRight className="w-4 h-4 text-white" strokeWidth={3} />
                    </div>
                    <span className="text-lg text-[#292524] font-medium">{item}</span>
                  </div>
                ))}
              </div>
              <Link href="/zh/applications">
                <button className="px-8 py-4 bg-gradient-to-r from-[#f59e0b] to-[#d97706] text-white rounded-full font-semibold hover:shadow-xl hover:shadow-[#f59e0b]/40 transition-all hover:scale-105 flex items-center gap-2 group">
                  了解详情
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </button>
              </Link>
            </motion.div>
          </div>
          
          {/* Right - Image */}
          <div className="relative h-[450px] lg:h-auto">
            <img 
              src="/images/qianduan.jpg" 
              alt="Application Solutions" 
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-br from-[#f59e0b]/10 to-transparent mix-blend-overlay" />
          </div>
        </div>
      </section>

      {/* Success Stories - Gradient Banner */}
      <section className="py-32 bg-gradient-to-r from-[#0c4a6e] via-[#075985] to-[#0369a1] text-white relative overflow-hidden">
        {/* Decorative elements */}
        <div className="absolute top-[30%] right-[10%] w-96 h-96 bg-gradient-radial from-[#38bdf8]/20 to-transparent blur-3xl" />
        
        <div className="container-giga relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-20"
          >
            <div className="inline-flex items-center gap-2 px-5 py-2 mb-6 bg-white/10 backdrop-blur-xl rounded-full border border-white/20">
              <Award className="w-4 h-4 text-[#7dd3fc]" strokeWidth={2} />
              <span className="text-sm font-semibold text-white/90 tracking-wide">成功实践</span>
            </div>
            <h2 className="text-5xl md:text-6xl font-light mb-6">卓越的技术实力</h2>
            <p className="text-xl text-white/80 max-w-4xl mx-auto font-light leading-relaxed">
              凭借卓越的技术实力和服务水平，已经帮助<span className="font-semibold text-[#7dd3fc]">多家行业客户</span>完成了前沿芯片的设计开发与量产，实现了应用落地
            </p>
          </motion.div>

          <div className="grid md:grid-cols-4 gap-8 max-w-6xl mx-auto">
            {[
              { num: '2800+', label: 'Tape-out 交付', desc: '累计完成流片' },
              { num: '98%+', label: '首次成功率', desc: '行业领先水平' },
              { num: '10+', label: '工艺节点', desc: '多工艺覆盖' },
              { num: '90+', label: '工程师团队', desc: '专业技术团队' }
            ].map((item, index) => (
              <motion.div
                key={item.label}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="text-center"
              >
                <div className="text-6xl font-light text-white mb-3">{item.num}</div>
                <div className="text-lg font-semibold text-[#7dd3fc] mb-2">{item.label}</div>
                <div className="text-sm text-white/70">{item.desc}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section - Modern & Vibrant */}
      <section className="py-32 relative overflow-hidden bg-gradient-to-br from-[#fefefe] via-[#f0f9ff] to-[#e0f2fe]">
        {/* Background orbs */}
        <div className="absolute top-[-20%] right-[-10%] w-[700px] h-[700px] bg-gradient-radial from-[#bae6fd]/30 to-transparent blur-[120px] rounded-full" />
        <div className="absolute bottom-[-20%] left-[-10%] w-[800px] h-[800px] bg-gradient-radial from-[#dbeafe]/40 to-transparent blur-[130px] rounded-full" />
        
        <div className="container-giga relative z-10 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="max-w-5xl mx-auto"
          >
            <div className="inline-flex items-center gap-2 px-6 py-3 mb-10 bg-white/70 backdrop-blur-xl rounded-full border border-white/80 shadow-lg">
              <Sparkles className="w-5 h-5 text-[#0ea5e9]" strokeWidth={2} />
              <span className="text-sm font-bold text-[#0369a1] tracking-wide">开启合作</span>
            </div>

            <h2 className="text-5xl md:text-7xl font-light mb-8 text-[#0c0a09] leading-tight">
              携手共创
              <span className="block mt-3 bg-gradient-to-r from-[#0c4a6e] to-[#0369a1] bg-clip-text text-transparent font-normal">
                芯片设计新篇章
              </span>
            </h2>
            
            <p className="text-xl md:text-2xl text-[#44403c] mb-14 font-light leading-relaxed max-w-3xl mx-auto">
              无论您是初创团队首次芯片落地，还是成熟企业寻求技术升级，<br />我们都将以专业的技术和优质的服务，助力您的成功
            </p>
            
            <div className="flex flex-col sm:flex-row gap-5 justify-center">
              <Link href="/zh/contact">
                <button className="px-14 py-6 bg-gradient-to-r from-[#0c4a6e] to-[#0369a1] text-white rounded-full font-bold text-lg hover:shadow-2xl hover:shadow-[#0369a1]/40 transition-all hover:scale-105">
                  立即咨询
                </button>
              </Link>
              <Link href="/zh/about/company">
                <button className="px-14 py-6 bg-white/80 backdrop-blur-xl border-2 border-[#0369a1] text-[#0c4a6e] rounded-full font-bold text-lg hover:bg-white hover:shadow-xl transition-all">
                  了解更多
                </button>
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}