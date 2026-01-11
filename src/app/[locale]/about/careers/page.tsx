'use client';

import { motion } from 'framer-motion';
import { Briefcase, TrendingUp, Users, Heart, Sparkles } from 'lucide-react';

export default function CareersPage() {
  const positions = [
    {
      title: 'IC版图设计工程师',
      department: '技术部',
      location: '青岛',
      type: '全职',
      requirements: [
        '微电子、集成电路相关专业本科及以上学历',
        '熟悉Cadence等EDA工具',
        '有Analog/Digital版图设计经验者优先',
        '良好的沟通能力和团队合作精神',
      ],
    },
    {
      title: '高级版图设计工程师',
      department: '技术部',
      location: '青岛',
      type: '全职',
      requirements: [
        '5年以上IC版图设计经验',
        '精通先进制程版图设计',
        '有项目管理经验者优先',
        '能够指导初级工程师',
      ],
    },
    {
      title: 'DRC/LVS验证工程师',
      department: '质量保证部',
      location: '青岛',
      type: '全职',
      requirements: [
        '熟悉DRC/LVS验证流程',
        '精通Calibre等验证工具',
        '细心负责，具有良好的问题分析能力',
        '2年以上相关工作经验',
      ],
    },
  ];

  const benefits = [
    {
      icon: TrendingUp,
      title: '职业发展',
      description: '清晰的职业发展路径和晋升机制',
    },
    {
      icon: Users,
      title: '团队氛围',
      description: '专业友好的团队，共同成长',
    },
    {
      icon: Heart,
      title: '福利待遇',
      description: '具有竞争力的薪酬和完善的福利体系',
    },
    {
      icon: Briefcase,
      title: '培训机会',
      description: '定期技术培训和行业交流机会',
    },
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section - Oura Style */}
      <section className="relative min-h-[600px] flex items-center overflow-hidden">
        {/* Team collaboration background */}
        <div className="absolute inset-0 opacity-28">
          <img 
            src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=1920&h=1080&fit=crop" 
            alt="Team Collaboration"
            className="w-full h-full object-cover"
          />
        </div>
        <div className="absolute inset-0 bg-gradient-to-br from-[#1a1d23]/88 via-[#252932]/88 to-[#2d3440]/88" />
        
        <div className="absolute top-0 right-1/4 w-[600px] h-[600px] bg-gradient-radial from-[#3d4451]/30 via-transparent to-transparent blur-3xl" />
        <div className="absolute bottom-0 left-1/4 w-[500px] h-[500px] bg-gradient-radial from-[#2d3440]/40 via-transparent to-transparent blur-3xl" />
        
        <div className="container-giga relative z-10 py-32">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="max-w-4xl"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.2 }}
              className="inline-flex items-center gap-2 px-6 py-2.5 mb-8 bg-white/10 backdrop-blur-2xl text-white rounded-full text-sm font-semibold border border-white/20"
            >
              <Sparkles className="w-4 h-4" strokeWidth={2} />
              <span>招聘信息</span>
            </motion.div>
            
            <h1 className="text-5xl md:text-7xl font-bold mb-8 text-white leading-tight">
              加入我们
            </h1>
            <p className="text-2xl text-gray-300 leading-relaxed">
              与顶尖团队一起，共创IC设计的未来
            </p>
          </motion.div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="relative py-20">
        <div className="absolute inset-0 bg-gradient-to-b from-[#f5f7fa] via-[#fafbfc] to-[#ffffff]" />
        
        <div className="container-giga relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-4xl md:text-5xl font-bold text-[#1a1d23] mb-4">
              我们提供
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
            {benefits.map((benefit, index) => {
              const Icon = benefit.icon;
              return (
                <motion.div
                  key={benefit.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="group p-8 rounded-3xl bg-white/60 backdrop-blur-xl hover:bg-white/80 hover:shadow-[0_20px_50px_rgba(0,0,0,0.08)] transition-all duration-300 border border-white/40"
                >
                  <div className="w-14 h-14 bg-[#1a1d23]/5 rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform">
                    <Icon className="w-7 h-7 text-[#1a1d23]" strokeWidth={1.5} />
                  </div>
                  <h3 className="text-xl font-bold text-[#1a1d23] mb-3 text-center">
                    {benefit.title}
                  </h3>
                  <p className="text-[#3d3c39] text-center leading-relaxed">{benefit.description}</p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Open Positions */}
      <section className="py-20 bg-white">
        <div className="container-giga">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-4xl md:text-5xl font-bold text-[#1a1d23] mb-4">
              招聘职位
            </h2>
          </motion.div>

          <div className="space-y-6 max-w-4xl mx-auto">
            {positions.map((position, index) => (
              <motion.div
                key={position.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="group p-8 rounded-3xl bg-white/60 backdrop-blur-xl hover:bg-white/80 hover:shadow-[0_20px_50px_rgba(0,0,0,0.08)] transition-all duration-300 border border-white/40"
              >
                <div className="flex flex-wrap items-start justify-between mb-4">
                  <div>
                    <h3 className="text-2xl font-bold text-gray-900 mb-2">
                      {position.title}
                    </h3>
                    <div className="flex flex-wrap gap-3 text-sm text-gray-600">
                      <span className="px-3 py-1 bg-blue-100 text-blue-700 rounded-full">
                        {position.department}
                      </span>
                      <span className="px-3 py-1 bg-green-100 text-green-700 rounded-full">
                        {position.location}
                      </span>
                      <span className="px-3 py-1 bg-purple-100 text-purple-700 rounded-full">
                        {position.type}
                      </span>
                    </div>
                  </div>
                </div>

                <div className="mb-4">
                  <h4 className="font-semibold text-gray-900 mb-2">任职要求：</h4>
                  <ul className="space-y-1 text-gray-600">
                    {position.requirements.map((req, idx) => (
                      <li key={idx} className="flex items-start">
                        <span className="text-blue-600 mr-2">•</span>
                        <span>{req}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <button className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors">
                  申请职位
                </button>
              </motion.div>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mt-12"
          >
            <p className="text-gray-600 mb-4">
              没有找到合适的职位？欢迎投递简历至：
            </p>
            <a
              href="mailto:hr@chenxintech.com"
              className="text-blue-600 font-semibold hover:text-blue-700"
            >
              hr@chenxintech.com
            </a>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
