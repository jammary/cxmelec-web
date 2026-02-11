import { Metadata } from 'next';

interface PageMetadata {
  title: string;
  description: string;
  keywords?: string[];
  ogImage?: string;
}

export function generatePageMetadata({
  title,
  description,
  keywords = [],
  ogImage = '/og-image.jpg',
}: PageMetadata): Metadata {
  const fullTitle = `${title} | NovaCore`;
  
  return {
    title,
    description,
    keywords: [...keywords, 'ASIC设计', 'IC版图设计', '芯片设计', 'NovaCore', '晨芯微'],
    openGraph: {
      title: fullTitle,
      description,
      images: [
        {
          url: ogImage,
          width: 1200,
          height: 630,
          alt: title,
        },
      ],
      type: 'website',
      locale: 'zh_CN',
    },
    twitter: {
      card: 'summary_large_image',
      title: fullTitle,
      description,
      images: [ogImage],
    },
    alternates: {
      canonical: `https://cxmelec.com`,
    },
  };
}

// 预定义的页面metadata
export const pageMetadata = {
  home: {
    title: 'NovaCore - 专业ASIC芯片设计与交付服务',
    description: '晨芯微科技提供专业的ASIC芯片设计与交付服务，覆盖规格定义到芯片交付的全流程服务，支持10+晶圆厂流程，90+专业工程师团队，2800+ IC交付数量。',
    keywords: ['ASIC Turnkey', '一站式芯片解决方案', '全流程服务', 'IC设计'],
  },
  products: {
    title: 'IC版图设计服务',
    description: '提供专业的IC版图设计服务，包括数字前端、数字后端、模拟设计、混合信号设计等全方位解决方案。',
    keywords: ['IC版图', '数字前端', '数字后端', '模拟设计', 'DFT', 'DFM'],
  },
  flash: {
    title: 'Flash存储芯片设计',
    description: '专业的Flash存储芯片设计服务，支持NOR Flash和NAND Flash设计，提供完整的设计流程和验证服务。',
    keywords: ['Flash设计', 'NOR Flash', 'NAND Flash', '存储芯片'],
  },
  mcu: {
    title: 'MCU微控制器设计',
    description: '提供MCU微控制器芯片设计服务，包括ARM Cortex-M系列和RISC-V架构，支持多种应用场景。',
    keywords: ['MCU设计', '微控制器', 'ARM Cortex-M', 'RISC-V'],
  },
  dram: {
    title: 'DRAM内存芯片设计',
    description: '专业的DRAM动态随机存取存储器设计服务，支持DDR3/DDR4/LPDDR等多种规格。',
    keywords: ['DRAM设计', 'DDR', 'LPDDR', '内存芯片'],
  },
  sensor: {
    title: '传感器芯片设计',
    description: '提供各类传感器芯片设计服务，包括图像传感器、温度传感器、压力传感器等。',
    keywords: ['传感器设计', 'CMOS传感器', '图像传感器', 'IoT传感器'],
  },
  chips: {
    title: 'IC版图设计',
    description: '专业的IC版图设计服务，从RTL到GDSII的完整流程，支持多种制程节点和晶圆厂。',
    keywords: ['版图设计', 'Layout', 'GDSII', 'Place & Route'],
  },
  applications: {
    title: '应用领域',
    description: 'NovaCore芯片设计服务广泛应用于消费电子、汽车电子、工业控制、通信设备等多个领域。',
    keywords: ['应用领域', '消费电子', '汽车电子', '工业控制', '5G通信'],
  },
  asic: {
    title: 'ASIC设计',
    description: '提供全面的技术文档、培训视频、白皮书和工具下载，助力您的芯片设计项目。',
    keywords: ['技术文档', '培训视频', '白皮书', '设计工具'],
  },
  quality: {
    title: '质量与可靠性',
    description: '严格的质量管理体系，ISO9001认证，确保每一颗芯片的可靠性和稳定性。',
    keywords: ['质量管理', 'ISO9001', '可靠性测试', '质量认证'],
  },
  development: {
    title: '可持续发展',
    description: '致力于环境保护与社会责任，以负责任的态度推动科技创新，为客户、员工和社会创造可持续价值。',
    keywords: ['可持续发展', '环境保护', '社会责任', 'ESG'],
  },
  about: {
    title: '关于我们',
    description: '晨芯微科技成立于2025年，拥有90+专业工程师团队，累计交付2800+颗IC。',
    keywords: ['公司简介', '团队介绍', '企业文化', '发展历程'],
  },
  company: {
    title: '公司简介',
    description: '了解晨芯微科技的发展历程、企业文化和核心价值观，90+专业工程师，2800+ IC交付数量。',
    keywords: ['公司介绍', '企业实力', '核心团队', '发展历程'],
  },
  careers: {
    title: '加入我们',
    description: '探索职业发展机会，与顶尖团队一起成长，NovaCore为您提供广阔的发展空间和优质的工作环境。',
    keywords: ['招聘', '职业机会', '人才招聘', '团队建设'],
  },
  news: {
    title: '新闻动态',
    description: '获取最新的公司新闻、产品发布和行业动态，了解NovaCore的最新进展。',
    keywords: ['公司新闻', '产品发布', '行业动态', '技术创新'],
  },
  contact: {
    title: '联系我们',
    description: '联系NovaCore，获取专业的ASIC芯片设计咨询服务，我们的团队随时为您提供支持。',
    keywords: ['联系方式', '业务咨询', '技术支持', '合作洽谈'],
  },
};
