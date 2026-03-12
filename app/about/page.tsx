import { Shield, Puzzle, Zap, Globe, Code, BookOpen } from 'lucide-react'

export default function AboutPage() {
  return (
    <div className="min-h-screen pt-16">
      {/* Hero */}
      <section className="hero-gradient text-white py-20 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-6">OpenClaw 技术介绍</h1>
          <p className="text-xl text-gray-100">
            全球最受欢迎的AI智能体框架，让AI助手开发变得简单高效
          </p>
        </div>
      </section>

      {/* 项目概述 */}
      <section className="py-16 px-4">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-bold mb-8 text-center">项目概述</h2>
          
          <div className="bg-white rounded-xl shadow-lg p-8 mb-12">
            <p className="text-lg text-gray-700 leading-relaxed mb-6">
              OpenClaw 是一个开源的AI智能体框架，致力于让每个人都能轻松构建自己的AI助手。
              自发布以来，OpenClaw 已获得 GitHub 24.8万星标，成为全球最受欢迎的AI智能体框架之一。
            </p>
            
            <div className="grid md:grid-cols-3 gap-6">
              <div className="text-center p-6 bg-purple-50 rounded-lg">
                <div className="text-3xl font-bold text-purple-600 mb-2">24.8万</div>
                <div className="text-gray-600">GitHub Stars</div>
              </div>
              <div className="text-center p-6 bg-purple-50 rounded-lg">
                <div className="text-3xl font-bold text-purple-600 mb-2">100+</div>
                <div className="text-gray-600">技能数量</div>
              </div>
              <div className="text-center p-6 bg-purple-50 rounded-lg">
                <div className="text-3xl font-bold text-purple-600 mb-2">57</div>
                <div className="text-gray-600">真实应用案例</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 核心特点 */}
      <section className="py-16 px-4 bg-gray-50">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-bold mb-12 text-center">核心特点</h2>
          
          <div className="grid md:grid-cols-2 gap-8">
            <FeatureCard
              icon={<Shield className="w-8 h-8 text-purple-600" />}
              title="安全机制"
              description="内置多重安全保护，确保AI助手的操作安全可控，保护用户隐私和数据安全"
            />
            <FeatureCard
              icon={<Puzzle className="w-8 h-8 text-purple-600" />}
              title="插件化架构"
              description="高度模块化的插件系统，可以轻松扩展功能，按需加载，保持轻量高效"
            />
            <FeatureCard
              icon={<Zap className="w-8 h-8 text-purple-600" />}
              title="事件驱动"
              description="采用事件驱动架构，响应迅速，支持复杂的任务编排和自动化流程"
            />
            <FeatureCard
              icon={<Globe className="w-8 h-8 text-purple-600" />}
              title="多模型适配"
              description="支持主流AI模型（GPT-4、Claude、Gemini等），可根据需求灵活切换"
            />
            <FeatureCard
              icon={<Code className="w-8 h-8 text-purple-600" />}
              title="分层记忆"
              description="创新的分层记忆架构，短期、中期、长期记忆协同工作，让AI更智能"
            />
            <FeatureCard
              icon={<BookOpen className="w-8 h-8 text-purple-600" />}
              title="丰富生态"
              description="100+技能插件、57个真实应用案例，开箱即用，快速上手"
            />
          </div>
        </div>
      </section>

      {/* 与传统AI对比 */}
      <section className="py-16 px-4">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-bold mb-12 text-center">与传统AI助手对比</h2>
          
          <div className="overflow-x-auto">
            <table className="w-full bg-white rounded-xl shadow-lg overflow-hidden">
              <thead className="bg-purple-600 text-white">
                <tr>
                  <th className="px-6 py-4 text-left">特性</th>
                  <th className="px-6 py-4 text-left">传统AI助手</th>
                  <th className="px-6 py-4 text-left">OpenClaw</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                <tr>
                  <td className="px-6 py-4 font-medium">定制化能力</td>
                  <td className="px-6 py-4 text-gray-600">功能固定，难以定制</td>
                  <td className="px-6 py-4 text-purple-600 font-semibold">完全可定制，插件化架构</td>
                </tr>
                <tr>
                  <td className="px-6 py-4 font-medium">隐私保护</td>
                  <td className="px-6 py-4 text-gray-600">数据上传云端</td>
                  <td className="px-6 py-4 text-purple-600 font-semibold">本地运行，数据完全掌控</td>
                </tr>
                <tr>
                  <td className="px-6 py-4 font-medium">多模型支持</td>
                  <td className="px-6 py-4 text-gray-600">绑定单一模型</td>
                  <td className="px-6 py-4 text-purple-600 font-semibold">支持所有主流模型</td>
                </tr>
                <tr>
                  <td className="px-6 py-4 font-medium">开源性</td>
                  <td className="px-6 py-4 text-gray-600">闭源，黑盒</td>
                  <td className="px-6 py-4 text-purple-600 font-semibold">完全开源，MIT协议</td>
                </tr>
                <tr>
                  <td className="px-6 py-4 font-medium">记忆能力</td>
                  <td className="px-6 py-4 text-gray-600">有限或无记忆</td>
                  <td className="px-6 py-4 text-purple-600 font-semibold">分层记忆架构</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* 开发资源 */}
      <section className="py-16 px-4 bg-gray-50">
        <div className="max-w-6xl mx-auto text-center">
          <h2 className="text-3xl font-bold mb-12">快速开始</h2>
          
          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-white p-8 rounded-xl shadow-md card-hover">
              <BookOpen className="w-12 h-12 text-purple-600 mx-auto mb-4" />
              <h3 className="text-xl font-semibold mb-3">快速开始指南</h3>
              <p className="text-gray-600 mb-4">5分钟快速上手OpenClaw</p>
              <a href="/docs" className="text-purple-600 hover:underline">查看文档 →</a>
            </div>
            
            <div className="bg-white p-8 rounded-xl shadow-md card-hover">
              <Code className="w-12 h-12 text-purple-600 mx-auto mb-4" />
              <h3 className="text-xl font-semibold mb-3">API文档</h3>
              <p className="text-gray-600 mb-4">完整的API参考文档</p>
              <a href="#" className="text-purple-600 hover:underline">查看API →</a>
            </div>
            
            <div className="bg-white p-8 rounded-xl shadow-md card-hover">
              <Globe className="w-12 h-12 text-purple-600 mx-auto mb-4" />
              <h3 className="text-xl font-semibold mb-3">GitHub仓库</h3>
              <p className="text-gray-600 mb-4">源代码和问题反馈</p>
              <a href="https://github.com/geekan/MetaGPT" target="_blank" rel="noopener noreferrer" className="text-purple-600 hover:underline">访问GitHub →</a>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

function FeatureCard({ icon, title, description }: { icon: React.ReactNode; title: string; description: string }) {
  return (
    <div className="bg-white p-6 rounded-xl shadow-md card-hover">
      <div className="mb-4">{icon}</div>
      <h3 className="text-xl font-semibold mb-2">{title}</h3>
      <p className="text-gray-600">{description}</p>
    </div>
  )
}
