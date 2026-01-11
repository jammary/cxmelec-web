'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { 
  Cpu, 
  Award, 
  Users,
  Zap,
  CheckCircle,
  ArrowRight,
  Shield,
  Globe2,
  TrendingUp
} from 'lucide-react';

export default function HomePage() {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative min-h-[85vh] flex items-center justify-center overflow-hidden bg-gradient-to-br from-blue-600 via-blue-700 to-slate-900">
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxwYXRoIGQ9Ik0zNiAxOGMzLjMxNCAwIDYgMi42ODYgNiA2cy0yLjY4NiA2LTYgNi02LTIuNjg2LTYtNiAyLjY4Ni02IDYtNiIgc3Ryb2tlPSIjZmZmIiBzdHJva2Utb3BhY2l0eT0iLjA1IiBzdHJva2Utd2lkdGg9IjIiLz48L2c+PC9zdmc+')] opacity-10"></div>
        
        <div className="container-giga relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center text-white max-w-5xl mx-auto"
          >
            <motion.h1 
              className="text-5xl md:text-7xl font-bold mb-6 tracking-tight"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.8 }}
            >
              安徽晨芯科技
            </motion.h1>
            
            <motion.p 
              className="text-xl md:text-2xl mb-4 text-blue-50 font-medium"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.4, duration: 0.8 }}
            >
              专注 ASIC 设计 · 一站式 Turnkey 芯片解决方案
            </motion.p>
            
            <motion.p 
              className="text-base md:text-lg mb-12 text-blue-100 max-w-3xl mx-auto leading-relaxed"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.6, duration: 0.8 }}
            >
              从规格定义到芯片交付的完整设计链路<br className="hidden md:block" />
              覆盖 Spec、FPGA、算法验证到流片、封装与测试
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.8, duration: 0.6 }}
              className="flex flex-col sm:flex-row gap-4 justify-center"
            >
              <Link href="/zh/chips">
                <button className="group px-8 py-4 bg-white text-blue-600 font-semibold rounded-xl hover:shadow-2xl transition-all flex items-center justify-center gap-2">
                  查看服务能力
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </button>
              </Link>
              <Link href="/zh/contact">
                <button className="px-8 py-4 bg-blue-600/20 backdrop-blur-sm border-2 border-white/30 text-white font-semibold rounded-xl hover:bg-blue-600/30 transition-all">
                  联系我们
                </button>
              </Link>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Core Capabilities */}
      <section className="py-20 bg-white">
        <div className="container-giga">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              核心指标
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              以工程可靠性和交付确定性为核心
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { number: '90+', label: '设计工程师', icon: Users, color: 'blue' },
              { number: '2800+', label: 'Tape-out 交付', icon: Cpu, color: 'green' },
              { number: '10+', label: '工艺节点覆盖', icon: Award, color: 'purple' },
              { number: '98%+', label: '首次流片成功率', icon: Zap, color: 'orange' },
            ].map((item, index) => {
              const Icon = item.icon;
              const colorClasses = {
                blue: 'from-blue-500 to-blue-600',
                green: 'from-green-500 to-green-600',
                purple: 'from-purple-500 to-purple-600',
                orange: 'from-orange-500 to-orange-600',
              };

              return (
                <motion.div
                  key={item.label}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="text-center p-8 bg-gray-50 rounded-2xl hover:shadow-xl transition-all group"
                >
                  <div className={`w-16 h-16 mx-auto mb-6 rounded-xl bg-gradient-to-br ${colorClasses[item.color as keyof typeof colorClasses]} flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform`}>
                    <Icon className="w-8 h-8 text-white" />
                  </div>
                  <div className="text-4xl font-bold text-gray-900 mb-2">
                    {item.number}
                  </div>
                  <div className="text-gray-600 font-medium">
                    {item.label}
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Service Models */}
      <section className="py-20 bg-gray-50">
        <div className="container-giga">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              服务模式
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              平台化 · 定制化 · 产品化
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {[
              {
                title: '平台化设计',
                description: '基于成熟架构与验证过的平台模块，快速响应需求，缩短开发周期',
                icon: Shield,
              },
              {
                title: '定制化 ASIC',
                description: '面向特定应用场景深度定制，在性能、功耗、面积和成本之间实现最优平衡',
                icon: TrendingUp,
              },
              {
                title: '产品化方案',
                description: '围绕典型应用场景打造可复用、可量产的芯片产品，支持快速导入市场',
                icon: Globe2,
              },
            ].map((service, index) => {
              const Icon = service.icon;
              return (
                <motion.div
                  key={service.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="bg-white p-8 rounded-2xl border-2 border-gray-100 hover:border-blue-300 hover:shadow-xl transition-all"
                >
                  <div className="w-14 h-14 bg-blue-50 rounded-xl flex items-center justify-center mb-6">
                    <Icon className="w-7 h-7 text-blue-600" />
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-3">
                    {service.title}
                  </h3>
                  <p className="text-gray-600 leading-relaxed">
                    {service.description}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Engineering Philosophy */}
      <section className="py-20 bg-slate-900 text-white">
        <div className="container-giga">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              工程理念
            </h2>
            <p className="text-xl text-gray-300 max-w-2xl mx-auto">
              坚持工程逻辑驱动设计，而非概念堆叠
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">
            {[
              { text: '以规格清晰为起点', icon: CheckCircle },
              { text: '以验证充分为底线', icon: CheckCircle },
              { text: '以物理实现可控为核心', icon: CheckCircle },
              { text: '以量产成功为最终目标', icon: CheckCircle },
            ].map((item, index) => (
              <motion.div
                key={item.text}
                initial={{ opacity: 0, x: index % 2 === 0 ? -20 : 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="flex items-center gap-4 p-6 bg-slate-800/50 rounded-xl border border-slate-700"
              >
                <CheckCircle className="w-6 h-6 text-green-400 flex-shrink-0" />
                <span className="text-lg font-medium">{item.text}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-br from-blue-600 to-blue-800 text-white">
        <div className="container-giga">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center max-w-3xl mx-auto"
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-6">
              长期可信赖的芯片设计合作伙伴
            </h2>
            <p className="text-xl text-blue-100 mb-8">
              无论是初创团队首次芯片落地，系统厂商 ASIC 替代，还是成熟产品降本升级
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/zh/contact">
                <button className="px-8 py-4 bg-white text-blue-600 rounded-xl font-semibold hover:shadow-2xl transition-all">
                  开始咨询
                </button>
              </Link>
              <Link href="/zh/about/company">
                <button className="px-8 py-4 bg-blue-700 text-white rounded-xl font-semibold border-2 border-blue-500 hover:bg-blue-600 transition-all">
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
