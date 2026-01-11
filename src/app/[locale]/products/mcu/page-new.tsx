'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { Cpu, ArrowRight, ChevronRight } from 'lucide-react';

const mcuSeries = [
  {
    id: 'gd32c2',
    name: 'GD32C231系列MCU',
    core: 'ARM Cortex-M23',
    frequency: '高达72MHz',
    flash: '16KB - 64KB',
    ram: '6KB - 20KB',
    features: [
      '基于ARM Cortex-M23内核',
      '高性能低功耗',
      '丰富的外设接口',
      '支持多种通信协议',
    ],
    applications: ['工业控制', '消费电子', '智能家居', 'IoT设备'],
  },
  {
    id: 'gd32a7',
    name: 'GD32A7系列',
    core: 'ARM Cortex-M33',
    frequency: '高达200MHz',
    flash: '128KB - 1MB',
    ram: '64KB - 384KB',
    features: [
      'AEC-Q100认证',
      '车规级温度范围',
      'ISO 26262 ASIL D',
      'CAN-FD支持',
    ],
    applications: ['车载仪表', '车身控制', 'ADAS', '动力系统'],
  },
  {
    id: 'gd32f',
    name: 'GD32F系列',
    core: 'ARM Cortex-M4',
    frequency: '高达120MHz',
    flash: '64KB - 3MB',
    ram: '16KB - 512KB',
    features: [
      'DSP指令集',
      'FPU浮点运算单元',
      '高性能外设',
      '低功耗模式',
    ],
    applications: ['电机控制', '数字电源', '工业自动化', '医疗设备'],
  },
  {
    id: 'gd32e',
    name: 'GD32E系列',
    core: 'ARM Cortex-M4',
    frequency: '高达180MHz',
    flash: '256KB - 3MB',
    ram: '32KB - 512KB',
    features: [
      '高主频性能',
      '以太网MAC',
      'USB OTG',
      'SDIO接口',
    ],
    applications: ['网络通信', '工控HMI', '数据采集', '边缘计算'],
  },
  {
    id: 'gd32w',
    name: 'GD32W系列',
    core: 'ARM Cortex-M33 + RISC-V',
    frequency: '高达200MHz',
    flash: '1MB - 2MB',
    ram: '384KB',
    features: [
      '集成Wi-Fi 6',
      '低功耗蓝牙5.3',
      '安全启动',
      'TrustZone',
    ],
    applications: ['智能家居', 'IoT网关', '可穿戴设备', '智能照明'],
  },
];

const ecosystemFeatures = [
  {
    title: '超过63个系列',
    description: '700+款型号选择',
  },
  {
    title: '累计出货超20亿颗',
    description: '全球客户信赖之选',
  },
  {
    title: '完善的开发生态',
    description: 'IDE、调试器、示例代码',
  },
  {
    title: '长期供货保证',
    description: '10年以上产品生命周期',
  },
];

export default function MCUProductsPage() {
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
              Microcontroller
            </motion.div>

            <h1 className="text-5xl md:text-7xl font-light mb-8 leading-[1.05] tracking-tight text-black">
              32位微控制器 (MCU)
            </h1>

            <p className="text-xl md:text-2xl text-gray-600 mb-12 font-light leading-relaxed max-w-2xl mx-auto">
              基于ARM Cortex-M系列的高性能微控制器，累计出货超20亿颗
            </p>

            <div className="flex flex-wrap justify-center gap-6 text-sm text-gray-600">
              <div className="flex items-center gap-2">
                <div className="w-1.5 h-1.5 rounded-full bg-black"></div>
                <span>超过63个系列</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-1.5 h-1.5 rounded-full bg-black"></div>
                <span>700+ 款型号</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-1.5 h-1.5 rounded-full bg-black"></div>
                <span>完整开发生态</span>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Decorative Element */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-gradient-to-br from-gray-200 via-gray-100 to-transparent rounded-full blur-3xl opacity-30 -z-10" />
      </section>

      {/* MCU Series - Clean Layout */}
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
              多样化的MCU产品线，满足不同应用需求
            </p>
          </motion.div>

          <div className="space-y-8">
            {mcuSeries.map((series, idx) => (
              <motion.div
                key={series.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="group bg-white border border-gray-200 rounded-2xl p-8 hover:shadow-xl transition-all duration-300"
              >
                <div className="flex justify-between items-start mb-6">
                  <div>
                    <h3 className="text-2xl font-medium text-black mb-2">{series.name}</h3>
                    <div className="flex flex-wrap gap-4 text-sm text-gray-600">
                      <span>{series.core}</span>
                      <span>•</span>
                      <span>{series.frequency}</span>
                    </div>
                  </div>
                </div>

                <div className="grid md:grid-cols-3 gap-6 mb-6">
                  <div>
                    <span className="text-sm text-gray-500 uppercase tracking-wide">Flash</span>
                    <p className="text-lg text-black mt-1">{series.flash}</p>
                  </div>
                  <div>
                    <span className="text-sm text-gray-500 uppercase tracking-wide">RAM</span>
                    <p className="text-lg text-black mt-1">{series.ram}</p>
                  </div>
                  <div>
                    <span className="text-sm text-gray-500 uppercase tracking-wide">主频</span>
                    <p className="text-lg text-black mt-1">{series.frequency}</p>
                  </div>
                </div>

                <div className="mb-6">
                  <h4 className="text-sm text-gray-500 uppercase tracking-wide mb-3">产品特性</h4>
                  <div className="flex flex-wrap gap-2">
                    {series.features.map((feature, featureIdx) => (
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
                    {series.applications.map((app, appIdx) => (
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

      {/* Ecosystem Features - Grid Layout */}
      <section className="py-32 bg-gray-50">
        <div className="max-w-6xl mx-auto px-6 lg:px-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-light text-black mb-6 tracking-tight">
              产品生态
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto font-light">
              完整的开发工具链和技术支持
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {ecosystemFeatures.map((feature, idx) => (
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
              需要MCU解决方案？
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
