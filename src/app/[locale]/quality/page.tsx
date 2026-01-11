'use client';

import { motion } from 'framer-motion';
import { Shield, CheckCircle, Award, Lock, Sparkles } from 'lucide-react';

export default function QualityPage() {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative pt-32 pb-24 overflow-hidden">
        {/* Quality/Manufacturing background */}
        <div className="absolute inset-0 opacity-30">
          <img 
            src="https://images.unsplash.com/photo-1581092160562-40aa08e78837?w=1920&h=1080&fit=crop" 
            alt="Quality Manufacturing"
            className="w-full h-full object-cover"
          />
        </div>
        {/* Oura-inspired gradient background */}
        <div className="absolute inset-0 bg-gradient-to-br from-[#d4dfe5]/85 via-[#dce3e6]/85 to-[#e3e5e3]/85" />
        
        {/* Subtle ambient light overlays */}
        <div className="absolute top-0 left-1/3 w-[700px] h-[700px] bg-gradient-radial from-[#c5d9e3]/40 via-transparent to-transparent blur-3xl" />
        <div className="absolute bottom-0 right-1/3 w-[600px] h-[600px] bg-gradient-radial from-[#d0dbe2]/35 via-transparent to-transparent blur-3xl" />
        
        {/* Floating orbs */}
        <div className="absolute top-20 right-1/4 w-80 h-80 bg-[#cfdfe8]/35 rounded-full blur-3xl animate-float" />
        <div className="absolute bottom-16 left-1/3 w-96 h-96 bg-[#d4dfe5]/30 rounded-full blur-3xl animate-float-delayed" />

        <div className="container-giga relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center max-w-5xl mx-auto px-8"
          >
            {/* Glass badge */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.2 }}
              className="inline-flex items-center gap-2 px-6 py-2.5 mb-8 bg-white/70 backdrop-blur-2xl text-[#2c2b29] rounded-full text-sm font-semibold shadow-[0_4px_16px_rgba(0,0,0,0.08)] border border-white/40"
            >
              <Sparkles className="w-4 h-4 text-[#3d3c39]" strokeWidth={2} />
              <span>质量与可靠性</span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="text-5xl md:text-6xl lg:text-7xl font-bold mb-8 leading-[1.1] tracking-tight text-[#1a1918] drop-shadow-sm"
            >
              品质至上 精益求精
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="text-xl md:text-2xl text-[#3d3c39] mb-6 font-medium leading-relaxed"
            >
              严格的质量管理体系，确保每一个项目的成功交付
            </motion.p>
          </motion.div>
        </div>
      </section>

      {/* Quality System */}
      <section className="relative py-20">
        <div className="absolute inset-0 bg-gradient-to-b from-[#e8f1f5] via-[#ebe7df] to-[#e8e4db]" />
        
        <div className="container-giga relative z-10">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="group p-10 rounded-3xl bg-white/60 backdrop-blur-xl hover:bg-white/75 hover:shadow-[0_20px_50px_rgba(0,0,0,0.08)] transition-all duration-300 border border-white/40"
            >
              <div className="w-14 h-14 bg-[#4a4947]/5 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                <Shield className="w-7 h-7 text-[#4a4947]" strokeWidth={1.5} />
              </div>
              <h3 className="text-2xl font-bold text-[#1a1918] mb-4">质量管理</h3>
              <p className="text-[#5a5856] leading-relaxed">
                严格遵循ISO质量管理体系，从需求分析到最终交付的全流程质量控制，确保每个设计都达到最高标准。
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="group p-10 rounded-3xl bg-white/60 backdrop-blur-xl hover:bg-white/75 hover:shadow-[0_20px_50px_rgba(0,0,0,0.08)] transition-all duration-300 border border-white/40"
            >
              <div className="w-14 h-14 bg-[#4a4947]/5 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                <CheckCircle className="w-7 h-7 text-[#4a4947]" strokeWidth={1.5} />
              </div>
              <h3 className="text-2xl font-bold text-[#1a1918] mb-4">验证流程</h3>
              <p className="text-[#5a5856] leading-relaxed">
                完整的DRC/LVS验证流程，多重检查机制，确保版图设计符合工艺规范和电路要求。
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="group p-10 rounded-3xl bg-white/60 backdrop-blur-xl hover:bg-white/75 hover:shadow-[0_20px_50px_rgba(0,0,0,0.08)] transition-all duration-300 border border-white/40"
            >
              <div className="w-14 h-14 bg-[#4a4947]/5 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                <Award className="w-7 h-7 text-[#4a4947]" strokeWidth={1.5} />
              </div>
              <h3 className="text-2xl font-bold text-[#1a1918] mb-4">经验积累</h3>
              <p className="text-[#5a5856] leading-relaxed">
                2800+项目成功交付经验，在多个制程节点和晶圆厂积累了丰富的实战经验。
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 }}
              className="group p-10 rounded-3xl bg-white/60 backdrop-blur-xl hover:bg-white/75 hover:shadow-[0_20px_50px_rgba(0,0,0,0.08)] transition-all duration-300 border border-white/40"
            >
              <div className="w-14 h-14 bg-[#4a4947]/5 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                <Lock className="w-7 h-7 text-[#4a4947]" strokeWidth={1.5} />
              </div>
              <h3 className="text-2xl font-bold text-[#1a1918] mb-4">信息安全</h3>
              <p className="text-[#5a5856] leading-relaxed">
                严格的信息安全管理制度，签署保密协议，全方位保护客户的知识产权和商业机密。
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="relative py-20">
        <div className="absolute inset-0 bg-gradient-to-b from-[#e8e4db] via-[#ebe7df] to-[#e8f1f5]" />
        
        <div className="container-giga relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-4xl md:text-5xl font-bold text-[#1a1918] mb-4 tracking-tight">
              质量保证数据
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="p-8 rounded-3xl bg-white/60 backdrop-blur-xl border border-white/40 text-center hover:bg-white/75 hover:shadow-[0_20px_50px_rgba(0,0,0,0.08)] transition-all"
            >
              <div className="text-6xl font-bold text-[#2c2b29] mb-2">98%+</div>
              <div className="text-[#5a5856] font-medium">首次流片成功率</div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="p-8 rounded-3xl bg-white/60 backdrop-blur-xl border border-white/40 text-center hover:bg-white/75 hover:shadow-[0_20px_50px_rgba(0,0,0,0.08)] transition-all"
            >
              <div className="text-6xl font-bold text-[#2c2b29] mb-2">100%</div>
              <div className="text-[#5a5856] font-medium">客户满意度</div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="p-8 rounded-3xl bg-white/60 backdrop-blur-xl border border-white/40 text-center hover:bg-white/75 hover:shadow-[0_20px_50px_rgba(0,0,0,0.08)] transition-all"
            >
              <div className="text-6xl font-bold text-[#2c2b29] mb-2">0</div>
              <div className="text-[#5a5856] font-medium">重大质量事故</div>
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  );
}
