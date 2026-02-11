'use client';

import { motion } from 'framer-motion';
import { Smartphone, Car, Home, Factory, Hospital, Zap, Sparkles, ArrowRight } from 'lucide-react';

export default function ApplicationsPage() {
  const applications = [
    {
      icon: Smartphone,
      title: '消费电子',
      description: '为智能手机、平板电脑、可穿戴设备等消费电子产品提供高性能IC版图设计服务',
      examples: ['智能手机SoC', '平板处理器', '可穿戴设备芯片', '智能音箱'],
    },
    {
      icon: Car,
      title: '汽车电子',
      description: '支持ADAS、车载娱乐、动力系统等汽车电子应用的IC设计',
      examples: ['车载控制器', 'ADAS芯片', '电池管理系统', '车载通信'],
    },
    {
      icon: Home,
      title: '智能家居',
      description: '为智能家居设备提供低功耗、高集成度的芯片设计方案',
      examples: ['智能照明', '安防系统', '智能家电', '环境传感器'],
    },
    {
      icon: Factory,
      title: '工业控制',
      description: '支持工业自动化、机器人、工控系统的高可靠性IC设计',
      examples: ['PLC控制器', '工业传感器', '电机驱动', '工业通信'],
    },
    {
      icon: Hospital,
      title: '医疗健康',
      description: '为医疗设备和健康监测设备提供高精度IC设计服务',
      examples: ['医疗传感器', '监护设备', '诊断仪器', '健康可穿戴'],
    },
    {
      icon: Zap,
      title: '能源管理',
      description: '支持电源管理、新能源、智能电网的IC版图设计',
      examples: ['电源管理芯片', '太阳能逆变器', '充电桩控制', '智能电表'],
    },
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative pt-32 pb-24 overflow-hidden">
        {/* IoT technology background */}
        <div className="absolute inset-0 opacity-30">
          <img 
            src="https://images.unsplash.com/photo-1558346490-a72e53ae2d4f?w=1920&h=1080&fit=crop" 
            alt="IoT Technology"
            className="w-full h-full object-cover"
          />
        </div>
        {/* Oura-inspired gradient background */}
        <div className="absolute inset-0 bg-gradient-to-br from-[#d4dfe5]/85 via-[#dce3e6]/85 to-[#e3e5e3]/85" />
        <div className="absolute inset-0 bg-gradient-to-br from-[#d4dfe5] via-[#dce3e6] to-[#e3e5e3]" />
        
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
            {/* <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.2 }}
              className="inline-flex items-center gap-2 px-6 py-2.5 mb-8 bg-white/70 backdrop-blur-2xl text-[#2c2b29] rounded-full text-sm font-semibold shadow-[0_4px_16px_rgba(0,0,0,0.08)] border border-white/40"
            >
              <Sparkles className="w-4 h-4 text-[#3d3c39]" strokeWidth={2} />
              <span>应用领域</span>
            </motion.div> */}

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="text-5xl md:text-6xl lg:text-7xl font-bold mb-8 leading-[1.1] tracking-tight text-[#1a1918] drop-shadow-sm"
            >
              多行业应用覆盖
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="text-xl md:text-2xl text-[#3d3c39] mb-6 font-medium leading-relaxed"
            >
              为多个行业提供专业的IC版图设计服务
            </motion.p>
          </motion.div>
        </div>
      </section>

      {/* Applications Grid */}
      <section className="relative py-20">
        <div className="absolute inset-0 bg-gradient-to-b from-[#e8f1f5] via-[#ebe7df] to-[#e8e4db]" />
        
        <div className="container-giga relative z-10">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {applications.map((app, index) => {
              const Icon = app.icon;
              
              return (
                <motion.div
                  key={app.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="group p-8 rounded-3xl bg-white/60 backdrop-blur-xl hover:bg-white/75 hover:shadow-[0_20px_50px_rgba(0,0,0,0.08)] transition-all duration-300 border border-white/40"
                >
                  <div className="w-14 h-14 bg-[#4a4947]/5 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                    <Icon className="w-7 h-7 text-[#4a4947]" strokeWidth={1.5} />
                  </div>
                  
                  <h3 className="text-2xl font-bold text-[#1a1918] mb-3">
                    {app.title}
                  </h3>
                  
                  <p className="text-[#5a5856] mb-6 leading-relaxed">
                    {app.description}
                  </p>
                  
                  <div className="space-y-3">
                    <p className="text-sm font-semibold text-[#3d3c39] uppercase tracking-wide">应用示例</p>
                    <div className="flex flex-wrap gap-2">
                      {app.examples.map((example) => (
                        <span
                          key={example}
                          className="px-3 py-1.5 bg-white/60 backdrop-blur-sm text-[#3d3c39] text-sm rounded-full border border-white/40 font-medium"
                        >
                          {example}
                        </span>
                      ))}
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="relative py-20">
        <div className="absolute inset-0 bg-gradient-to-br from-[#d4dfe5] via-[#dce3e6] to-[#e3e5e3]" />
        
        <div className="absolute top-0 left-1/3 w-[500px] h-[500px] bg-gradient-radial from-[#c5d9e3]/40 via-transparent to-transparent blur-3xl" />
        <div className="absolute bottom-0 right-1/3 w-[400px] h-[400px] bg-gradient-radial from-[#d0dbe2]/35 via-transparent to-transparent blur-3xl" />
        
        <div className="container-giga relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center max-w-3xl mx-auto"
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-6 text-[#1a1918] tracking-tight">
              探索更多应用可能
            </h2>
            <p className="text-xl text-[#3d3c39] mb-12 font-medium">
              无论您的应用领域如何，我们都能提供专业的IC版图设计支持
            </p>
            <motion.a
              href="/zh/contact"
              className="inline-flex items-center gap-2 px-10 py-4 bg-[#1a1918] text-white rounded-full font-semibold hover:bg-[#2c2b29] transition-all hover:shadow-[0_16px_40px_rgba(0,0,0,0.16)] hover:scale-[1.02] group"
            >
              联系我们
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" strokeWidth={2} />
            </motion.a>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
