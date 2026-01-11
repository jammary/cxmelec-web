'use client';

import { motion } from 'framer-motion';
import { useTranslations } from 'next-intl';
import { useState } from 'react';
import { 
  Cpu, 
  Box, 
  Wrench,
  Truck,
  BadgeCheck,
  ArrowRight,
  FlaskConical,
  Database,
  Server,
  Globe
} from 'lucide-react';

// IC版图设计服务
const services = [
  {
    id: 'analog',
    title: 'Analog 版图设计',
    description: '模拟电路版图设计，包括高精度、低噪声设计',
    icon: FlaskConical
  },
  {
    id: 'digital',
    title: 'Digital 版图设计',
    titleEn: 'Digital Layout Design',
    description: '数字电路版图设计，标准单元布局优化',
    icon: Cpu
  },
  {
    id: 'mixed',
    title: 'Mixed Mode 版图设计',
    description: '混合信号电路版图设计',
    icon: Box
  },
  {
    id: 'memory',
    title: 'Memory 版图设计',
    description: 'SRAM、DRAM等存储器版图设计',
    icon: Database
  },
  {
    id: 'io',
    title: 'IO 版图设计',
    description: '输入输出接口电路版图设计',
    icon: Server
  },
  {
    id: 'library',
    title: 'Standard Library',
    description: '标准单元库设计与优化',
    icon: Wrench
  }
];

// 支持的制程工艺
const processNodes = [
  '10nm', '14nm', '16nm', '20nm', '28nm', '40nm', 
  '65nm', '90nm', '110nm', '130nm', '180nm', '350nm'
];

// 合作晶圆厂
const foundries = [
  { name: 'TSMC', logo: '台积电' },
  { name: 'UMC', logo: '联电' },
  { name: 'SMIC', logo: '中芯国际' },
  { name: 'GlobalFoundries', logo: 'GF' },
  { name: 'Samsung', logo: '三星' },
  { name: 'XFAB', logo: 'XFAB' },
  { name: 'IBM', logo: 'IBM' },
  { name: 'NEC', logo: 'NEC' },
  { name: 'FUJITSU', logo: '富士通' },
  { name: 'TOSHIBA', logo: '东芝' },
  { name: 'SILTERRA', logo: 'SILTERRA' }
];

// 成功案例
const successCases = [
  {
    id: 'case1',
    title: '高性能MCU芯片',
    process: 'TSMC 40nm',
    description: '完成32位MCU核心版图设计，包含CPU、存储器、外设接口',
    metrics: ['版图面积优化25%', '时序余量提升15%']
  },
  {
    id: 'case2',
    title: '车载以太网PHY',
    process: 'UMC 65nm',
    description: '汽车级以太网物理层芯片版图设计，通过AEC-Q100认证',
    metrics: ['首次流片成功', 'DRC/LVS零错误']
  },
  {
    id: 'case3',
    title: '低功耗IoT芯片',
    process: 'SMIC 55nm',
    description: '物联网专用低功耗芯片，优化版图以实现超低静态功耗',
    metrics: ['功耗降低40%', '良率达98%']
  }
];

// 开发流程
const processSteps = [
  { id: 1, title: '需求分析', description: '理解电路功能与性能要求' },
  { id: 2, title: '版图规划', description: '制定版图结构与布局方案' },
  { id: 3, title: '单元设计', description: '设计关键电路单元版图' },
  { id: 4, title: '布局布线', description: '完成芯片整体布局与互连' },
  { id: 5, title: 'DRC检查', description: '设计规则检查确保工艺兼容' },
  { id: 6, title: 'LVS验证', description: '版图与原理图一致性验证' },
  { id: 7, title: '参数提取', description: '提取寄生参数进行仿真' },
  { id: 8, title: '交付流片', description: '输出GDSII文件交付FAB' }
];

export default function ChipsPage() {
  const t = useTranslations();
  const [activeTab, setActiveTab] = useState('design');

  return (
    <main className="min-h-screen pt-16">
      {/* Hero Section */}
      <section className="relative min-h-[80vh] flex items-center justify-center overflow-hidden bg-gradient-to-br from-blue-50 via-white to-gray-50">
        <div className="relative z-10 max-w-6xl mx-auto px-4 py-32">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -40 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
            >
              <h1 className="text-5xl md:text-6xl font-bold text-gray-900 leading-tight mb-6">
                IC版图设计服务
              </h1>
              <p className="text-xl text-gray-600 leading-relaxed mb-8">
                专业的IC版图设计团队，丰富的项目经验，支持多种制程与晶圆厂，为您提供高质量的版图设计服务
              </p>
              <motion.a
                href="/zh/contact"
                className="inline-flex items-center gap-2 px-8 py-4 bg-blue-600 text-white rounded-lg text-lg font-medium hover:bg-blue-700 transition-colors shadow-lg"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                联系我们
                <ArrowRight className="w-5 h-5" />
              </motion.a>
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, x: 40 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="relative"
            >
              <div className="relative w-full aspect-square max-w-md mx-auto">
                <div className="absolute inset-0 bg-blue-100 rounded-3xl rotate-6"></div>
                <div className="absolute inset-0 bg-blue-200 rounded-3xl -rotate-3"></div>
                <div className="relative bg-white rounded-3xl p-8 shadow-2xl">
                  <Cpu className="w-full h-full text-blue-600" />
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div 
            className="text-center mb-16"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              专业设计服务
            </h2>
            <p className="text-xl text-gray-600">
              覆盖Analog/Digital/Mixed Mode/Memory/IO/Standard Library等领域
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <motion.div
                key={service.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="group relative bg-gradient-to-br from-blue-50 to-white border border-blue-100 rounded-2xl p-8 hover:shadow-xl transition-all duration-300"
              >
                <div className="w-14 h-14 rounded-xl bg-blue-600 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                  <service.icon className="w-7 h-7 text-white" />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-3">{service.title}</h3>
                <p className="text-gray-600">{service.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Process Nodes Section */}
      <section className="py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div 
            className="text-center mb-16"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              支持制程工艺
            </h2>
            <p className="text-xl text-gray-600">
              从10nm到350nm全制程覆盖
            </p>
          </motion.div>

          <motion.div 
            className="flex flex-wrap justify-center gap-4"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
          >
            {processNodes.map((node, index) => (
              <motion.div
                key={node}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.05 }}
                className="px-6 py-3 bg-white border-2 border-blue-200 rounded-full text-gray-900 font-semibold hover:bg-blue-50 hover:border-blue-400 transition-all"
              >
                {node}
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Foundries Section */}
      <section className="py-24 bg-gradient-to-b from-gray-900 to-gray-800 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div 
            className="text-center mb-16"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl font-bold mb-4">
              合作晶圆厂
            </h2>
            <p className="text-xl text-gray-300">
              与全球领先晶圆厂建立长期合作关系
            </p>
          </motion.div>

          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-6">
            {foundries.map((foundry, index) => (
              <motion.div
                key={foundry.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.05 }}
                className="bg-white/10 backdrop-blur-sm border border-white/20 rounded-xl p-6 text-center hover:bg-white/20 transition-all"
              >
                <div className="text-2xl font-bold text-white mb-2">{foundry.logo}</div>
                <div className="text-sm text-gray-300">{foundry.name}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Process Steps Section */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div 
            className="text-center mb-16"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              设计流程
            </h2>
            <p className="text-xl text-gray-600">
              标准化的设计流程，确保项目质量与交付时间
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {processSteps.map((step, index) => (
              <motion.div
                key={step.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="relative"
              >
                <div className="bg-gradient-to-br from-blue-50 to-white border border-blue-100 rounded-2xl p-6 hover:shadow-lg transition-all">
                  <div className="w-12 h-12 bg-blue-600 text-white rounded-xl flex items-center justify-center text-xl font-bold mb-4">
                    {step.id}
                  </div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">{step.title}</h3>
                  <p className="text-gray-600 text-sm">{step.description}</p>
                </div>
                {index < processSteps.length - 1 && (
                  <div className="hidden lg:block absolute top-1/2 -right-3 w-6 h-0.5 bg-blue-200"></div>
                )}
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Success Cases Section */}
      <section className="py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div 
            className="text-center mb-16"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              成功案例
            </h2>
            <p className="text-xl text-gray-600">
              累计交付超过2800颗IC版图设计
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            {successCases.map((caseItem, index) => (
              <motion.div
                key={caseItem.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-white border border-gray-200 rounded-2xl p-8 hover:shadow-xl transition-all"
              >
                <span className="inline-block px-4 py-1.5 bg-blue-600 text-white rounded-full text-sm font-medium mb-6">
                  {caseItem.process}
                </span>
                <h3 className="text-2xl font-semibold text-gray-900 mb-4">{caseItem.title}</h3>
                <p className="text-gray-600 mb-6">{caseItem.description}</p>
                <div className="space-y-3">
                  {caseItem.metrics.map((metric, i) => (
                    <div key={i} className="flex items-center gap-2">
                      <BadgeCheck className="w-5 h-5 text-blue-600" />
                      <span className="text-gray-700 font-medium">{metric}</span>
                    </div>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-gradient-to-br from-blue-600 to-blue-700 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              开启您的IC版图设计项目
            </h2>
            <p className="text-xl mb-12 text-blue-50">
              90+专业工程师团队，3年以上项目经验，为您提供专业的版图设计服务
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <motion.a
                href="/zh/contact"
                className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-white text-blue-600 rounded-lg text-lg font-semibold hover:bg-blue-50 transition-colors shadow-lg"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                联系我们
                <ArrowRight className="w-5 h-5" />
              </motion.a>
              <motion.a
                href="tel:+86-532-xxxx-xxxx"
                className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-white/10 backdrop-blur-sm text-white rounded-lg text-lg font-semibold hover:bg-white/20 transition-colors border-2 border-white"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                电话咨询
              </motion.a>
            </div>
          </motion.div>
        </div>
      </section>
    </main>
  );
}
