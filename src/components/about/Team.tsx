'use client';

import { motion } from 'framer-motion';
import { Users, Award, Target, TrendingUp } from 'lucide-react';

export default function Team() {
  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* 左侧文字 */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
              我们的团队
            </h2>
            
            <div className="space-y-4 text-lg text-gray-600 leading-relaxed">
              <p>
                晨芯科技拥有90余名IC版图设计工程师，绝大多数拥有三年及三年以上专业版图设计经验，
                均能够独立完成大型项目。
              </p>
              <p className="font-medium text-gray-900">
                我们在Analog/Digital/Mixed Mode/Memory/IO/Standard Library等领域有丰富的版图经验。
              </p>
              <p>
                团队成员来自国内外知名半导体公司，具备扎实的理论基础和丰富的实战经验，
                能够为客户提供高质量的版图设计服务。
              </p>
              <p>
                我们定期进行信息安全和服务品质的讨论和培训，以严格的信息安全管理，
                高效的专业技能和精制的服务态度实现我们的服务承诺。
              </p>
            </div>

            <div className="mt-8 pt-8 border-t border-gray-200">
              <p className="text-gray-500 italic mb-2">核心价值观</p>
              <p className="text-xl font-semibold text-gray-900">专业、精制、高效</p>
            </div>
          </motion.div>

          {/* 右侧统计数据 */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="grid grid-cols-2 gap-6"
          >
            <motion.div
              whileHover={{ scale: 1.05 }}
              className="bg-white rounded-2xl p-8 shadow-lg border border-gray-100"
            >
              <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center mb-4">
                <Users className="w-6 h-6 text-blue-600" />
              </div>
              <div className="text-4xl font-bold text-gray-900 mb-2">90+</div>
              <div className="text-gray-600">专业工程师</div>
            </motion.div>

            <motion.div
              whileHover={{ scale: 1.05 }}
              className="bg-white rounded-2xl p-8 shadow-lg border border-gray-100"
            >
              <div className="w-12 h-12 bg-green-100 rounded-xl flex items-center justify-center mb-4">
                <Award className="w-6 h-6 text-green-600" />
              </div>
              <div className="text-4xl font-bold text-gray-900 mb-2">3+</div>
              <div className="text-gray-600">年平均经验</div>
            </motion.div>

            <motion.div
              whileHover={{ scale: 1.05 }}
              className="bg-white rounded-2xl p-8 shadow-lg border border-gray-100"
            >
              <div className="w-12 h-12 bg-purple-100 rounded-xl flex items-center justify-center mb-4">
                <Target className="w-6 h-6 text-purple-600" />
              </div>
              <div className="text-4xl font-bold text-gray-900 mb-2">2800+</div>
              <div className="text-gray-600">IC交付数量</div>
            </motion.div>

            <motion.div
              whileHover={{ scale: 1.05 }}
              className="bg-white rounded-2xl p-8 shadow-lg border border-gray-100"
            >
              <div className="w-12 h-12 bg-orange-100 rounded-xl flex items-center justify-center mb-4">
                <TrendingUp className="w-6 h-6 text-orange-600" />
              </div>
              <div className="text-4xl font-bold text-gray-900 mb-2">10+</div>
              <div className="text-gray-600">年合作关系</div>
            </motion.div>
          </motion.div>
        </div>

        {/* 团队能力标签 */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-16 pt-16 border-t border-gray-200"
        >
          <h3 className="text-2xl font-bold text-gray-900 text-center mb-8">专业领域</h3>
          <div className="flex flex-wrap gap-4 justify-center">
            {['Analog Layout', 'Digital Layout', 'Mixed Mode Layout', 'Memory Design', 'IO Design', 'Standard Library', 'DRC/LVS', 'Parasitic Extraction'].map((skill, index) => (
              <motion.span 
                key={index}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.05 }}
                className="px-6 py-3 bg-white rounded-full text-gray-700 font-medium shadow-sm border border-gray-200 hover:border-blue-300 hover:shadow-md transition-all"
              >
                {skill}
              </motion.span>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
