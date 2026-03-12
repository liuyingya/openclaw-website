import { MessageSquare, Send, Zap } from 'lucide-react'

export default function DemoPage() {
  return (
    <div className="min-h-screen pt-16">
      {/* Hero */}
      <section className="hero-gradient text-white py-20 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-6">在线体验</h1>
          <p className="text-xl text-gray-100">
            体验 OpenClaw 的强大功能
          </p>
        </div>
      </section>

      {/* 演示区域 */}
      <section className="py-16 px-4">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl font-bold mb-8 text-center">互动演示</h2>
          
          {/* 模拟对话界面 */}
          <div className="bg-white rounded-xl shadow-2xl overflow-hidden mb-12">
            <div className="bg-gray-800 text-white px-6 py-4 flex items-center gap-3">
              <div className="w-3 h-3 bg-red-500 rounded-full"></div>
              <div className="w-3 h-3 bg-yellow-500 rounded-full"></div>
              <div className="w-3 h-3 bg-green-500 rounded-full"></div>
              <span className="ml-4 font-medium">OpenClaw Demo</span>
            </div>
            
            <div className="p-6 space-y-4 max-h-96 overflow-y-auto bg-gray-50">
              {/* 用户消息 */}
              <div className="flex justify-end">
                <div className="bg-purple-600 text-white px-4 py-3 rounded-lg max-w-md">
                  <p>帮我整理一下今天的会议纪要</p>
                </div>
              </div>
              
              {/* AI 回复 */}
              <div className="flex justify-start">
                <div className="bg-white border px-4 py-3 rounded-lg max-w-md shadow-sm">
                  <p className="text-gray-800">
                    好的！我已经帮您整理了今天的会议纪要：
                  </p>
                  <div className="mt-3 p-3 bg-gray-50 rounded text-sm">
                    <p className="font-semibold mb-2">会议主题：Q1季度规划</p>
                    <ul className="list-disc list-inside space-y-1 text-gray-600">
                      <li>确定了产品迭代计划</li>
                      <li>分配了开发任务</li>
                      <li>下次会议时间：下周三</li>
                    </ul>
                  </div>
                </div>
              </div>

              {/* 用户消息 */}
              <div className="flex justify-end">
                <div className="bg-purple-600 text-white px-4 py-3 rounded-lg max-w-md">
                  <p>生成一份数据分析报告</p>
                </div>
              </div>
              
              {/* AI 回复 */}
              <div className="flex justify-start">
                <div className="bg-white border px-4 py-3 rounded-lg max-w-md shadow-sm">
                  <p className="text-gray-800">
                    正在分析数据...已完成！
                  </p>
                  <div className="mt-3 p-3 bg-purple-50 rounded">
                    <p className="text-sm text-purple-600">
                      📊 已生成数据分析报告
                    </p>
                    <p className="text-xs text-gray-500 mt-1">
                      包含趋势分析、数据可视化、关键指标等
                    </p>
                  </div>
                </div>
              </div>
            </div>
            
            {/* 输入框 */}
            <div className="border-t p-4 flex gap-2">
              <input 
                type="text" 
                placeholder="输入您的问题..." 
                className="flex-1 px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-600"
                disabled
              />
              <button className="px-6 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors flex items-center gap-2">
                <Send className="w-4 h-4" />
                发送
              </button>
            </div>
          </div>
          
          <p className="text-center text-gray-500 text-sm">
            * 此为静态演示界面，完整功能请访问 GitHub 部署本地版本
          </p>
        </div>
      </section>

      {/* 技能展示 */}
      <section className="py-16 px-4 bg-gray-50">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-bold mb-12 text-center">核心技能</h2>
          
          <div className="grid md:grid-cols-3 gap-6">
            <SkillCard 
              icon={<MessageSquare className="w-8 h-8 text-purple-600" />}
              title="智能对话"
              description="自然语言交互，理解上下文，提供精准回复"
            />
            <SkillCard 
              icon={<Zap className="w-8 h-8 text-purple-600" />}
              title="任务自动化"
              description="自动执行复杂任务流程，提升工作效率"
            />
            <SkillCard 
              icon={<Send className="w-8 h-8 text-purple-600" />}
              title="多平台集成"
              description="支持微信、钉钉、飞书等多个平台"
            />
          </div>
        </div>
      </section>

      {/* 本地部署指引 */}
      <section className="py-16 px-4">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl font-bold mb-8 text-center">本地部署指南</h2>
          
          <div className="bg-white rounded-xl shadow-lg p-8">
            <div className="space-y-6">
              <div>
                <h3 className="text-xl font-semibold mb-3 text-purple-600">1. 克隆仓库</h3>
                <code className="block bg-gray-100 p-4 rounded-lg text-sm">
                  git clone https://github.com/geekan/MetaGPT.git
                </code>
              </div>
              
              <div>
                <h3 className="text-xl font-semibold mb-3 text-purple-600">2. 安装依赖</h3>
                <code className="block bg-gray-100 p-4 rounded-lg text-sm">
                  pip install -r requirements.txt
                </code>
              </div>
              
              <div>
                <h3 className="text-xl font-semibold mb-3 text-purple-600">3. 配置环境变量</h3>
                <code className="block bg-gray-100 p-4 rounded-lg text-sm">
                  cp .env.example .env<br/>
                  # 编辑 .env 文件，填入您的 API Key
                </code>
              </div>
              
              <div>
                <h3 className="text-xl font-semibold mb-3 text-purple-600">4. 启动应用</h3>
                <code className="block bg-gray-100 p-4 rounded-lg text-sm">
                  python app.py
                </code>
              </div>
            </div>
            
            <div className="mt-8 p-6 bg-purple-50 rounded-lg">
              <p className="text-gray-700">
                💡 <strong>提示：</strong> 完整部署文档请访问 
                <a href="/docs" className="text-purple-600 hover:underline ml-1">文档中心</a>
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

function SkillCard({ icon, title, description }: { icon: React.ReactNode; title: string; description: string }) {
  return (
    <div className="bg-white p-6 rounded-xl shadow-md card-hover text-center">
      <div className="mb-4 flex justify-center">{icon}</div>
      <h3 className="text-xl font-semibold mb-2">{title}</h3>
      <p className="text-gray-600">{description}</p>
    </div>
  )
}
