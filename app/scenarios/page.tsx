import { FileText, Image, Database, Calendar, Mail, Music, ShoppingBag, Briefcase, Heart, MessageSquare } from 'lucide-react'

export default function ScenariosPage() {
  const scenarios = [
    {
      category: '办公提效',
      icon: <Briefcase className="w-6 h-6" />,
      count: 15,
      examples: ['文档自动生成', '会议纪要整理', '邮件智能回复', '数据分析报告']
    },
    {
      category: '内容生产',
      icon: <FileText className="w-6 h-6" />,
      count: 12,
      examples: ['文章写作助手', '营销文案生成', '视频脚本创作', '社交媒体管理']
    },
    {
      category: '数据处理',
      icon: <Database className="w-6 h-6" />,
      count: 18,
      examples: ['数据清洗', '格式转换', '信息提取', '报表生成']
    },
    {
      category: '生活管理',
      icon: <Heart className="w-6 h-6" />,
      count: 12,
      examples: ['日程管理', '健康建议', '旅行规划', '购物清单']
    }
  ]

  return (
    <div className="min-h-screen pt-16">
      {/* Hero */}
      <section className="hero-gradient text-white py-20 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-6">应用场景</h1>
          <p className="text-xl text-gray-100">
            57个真实应用案例，覆盖10大场景分类
          </p>
        </div>
      </section>

      {/* 场景列表 */}
      <section className="py-16 px-4">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-bold mb-12 text-center">场景分类</h2>
          
          <div className="grid md:grid-cols-2 gap-8">
            {scenarios.map((scenario, index) => (
              <div key={index} className="bg-white rounded-xl shadow-lg overflow-hidden card-hover">
                <div className="bg-purple-600 text-white p-6">
                  <div className="flex items-center gap-3">
                    {scenario.icon}
                    <h3 className="text-2xl font-semibold">{scenario.category}</h3>
                  </div>
                  <p className="mt-2 text-purple-100">{scenario.count} 个应用案例</p>
                </div>
                <div className="p-6">
                  <h4 className="font-semibold text-gray-800 mb-4">典型应用：</h4>
                  <ul className="space-y-2">
                    {scenario.examples.map((example, i) => (
                      <li key={i} className="flex items-center gap-2 text-gray-600">
                        <span className="w-2 h-2 bg-purple-600 rounded-full"></span>
                        {example}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 详细场景展示 */}
      <section className="py-16 px-4 bg-gray-50">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-bold mb-12 text-center">热门应用案例</h2>
          
          <div className="grid md:grid-cols-3 gap-6">
            <CaseCard
              title="智能文档助手"
              category="办公提效"
              description="自动生成工作报告、整理会议纪要、提取关键信息"
              icon={<FileText className="w-8 h-8" />}
            />
            <CaseCard
              title="数据分析机器人"
              category="数据处理"
              description="自动清洗数据、生成可视化图表、撰写分析报告"
              icon={<Database className="w-8 h-8" />}
            />
            <CaseCard
              title="内容创作助手"
              category="内容生产"
              description="文章写作、营销文案、社交媒体内容生成"
              icon={<Image className="w-8 h-8" />}
            />
            <CaseCard
              title="智能日程管家"
              category="生活管理"
              description="日程安排、提醒事项、时间管理建议"
              icon={<Calendar className="w-8 h-8" />}
            />
            <CaseCard
              title="邮件智能处理"
              category="办公提效"
              description="自动分类、智能回复、重要邮件提醒"
              icon={<Mail className="w-8 h-8" />}
            />
            <CaseCard
              title="客服机器人"
              category="办公提效"
              description="自动回复常见问题、工单处理、客户满意度分析"
              icon={<MessageSquare className="w-8 h-8" />}
            />
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 px-4 bg-purple-600 text-white text-center">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl font-bold mb-4">想了解更多应用场景？</h2>
          <p className="text-lg mb-8 text-purple-100">
            访问 GitHub 查看 57 个真实应用案例的完整代码和详细说明
          </p>
          <a 
            href="https://github.com/geekan/MetaGPT" 
            target="_blank" 
            rel="noopener noreferrer"
            className="inline-block px-8 py-4 bg-white text-purple-600 font-semibold rounded-lg hover:bg-gray-100 transition-all"
          >
            查看GitHub案例库
          </a>
        </div>
      </section>
    </div>
  )
}

function CaseCard({ title, category, description, icon }: { 
  title: string; 
  category: string; 
  description: string;
  icon: React.ReactNode;
}) {
  return (
    <div className="bg-white p-6 rounded-xl shadow-md card-hover">
      <div className="flex items-center gap-3 mb-4">
        <div className="text-purple-600">{icon}</div>
        <span className="text-sm font-medium text-purple-600 bg-purple-50 px-3 py-1 rounded-full">
          {category}
        </span>
      </div>
      <h3 className="text-xl font-semibold mb-2">{title}</h3>
      <p className="text-gray-600">{description}</p>
    </div>
  )
}
