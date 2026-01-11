'use client';

import { motion } from 'framer-motion';
import { Calendar, Tag, Sparkles } from 'lucide-react';

export default function NewsPage() {
  const news = [
    {
      title: '晨芯科技完成新一轮融资',
      date: '2025-12-15',
      category: '公司动态',
      summary: '公司成功完成B轮融资，将用于扩大团队规模和提升技术能力。',
      image: 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=800&auto=format&fit=crop',
    },
    {
      title: '参展2025国际半导体展览会',
      date: '2025-11-20',
      category: '行业活动',
      summary: '公司将参加在上海举办的国际半导体展览会，展示最新技术成果。',
      image: 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=800&auto=format&fit=crop',
    },
    {
      title: '7nm制程设计能力突破',
      date: '2025-10-08',
      category: '技术创新',
      summary: '成功完成首个7nm制程芯片版图设计项目，技术实力再上新台阶。',
      image: 'https://images.unsplash.com/photo-1518770660439-4636190af475?w=800&auto=format&fit=crop',
    },
    {
      title: '与知名芯片公司建立战略合作',
      date: '2025-09-12',
      category: '合作伙伴',
      summary: '与国内领先的芯片设计公司签署战略合作协议，开展深度技术合作。',
      image: 'https://images.unsplash.com/photo-1521737711867-e3b97375f902?w=800&auto=format&fit=crop',
    },
    {
      title: '团队规模突破100人',
      date: '2025-08-05',
      category: '公司动态',
      summary: '随着业务快速发展，公司团队规模突破100人，为更多客户提供服务。',
      image: 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=800&auto=format&fit=crop',
    },
    {
      title: '获得行业质量认证',
      date: '2025-07-18',
      category: '荣誉奖项',
      summary: '通过ISO 9001质量管理体系认证，质量保证能力得到权威认可。',
      image: 'https://images.unsplash.com/photo-1542744173-8e7e53415bb0?w=800&auto=format&fit=crop',
    },
  ];

  const categories = ['全部', '公司动态', '技术创新', '行业活动', '合作伙伴', '荣誉奖项'];

  return (
    <div className="min-h-screen">
      {/* Hero Section - Oura Style */}
      <section className="relative min-h-[600px] flex items-center overflow-hidden">
        {/* Tech news background */}
        <div className="absolute inset-0 opacity-25">
          <img 
            src="https://images.unsplash.com/photo-1504711434969-e33886168f5c?w=1920&h=1080&fit=crop" 
            alt="Tech News"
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
              <span>新闻动态</span>
            </motion.div>
            
            <h1 className="text-5xl md:text-7xl font-bold mb-8 text-white leading-tight">
              新闻动态
            </h1>
            <p className="text-2xl text-gray-300 leading-relaxed">
              了解晨芯科技的最新发展和行业动态
            </p>
          </motion.div>
        </div>
      </section>

      {/* Categories */}
      <section className="relative py-8">
        <div className="absolute inset-0 bg-gradient-to-b from-white via-[#fafbfc] to-[#f5f7fa]" />
        
        <div className="container-giga relative z-10">
          <div className="flex flex-wrap gap-3 justify-center">
            {categories.map((category) => (
              <button
                key={category}
                className="px-6 py-2.5 rounded-full bg-white/60 backdrop-blur-xl hover:bg-white/80 border border-white/40 hover:shadow-[0_8px_24px_rgba(0,0,0,0.08)] text-[#1a1d23] font-medium transition-all"
              >
                {category}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* News Grid */}
      <section className="relative py-20">
        <div className="absolute inset-0 bg-gradient-to-b from-[#f5f7fa] via-[#fafbfc] to-white" />
        
        <div className="container-giga relative z-10">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {news.map((item, index) => (
              <motion.article
                key={item.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="group rounded-3xl bg-white/60 backdrop-blur-xl hover:bg-white/80 hover:shadow-[0_20px_50px_rgba(0,0,0,0.08)] transition-all duration-300 border border-white/40 overflow-hidden"
              >
                <div className="relative h-48 overflow-hidden">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                  />
                  <div className="absolute top-4 left-4">
                    <span className="px-3 py-1 bg-blue-600 text-white text-sm rounded-full">
                      {item.category}
                    </span>
                  </div>
                </div>

                <div className="p-6">
                  <div className="flex items-center gap-2 text-sm text-gray-500 mb-3">
                    <Calendar className="w-4 h-4" />
                    <span>{item.date}</span>
                  </div>

                  <h3 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-blue-600 transition-colors">
                    {item.title}
                  </h3>

                  <p className="text-gray-600 line-clamp-2 mb-4">
                    {item.summary}
                  </p>

                  <button className="text-blue-600 font-medium hover:text-blue-700 transition-colors">
                    阅读更多 →
                  </button>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
