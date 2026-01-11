'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { Zap, Shield, ArrowRight, ChevronRight } from 'lucide-react';

const flashProducts = [
  {
    id: 'spi-nor',
    category: 'SPI NOR Flash',
    series: [
      {
        name: 'GD25/55全系列',
        description: '车规级SPI NOR Flash荣获ISO 26262 ASIL D功能安全认证证书',
        capacity: '512Kb - 2Gb',
        voltage: '1.65V - 3.6V / 2.3V - 3.6V',
        features: ['高可靠性', 'ISO 26262认证', 'AEC-Q100'],
      },
      {
        name: 'Serial NOR Flash',
        description: '工业级高性能串行NOR闪存',
        capacity: '512Kb - 2Gb',
        voltage: '2.7V - 3.6V',
        features: ['高速读写', '低功耗', '宽温范围'],
      },
      {
        name: 'Octal NOR Flash',
        description: '八通道高性能NOR闪存',
        capacity: '128Mb - 1Gb',
        voltage: '1.8V / 3.3V',
        features: ['DTR模式', '400MHz', 'XIP支持'],
      },
    ],
  },
  {
    id: 'spi-nand',
    category: 'SPI NAND Flash',
    series: [
      {
        name: 'GD5F系列',
        description: '高性能SPI NAND Flash',
        capacity: '128Mb - 4Gb',
        voltage: '1.8V / 3.3V',
        features: ['高密度', 'ECC校验', '低成本'],
      },
    ],
  },
  {
    id: 'automotive',
    category: '车规级Flash',
    series: [
      {
        name: '车规级 SPI NOR Flash',
        description: 'AEC-Q100认证车规级闪存',
        capacity: '512Kb - 2Gb',
        voltage: '1.65V - 3.6V',
        features: ['AEC-Q100', 'ISO 26262', '宽温范围 -40°C ~ 125°C'],
      },
      {
        name: '车规级 SPI NAND Flash',
        description: '车用高密度NAND闪存',
        capacity: '1Gb - 4Gb',
        voltage: '1.8V / 3.3V',
        features: ['AEC-Q100', 'ECC校验', '长期供货'],
      },
    ],
  },
];

const applicationAreas = [
  {
    name: '汽车电子',
    applications: ['ADAS', '仪表盘', '车载娱乐', '车身控制'],
  },
  {
    name: '工业控制',
    applications: ['PLC', '工业机器人', '变频器', '人机界面'],
  },
  {
    name: '消费电子',
    applications: ['智能家居', '可穿戴设备', '音频设备', '游戏机'],
  },
  {
    name: '网络通信',
    applications: ['路由器', '交换机', '5G基站', 'IoT网关'],
  },
];

export default function FlashProductsPage() {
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
              Flash Memory
            </motion.div>

            <h1 className="text-5xl md:text-7xl font-light mb-8 leading-[1.05] tracking-tight text-black">
              闪存 (Flash)
            </h1>

            <p className="text-xl md:text-2xl text-gray-600 mb-12 font-light leading-relaxed max-w-2xl mx-auto">
              全球领先的Flash存储解决方案，累计出货超270亿颗
            </p>

            <div className="flex flex-wrap justify-center gap-6 text-sm text-gray-600">
              <div className="flex items-center gap-2">
                <div className="w-1.5 h-1.5 rounded-full bg-black"></div>
                <span>ISO 26262 ASIL D 认证</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-1.5 h-1.5 rounded-full bg-black"></div>
                <span>车规级 AEC-Q100</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-1.5 h-1.5 rounded-full bg-black"></div>
                <span>宽温范围 -40°C ~ 125°C</span>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Decorative Element */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-gradient-to-br from-gray-200 via-gray-100 to-transparent rounded-full blur-3xl opacity-30 -z-10" />
      </section>

      {/* Product Categories - Clean Sections */}
      <section className="py-32">
        <div className="max-w-6xl mx-auto px-6 lg:px-12">
          {flashProducts.map((category, idx) => (
            <motion.div
              key={category.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="mb-24 last:mb-0"
            >
              <h2 className="text-3xl md:text-4xl font-light text-black mb-12 pb-6 border-b border-gray-200">
                {category.category}
              </h2>

              <div className="space-y-8">
                {category.series.map((product, productIdx) => (
                  <motion.div
                    key={productIdx}
                    initial={{ opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: productIdx * 0.1 }}
                    className="group bg-white border border-gray-200 rounded-2xl p-8 hover:shadow-xl transition-all duration-300"
                  >
                    <div className="flex justify-between items-start mb-4">
                      <div>
                        <h3 className="text-2xl font-medium text-black mb-2">{product.name}</h3>
                        <p className="text-gray-600 font-light leading-relaxed">{product.description}</p>
                      </div>
                    </div>

                    <div className="grid md:grid-cols-2 gap-6 mt-6">
                      {product.capacity && (
                        <div>
                          <span className="text-sm text-gray-500 uppercase tracking-wide">容量范围</span>
                          <p className="text-lg text-black mt-1">{product.capacity}</p>
                        </div>
                      )}
                      {product.voltage && (
                        <div>
                          <span className="text-sm text-gray-500 uppercase tracking-wide">工作电压</span>
                          <p className="text-lg text-black mt-1">{product.voltage}</p>
                        </div>
                      )}
                    </div>

                    <div className="flex flex-wrap gap-2 mt-6">
                      {product.features.map((feature, featureIdx) => (
                        <span
                          key={featureIdx}
                          className="px-3 py-1 bg-gray-100 text-gray-700 rounded-full text-sm font-light"
                        >
                          {feature}
                        </span>
                      ))}
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Applications - Minimalist Grid */}
      <section className="py-32 bg-gray-50">
        <div className="max-w-6xl mx-auto px-6 lg:px-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-light text-black mb-6 tracking-tight">
              应用领域
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto font-light">
              广泛应用于多个行业领域
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-8">
            {applicationAreas.map((area, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="bg-white rounded-2xl p-8 border border-gray-200"
              >
                <h3 className="text-2xl font-medium text-black mb-4">{area.name}</h3>
                <div className="flex flex-wrap gap-2">
                  {area.applications.map((app, appIdx) => (
                    <span
                      key={appIdx}
                      className="px-3 py-1 bg-gray-100 text-gray-700 rounded-full text-sm font-light"
                    >
                      {app}
                    </span>
                  ))}
                </div>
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
              寻找合适的Flash解决方案？
            </h2>
            <p className="text-xl text-gray-400 mb-12 font-light max-w-2xl mx-auto">
              联系我们的技术团队，获取专业的产品咨询和技术支持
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
