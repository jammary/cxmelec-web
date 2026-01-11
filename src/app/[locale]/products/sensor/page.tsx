'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { Waves, ArrowRight } from 'lucide-react';

const sensorProducts = [
  {
    id: 'temperature',
    name: '温度传感器',
    description: '高精度数字温度传感器，适用于各种环境监测应用',
    range: '-40°C ~ +125°C',
    accuracy: '±0.5°C',
    interface: 'I2C / SPI',
    features: [
      '高精度测量',
      '低功耗',
      '快速响应',
      '数字输出',
    ],
    applications: ['智能家居', '工业监控', '医疗设备', '消费电子'],
  },
  {
    id: 'pressure',
    name: '压力传感器',
    description: '精密数字压力传感器，提供可靠的压力测量',
    range: '30kPa ~ 110kPa',
    accuracy: '±1Pa',
    interface: 'I2C / SPI',
    features: [
      '高灵敏度',
      '宽测量范围',
      '温度补偿',
      '低噪声',
    ],
    applications: ['气象监测', '高度计', '物联网', '可穿戴设备'],
  },
  {
    id: 'humidity',
    name: '湿度传感器',
    description: '高性能数字湿度传感器，准确测量环境湿度',
    range: '0% ~ 100% RH',
    accuracy: '±2% RH',
    interface: 'I2C',
    features: [
      '快速响应',
      '长期稳定性',
      '低功耗',
      '温湿度一体',
    ],
    applications: ['环境监测', '智能农业', 'HVAC系统', '气象站'],
  },
  {
    id: 'motion',
    name: '运动传感器',
    description: '六轴/九轴IMU传感器，精确捕捉运动数据',
    range: '±2g ~ ±16g / ±250dps ~ ±2000dps',
    accuracy: '高精度运动追踪',
    interface: 'I2C / SPI',
    features: [
      '多轴检测',
      '低功耗',
      '姿态融合',
      '可编程',
    ],
    applications: ['可穿戴设备', '无人机', '机器人', '游戏控制器'],
  },
];

const sensorFeatures = [
  {
    title: '高精度',
    description: '业界领先的测量精度',
  },
  {
    title: '低功耗',
    description: '优化的功耗管理设计',
  },
  {
    title: '数字接口',
    description: '支持I2C、SPI等标准接口',
  },
  {
    title: '易于集成',
    description: '完整的软件支持和参考设计',
  },
];

export default function SensorProductsPage() {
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
              Sensors
            </motion.div>

            <h1 className="text-5xl md:text-7xl font-light mb-8 leading-[1.05] tracking-tight text-black">
              传感器
            </h1>

            <p className="text-xl md:text-2xl text-gray-600 mb-12 font-light leading-relaxed max-w-2xl mx-auto">
              高精度智能传感器解决方案，感知世界的每一个变化
            </p>

            <div className="flex flex-wrap justify-center gap-6 text-sm text-gray-600">
              <div className="flex items-center gap-2">
                <div className="w-1.5 h-1.5 rounded-full bg-black"></div>
                <span>高精度测量</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-1.5 h-1.5 rounded-full bg-black"></div>
                <span>低功耗设计</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-1.5 h-1.5 rounded-full bg-black"></div>
                <span>数字接口</span>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Decorative Element */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-gradient-to-br from-gray-200 via-gray-100 to-transparent rounded-full blur-3xl opacity-30 -z-10" />
      </section>

      {/* Sensor Products - Clean Layout */}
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
              多样化的传感器产品线，满足不同检测需求
            </p>
          </motion.div>

          <div className="space-y-8">
            {sensorProducts.map((product, idx) => (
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
                    <span className="text-sm text-gray-500 uppercase tracking-wide">测量范围</span>
                    <p className="text-lg text-black mt-1">{product.range}</p>
                  </div>
                  <div>
                    <span className="text-sm text-gray-500 uppercase tracking-wide">精度</span>
                    <p className="text-lg text-black mt-1">{product.accuracy}</p>
                  </div>
                  <div>
                    <span className="text-sm text-gray-500 uppercase tracking-wide">接口</span>
                    <p className="text-lg text-black mt-1">{product.interface}</p>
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
              专业的传感器解决方案
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {sensorFeatures.map((feature, idx) => (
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
              需要传感器解决方案？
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
