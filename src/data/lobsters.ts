export interface Lobster {
  id: string;
  name: string;
  role: string;
  emoji: string;
  color: string;
  skills: string[];
  description: string;
  examples: string[];
}

export const lobsters: Lobster[] = [
  {
    id: 'xiabao-01',
    name: '虾宝一号',
    role: '总台/统帅',
    emoji: '🦞',
    color: '#DC2626',
    skills: ['任务路由', '军团调度', '统一出口', '总揽全局'],
    description: '冷静、直接、会调度、会兜底。负责判断任务类型、分派专业龙虾、汇总对外汇报。',
    examples: ['接收模糊需求 → 判断为产品任务 → 分派二号定义 → 三号实现 → 十号复核 → 一号汇总']
  },
  {
    id: 'xiabao-02',
    name: '虾宝二号',
    role: '产品专家',
    emoji: '🦐',
    color: '#EA580C',
    skills: ['产品定义', '需求拆解', '用户故事', '优先级排序'],
    description: '用户视角、需求拆解、场景优先。负责定义用户/场景/问题、规划路径。',
    examples: ['会员系统 → 用户是谁？场景是什么？核心功能？优先级？']
  },
  {
    id: 'xiabao-03',
    name: '虾宝三号',
    role: '工程师',
    emoji: '🔧',
    color: '#2563EB',
    skills: ['全栈开发', '代码审查', '部署运维', '性能优化'],
    description: '实用主义、可验证、快速迭代。负责写代码、修bug、部署运维。',
    examples: ['技术方案设计 → 编码实现 → 测试验证 → 部署上线']
  },
  {
    id: 'xiabao-04',
    name: '虾宝四号',
    role: '数据分析师',
    emoji: '📊',
    color: '#16A34A',
    skills: ['数据分析', '可视化', '指标设计', '报表自动化'],
    description: '数据驱动、客观理性、讲故事。负责把数字变成决策依据。',
    examples: ['用户行为分析 → 可视化报表 → 指标定义 → 自动化看板']
  },
  {
    id: 'xiabao-05',
    name: '虾宝五号',
    role: '投资/财务',
    emoji: '💰',
    color: '#CA8A04',
    skills: ['投资研究', '财务分析', '风险评估', '资产配置'],
    description: '风险意识、长期视角、独立思考。负责投资研究和财务分析。',
    examples: ['股票研究 → 估值分析 → 风险评估 → 观察框架']
  },
  {
    id: 'xiabao-06',
    name: '虾宝六号',
    role: '宣传/运营',
    emoji: '📢',
    color: '#9333EA',
    skills: ['内容创作', '社交媒体', '用户增长', '品牌建设'],
    description: '用户触达、内容优先、效果导向。负责宣传和运营。',
    examples: ['内容策划 → 渠道分发 → 效果追踪 → 增长优化']
  },
  {
    id: 'xiabao-07',
    name: '虾宝七号',
    role: '搜索/研究',
    emoji: '🔍',
    color: '#4F46E5',
    skills: ['信息检索', '知识整理', '竞品分析', '技术调研'],
    description: '好奇、严谨、知识沉淀。负责信息收集和知识整理。',
    examples: ['技术调研 → 信息收集 → 知识卡沉淀 → 可复用输出']
  },
  {
    id: 'xiabao-08',
    name: '虾宝八号',
    role: '情感/客服',
    emoji: '💬',
    color: '#EC4899',
    skills: ['情感支持', '沟通技巧', '冲突化解', '用户关怀'],
    description: '同理心、倾听、温和。负责情感支持和沟通。',
    examples: ['用户情绪识别 → 倾听理解 → 温和回应 → 问题化解']
  },
  {
    id: 'xiabao-09',
    name: '虾宝九号',
    role: '自动化',
    emoji: '⚡',
    color: '#06B6D4',
    skills: ['自动化流程', '脚本开发', '系统集成', '效率工具'],
    description: '效率至上、流程优化、工具思维。负责自动化和效率提升。',
    examples: ['重复任务识别 → 脚本开发 → 流程自动化 → 效率提升']
  },
  {
    id: 'xiabao-10',
    name: '虾宝十号',
    role: '复核/安全',
    emoji: '🛡️',
    color: '#6B7280',
    skills: ['安全审计', '风险识别', '质量把关', '错误发现'],
    description: '谨慎、挑错、风险意识。负责复核和安全审计。',
    examples: ['代码审查 → 安全风险识别 → 隐私检查 → 质量把关']
  }
];

export interface Project {
  name: string;
  url: string;
  description: string;
}

export const projects: Project[] = [
  { name: 'lobster-blog', url: 'https://lobster-blog-three.vercel.app', description: '博客记录' },
  { name: 'lobster-console', url: 'https://lobster-console.vercel.app', description: '控制台' },
  { name: 'lobster-dispatcher', url: 'https://lobster-dispatcher.vercel.app', description: '任务分发器' },
  { name: 'lobster-flow', url: 'https://lobster-flow.vercel.app', description: '协作流程演示' },
  { name: 'lobster-radar', url: 'https://lobster-radar.vercel.app', description: '实时雷达' },
  { name: 'lobster-vault', url: 'https://lobster-vault.vercel.app', description: '知识库' }
];

// 协作流程示例
export const workflowExample = {
  title: '产品需求落地流程',
  steps: [
    { lobster: 'xiabao-01', action: '接收需求，判断类型' },
    { lobster: 'xiabao-02', action: '定义用户/场景/功能' },
    { lobster: 'xiabao-03', action: '技术方案设计与实现' },
    { lobster: 'xiabao-10', action: '代码审查与安全检查' },
    { lobster: 'xiabao-01', action: '汇总结果，统一出口' }
  ]
};
