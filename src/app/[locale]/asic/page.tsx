'use client';

import { motion } from 'framer-motion';
import { BookOpen, Video, FileText, Download, Sparkles, ArrowRight, ArrowUpRight } from 'lucide-react';
import Link from 'next/link';

export default function TechPage() {
  return (
    <div className="min-h-screen">
      {/* Hero Section - Split Layout */}
      <section className="relative pt-32 pb-24 overflow-hidden bg-gradient-to-br from-[#d4dfe5] via-[#dce3e6] to-[#e3e5e3]">
        <div className="container-giga relative z-10">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            {/* Left - Content */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              className="px-8"
            >
              {/* <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.2 }}
                className="inline-flex items-center gap-2 px-6 py-2.5 mb-8 bg-white/70 backdrop-blur-2xl text-[#2c2b29] rounded-full text-sm font-semibold shadow-lg border border-white/40"
              >
                <Sparkles className="w-4 h-4 text-[#3d3c39]" strokeWidth={2} />
                <span>ASIC设计</span>
              </motion.div> */}

              <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold mb-6 leading-[1.1] tracking-tight text-[#1a1918]">
                ASIC设计
              </h1>

              <p className="text-xl md:text-2xl text-[#3d3c39] mb-6 font-medium leading-relaxed">
               ASIC 芯片设计与交付专家
              </p>

              <p className="text-lg text-[#5a5856] mb-8 leading-relaxed">
                  ASIC设计服务业发轫于90年代的代工潮，并随半导体产业链的细分进入了高速增长期。步入21世纪，行业初现百家争鸣之势，但摩尔定律的持续演进加速了洗牌进程。历经大浪淘沙，当下的市场格局已向头部及特色化转型：幸存者或凭借深厚的IP储备构筑护城河，或紧贴代工厂生态锁定产能，或深耕大客户定制化需求。唯有具备独特竞争优势的企业，方能在今日的芯片战场立足
              </p>

              {/* <div className="flex flex-col sm:flex-row gap-4">
                <Link
                  href="/zh/contact"
                  className="inline-flex items-center gap-2 px-8 py-4 bg-[#1a1918] text-white rounded-full font-semibold hover:bg-[#2c2b29] transition-all hover:shadow-xl hover:scale-[1.02] group"
                >
                  获取资源
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" strokeWidth={2} />
                </Link>
              </div> */}
            </motion.div>

            {/* Right - Image */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="relative"
            >
              <div className="relative rounded-3xl overflow-hidden shadow-2xl">
                <img 
                  src="https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=1200&h=800&fit=crop" 
                  alt="Technical Resources"
                  className="w-full h-auto object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-tr from-[#1a1918]/10 to-transparent" />
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Resources Section - Oura Ring Style */}
      <section className="py-24 bg-white">
        <div className="container-giga">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-20"
          >
            <h2 className="text-4xl md:text-5xl font-bold text-[#1a1918] mb-6 tracking-tight">
              全方位的技术支持与资料
            </h2>
          </motion.div>

          {/* Resource Items - Alternating Layout */}
          <div className="space-y-32">
            {/* Technical Documentation */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="grid lg:grid-cols-2 gap-16 items-center"
            >
              <div className="relative rounded-[2.5rem] overflow-hidden shadow-2xl">
                <img 
                  src="https://images.unsplash.com/photo-1456324504439-367cee3b3c32?w=1200&h=800&fit=crop" 
                  alt="Technical Documentation"
                  className="w-full h-[500px] object-cover"
                />
              </div>
              
              <div className="lg:pl-8">
                <h3 className="text-4xl md:text-5xl font-normal text-[#1a1918] mb-8 leading-tight">
                  技术文档
                </h3>
                <p className="text-lg md:text-xl text-[#5a5856] leading-relaxed mb-8">
                  详细的设计规范、流程指南和最佳实践文档，涵盖从前端设计到后端实现的完整技术栈。我们的文档库包含数百份精心编写的技术指南，帮助您快速掌握核心知识，提升开发效率。
                </p>
                <div className="space-y-4 text-[#5a5856]">
                  <div className="flex items-start gap-3">
                    <div className="w-1.5 h-1.5 bg-[#1a1918] rounded-full mt-2.5 flex-shrink-0"></div>
                    <span className="text-lg">完整的设计规范和开发标准</span>
                  </div>
                  <div className="flex items-start gap-3">
                    <div className="w-1.5 h-1.5 bg-[#1a1918] rounded-full mt-2.5 flex-shrink-0"></div>
                    <span className="text-lg">详细的API文档和集成指南</span>
                  </div>
                  <div className="flex items-start gap-3">
                    <div className="w-1.5 h-1.5 bg-[#1a1918] rounded-full mt-2.5 flex-shrink-0"></div>
                    <span className="text-lg">最佳实践和案例分析</span>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Training Videos */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="grid lg:grid-cols-2 gap-16 items-center"
            >
              <div className="lg:pr-8 order-2 lg:order-1">
                <h3 className="text-4xl md:text-5xl font-normal text-[#1a1918] mb-8 leading-tight">
                  培训视频
                </h3>
                <p className="text-lg md:text-xl text-[#5a5856] leading-relaxed mb-8">
                  专业的在线培训课程和技术讲座视频，由资深工程师倾力打造。涵盖基础入门到高级进阶的全方位内容，通过实战案例和项目演练，让您快速提升技术能力。
                </p>
                <div className="space-y-4 text-[#5a5856]">
                  <div className="flex items-start gap-3">
                    <div className="w-1.5 h-1.5 bg-[#1a1918] rounded-full mt-2.5 flex-shrink-0"></div>
                    <span className="text-lg">系统化的技术培训课程</span>
                  </div>
                  <div className="flex items-start gap-3">
                    <div className="w-1.5 h-1.5 bg-[#1a1918] rounded-full mt-2.5 flex-shrink-0"></div>
                    <span className="text-lg">实战项目案例演示</span>
                  </div>
                  <div className="flex items-start gap-3">
                    <div className="w-1.5 h-1.5 bg-[#1a1918] rounded-full mt-2.5 flex-shrink-0"></div>
                    <span className="text-lg">行业专家技术分享</span>
                  </div>
                </div>
              </div>
              
              <div className="relative rounded-[2.5rem] overflow-hidden shadow-2xl order-1 lg:order-2">
                <img 
                  src="https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=1200&h=800&fit=crop" 
                  alt="Training Videos"
                  className="w-full h-[500px] object-cover"
                />
              </div>
            </motion.div>

            {/* White Papers */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="grid lg:grid-cols-2 gap-16 items-center"
            >
              <div className="relative rounded-[2.5rem] overflow-hidden shadow-2xl">
                <img 
                  src="https://images.unsplash.com/photo-1544377193-33dcf4d68fb5?w=1200&h=800&fit=crop" 
                  alt="White Papers"
                  className="w-full h-[500px] object-cover"
                />
              </div>
              
              <div className="lg:pl-8">
                <h3 className="text-4xl md:text-5xl font-normal text-[#1a1918] mb-8 leading-tight">
                  白皮书
                </h3>
                <p className="text-lg md:text-xl text-[#5a5856] leading-relaxed mb-8">
                  深度技术白皮书和行业洞察报告，汇集前沿技术趋势和创新实践。我们的研究团队持续关注行业动态，为您提供有价值的技术洞见和战略建议，助力您的业务决策。
                </p>
                <div className="space-y-4 text-[#5a5856]">
                  <div className="flex items-start gap-3">
                    <div className="w-1.5 h-1.5 bg-[#1a1918] rounded-full mt-2.5 flex-shrink-0"></div>
                    <span className="text-lg">前沿技术研究报告</span>
                  </div>
                  <div className="flex items-start gap-3">
                    <div className="w-1.5 h-1.5 bg-[#1a1918] rounded-full mt-2.5 flex-shrink-0"></div>
                    <span className="text-lg">行业趋势分析和洞察</span>
                  </div>
                  <div className="flex items-start gap-3">
                    <div className="w-1.5 h-1.5 bg-[#1a1918] rounded-full mt-2.5 flex-shrink-0"></div>
                    <span className="text-lg">技术方案对比和选型指南</span>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Tools Download */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="grid lg:grid-cols-2 gap-16 items-center"
            >
              <div className="lg:pr-8 order-2 lg:order-1">
                <h3 className="text-4xl md:text-5xl font-normal text-[#1a1918] mb-8 leading-tight">
                  工具下载
                </h3>
                <p className="text-lg md:text-xl text-[#5a5856] leading-relaxed mb-8">
                  精心挑选的实用开发工具和辅助软件，全部经过严格测试和验证。从代码编辑器插件到自动化测试工具，我们提供的每一款工具都能显著提升您的开发效率和代码质量。
                </p>
                <div className="space-y-4 text-[#5a5856]">
                  <div className="flex items-start gap-3">
                    <div className="w-1.5 h-1.5 bg-[#1a1918] rounded-full mt-2.5 flex-shrink-0"></div>
                    <span className="text-lg">专业开发工具和IDE插件</span>
                  </div>
                  <div className="flex items-start gap-3">
                    <div className="w-1.5 h-1.5 bg-[#1a1918] rounded-full mt-2.5 flex-shrink-0"></div>
                    <span className="text-lg">自动化测试和部署工具</span>
                  </div>
                  <div className="flex items-start gap-3">
                    <div className="w-1.5 h-1.5 bg-[#1a1918] rounded-full mt-2.5 flex-shrink-0"></div>
                    <span className="text-lg">性能优化和调试辅助</span>
                  </div>
                </div>
              </div>
              
              <div className="relative rounded-[2.5rem] overflow-hidden shadow-2xl order-1 lg:order-2">
                <img 
                  src="https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=1200&h=800&fit=crop" 
                  alt="Tools Download"
                  className="w-full h-[500px] object-cover"
                />
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Image Showcase */}
      <section className="py-24 bg-gradient-to-b from-[#f8f6f4] to-[#e8e4db]">
        <div className="container-giga">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold text-[#1a1918] mb-6 tracking-tight">
              专业支持
            </h2>
            <p className="text-xl text-[#5a5856] max-w-3xl mx-auto">
              全面的技术支持体系
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="relative rounded-3xl overflow-hidden shadow-2xl group"
            >
              <img 
                src="https://images.unsplash.com/photo-1434030216411-0b793f4b4173?w=1200&h=800&fit=crop" 
                alt="Documentation"
                className="w-full h-[400px] object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-8">
                <h3 className="text-3xl font-bold text-white mb-2">完善的文档体系</h3>
                <p className="text-white/90">详尽的技术文档和规范</p>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="relative rounded-3xl overflow-hidden shadow-2xl group"
            >
              <img 
                src="https://images.unsplash.com/photo-1591115765373-5207764f72e7?w=1200&h=800&fit=crop" 
                alt="Training"
                className="w-full h-[400px] object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-8">
                <h3 className="text-3xl font-bold text-white mb-2">专业培训课程</h3>
                <p className="text-white/90">系统化的技术培训体系</p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-white">
        <div className="container-giga">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center max-w-3xl mx-auto"
          >
            <h2 className="text-4xl md:text-5xl font-bold text-[#1a1918] mb-6 tracking-tight">
              需要技术支持？
            </h2>
            <p className="text-xl text-[#5a5856] mb-10 leading-relaxed">
              我们的技术团队随时为您提供专业支持
            </p>
            <Link
              href="/zh/contact"
              className="inline-flex items-center gap-2 px-10 py-5 bg-[#1a1918] text-white rounded-full font-semibold hover:bg-[#2c2b29] transition-all hover:shadow-xl hover:scale-[1.02] text-lg group"
            >
              联系技术支持
              <ArrowUpRight className="w-6 h-6 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" strokeWidth={2} />
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
