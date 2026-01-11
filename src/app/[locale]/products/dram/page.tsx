'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { Database, ArrowRight } from 'lucide-react';

const dramProducts = [
  {
    id: 'ddr3',
    name: 'DDR3 DRAM',
    description: '高性能第三代双倍数据传输率动态随机存取存储器',
    capacity: '512Mb - 8Gb',
    speed: '800MHz - 1866MHz',
    voltage: '1.5V / 1.35V',
    features: [
      '高速数据传输',
      '低功耗设计',
      '稳定可靠',
      '工业级温度范围',
    ],
    applications: ['网络设备', '工业控制', '医疗设备', '服务器'],
  },
  {
    id: 'ddr4',
    name: 'DDR4 DRAM',
    description: '新一代高性能、低功耗DDR4存储器',
    capacity: '2Gb - 16Gb',
    speed: '1600MHz - 3200MHz',
    voltage: '1.2V',
    features: [
      '更高带宽',
      '更低功耗',
      '增强可靠性',
      '支持ECC',
    ],
    applications: ['高性能计算', '数据中心', '边缘计算', '专业设备'],
  },
  {
    id: 'lpddr',
    name: 'LPDDR DRAM',
    description: '低功耗移动设备专用DRAM',
    capacity: '1Gb - 8Gb',
    speed: '1066MHz - 4266MHz',
    voltage: '0.6V - 1.1V',
    features: [
      '超低功耗',
      '高速传输',
      '小型封装',
      '移动优化',
    ],
    applications: ['移动设备', '平板电脑', '物联网', '可穿戴设备'],
  },
];

const dramFeatures = [
  {
    title: '高性能',
    description: '支持高达3200MHz的数据传输速率',
  },
  {
    title: '低功耗',
    description: '优化的功耗管理，延长设备续航',
  },
  {
    title: '高可靠性',
    description: '严格的质量控制和测试流程',
  },
  {
    title: '长期供货',
    description: '稳定的供应链，保证长期供货',
  },
];

export default function DRAMProductsPage() {
  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section - Oura Style */}
      <section className="relative pt-40 pb-32 overflow-hidden bg-gray-50">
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
              Memory
            </motion.div>

            <h1 className="text-5xl md:text-7xl font-light mb-8 leading-[1.05] tracking-tight text-black">
              利基型DRAM
            </h1>

            <p className="text-xl md:text-2xl text-gray-600 mb-12 font-light leading-relaxed max-w-2xl mx-auto">
              高性能动态随机存取存储器，专为关键应用优化
            </p>

            <div className="flex flex-wrap justify-center gap-6 text-sm text-gray-600">
              <div className="flex items-center gap-2">
                <div className="w-1.5 h-1.5 rounded-full bg-black"></div>
                <span>DDR3 / DDR4 / LPDDR</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-1.5 h-1.5 rounded-full bg-black"></div>
                <span>高速传输</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-1.5 h-1.5 rounded-full bg-black"></div>
                <span>低功耗设计</span>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Decorative Element */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-gradient-to-br from-gray-200 via-gray-100 to-transparent rounded-full blur-3xl opacity-30 -z-10" />
      </section>

      {/* DRAM Products - Clean Layout */}
      <section className="py-32">
        <div className="max-w-6xl mx-auto px-6 lg:px-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-light text-black mb-6 tracking-tight">
              产品系列
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto font-light">
              多样化的DRAM产品线，满足不同性能需求
            </p>
          </motion.div>

          <div className="space-y-8">
            {dramProducts.map((product, idx) => (
              <motion.div
                key={product.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="group bg-white border border-gray-200 rounded-2xl p-8 hover:shadow-xl transition-all duration-300"
              >
                <div className="flex justify-between items-start mb-6">
                  <div>
                    <h3 className="text-2xl font-medium text-black mb-2">{product.name}</h3>
                    <p className="text-gray-600 font-light leading-relaxed">{product.description}</p>
                  </div>
                </div>

                <div className="grid md:grid-cols-3 gap-6 mb-6">
                  <div>
                    <span className="text-sm text-gray-500 uppercase tracking-wide">容量</span>
                    <p className="text-lg text-black mt-1">{product.capacity}</p>
                  </div>
                  <div>
                    <span className="text-sm text-gray-500 uppercase tracking-wide">速率</span>
                    <p className="text-lg text-black mt-1">{product.speed}</p>
                  </div>
                  <div>
                    <span className="text-sm text-gray-500 uppercase tracking-wide">电压</span>
                    <p className="text-lg text-black mt-1">{product.voltage}</p>
                  </div>
                </div>

                <div className="mb-6">
                  <h4 className="text-sm text-gray-500 uppercase tracking-wide mb-3">产品特性</h4>
                  <div className="flex flex-wrap gap-2">
                    {product.features.map((feature, featureIdx) => (
                      <span
                        key={featureIdx}
                        className="px-3 py-1 bg-gray-100 text-gray-700 rounded-full text-sm font-light"
                      >
                        {feature}
                      </span>
                    ))}
                  </div>
                </div>

                <div>
                  <h4 className="text-sm text-gray-500 uppercase tracking-wide mb-3">应用领域</h4>
                  <div className="flex flex-wrap gap-2">
                    {product.applications.map((app, appIdx) => (
                      <span
                        key={appIdx}
                        className="px-3 py-1 bg-black text-white rounded-full text-sm font-light"
                      >
                        {app}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section className="py-32 bg-gray-50">
        <div className="max-w-6xl mx-auto px-6 lg:px-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-light text-black mb-6 tracking-tight">
              产品优势
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto font-light">
              专业的DRAM解决方案
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {dramFeatures.map((feature, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="bg-white rounded-2xl p-8 border border-gray-200 text-center"
              >
                <h3 className="text-xl font-medium text-black mb-2">{feature.title}</h3>
                <p className="text-gray-600 font-light">{feature.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-32 bg-black text-white">
        <div className="max-w-4xl mx-auto px-6 lg:px-12 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-5xl font-light mb-6 tracking-tight">
              需要DRAM解决方案？
            </h2>
            <p className="text-xl text-gray-400 mb-12 font-light max-w-2xl mx-auto">
              联系我们的技术团队，获取专业的产品选型和技术支持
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
