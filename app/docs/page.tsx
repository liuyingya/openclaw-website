import { BookOpen, Code, Zap, HelpCircle, ExternalLink } from 'lucide-react'

export default function DocsPage() {
  return (
    <div className="min-h-screen pt-16">
      {/* Hero */}
      <section className="hero-gradient text-white py-20 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-6">文档中心</h1>
          <p className="text-xl text-gray-100">
            完整的开发文档和资源链接
          </p>
        </div>
      </section>

      {/* 快速开始 */}
      <section className="py-16 px-4">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-bold mb-12 text-center">快速开始</h2>
          
          <div className="grid md:grid-cols-2 gap-8">
            <div className="bg-white rounded-xl shadow-lg p-8 card-hover">
              <div className="flex items-center gap-3 mb-4">
                <Zap className="w-8 h-8 text-purple-600" />
                <h3 className="text-2xl font-semibold">5分钟快速上手</h3>
              </div>
              <p className="text-gray-600 mb-6">
                通过简单的步骤快速部署您的第一个 OpenClaw 应用
              </p>
              <a 
                href="https://github.com/geekan/MetaGPT#quick-start" 
                target="_blank" 
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-purple-600 hover:underline font-medium"
              >
                查看快速开始指南
                <ExternalLink className="w-4 h-4" />
              </a>
            </div>

            <div className="bg-white rounded-xl shadow-lg p-8 card-hover">
              <div className="flex items-center gap-3 mb-4">
                <Code className="w-8 h-8 text-purple-600" />
                <h3 className="text-2xl font-semibold">安装指南</h3>
              </div>
              <p className="text-gray-600 mb-6">
                详细的安装配置说明，支持多种操作系统
              </p>
              <a 
                href="https://github.com/geekan/MetaGPT#installation" 
                target="_blank" 
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-purple-600 hover:underline font-medium"
              >
                查看安装文档
                <ExternalLink className="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* 文档链接 */}
      <section className="py-16 px-4 bg-gray-50">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-bold mb-12 text-center">核心文档</h2>
          
          <div className="grid md:grid-cols-3 gap-6">
            <DocCard
              icon={<BookOpen className="w-8 h-8 text-purple-600" />}
              title="API文档"
              description="完整的API参考文档，包含所有接口说明"
              link="https://github.com/geekan/MetaGPT/blob/main/docs/API.md"
            />
            <DocCard
              icon={<Code className="w-8 h-8 text-purple-600" />}
              title="开发指南"
              description="架构设计、最佳实践、开发规范"
              link="https://github.com/geekan/MetaGPT/tree/main/docs"
            />
            <DocCard
              icon={<HelpCircle className="w-8 h-8 text-purple-600" />}
              title="常见问题"
              description="FAQ和问题排查指南"
              link="https://github.com/geekan/MetaGPT#faq"
            />
          </div>
        </div>
      </section>

      {/* 资源链接 */}
      <section className="py-16 px-4">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-bold mb-12 text-center">相关资源</h2>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            <ResourceLink 
              title="GitHub仓库"
              description="源代码和问题反馈"
              url="https://github.com/geekan/MetaGPT"
            />
            <ResourceLink 
              title="更新日志"
              description="版本更新记录"
              url="https://github.com/geekan/MetaGPT/releases"
            />
            <ResourceLink 
              title="示例代码"
              description="57个真实应用案例"
              url="https://github.com/geekan/MetaGPT/tree/main/examples"
            />
            <ResourceLink 
              title="社区讨论"
              description="加入开发者社区"
              url="https://github.com/geekan/MetaGPT/discussions"
            />
          </div>
        </div>
      </section>

      {/* 学习路径 */}
      <section className="py-16 px-4 bg-gray-50">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl font-bold mb-12 text-center">学习路径</h2>
          
          <div className="space-y-6">
            <div className="flex items-start gap-4 bg-white p-6 rounded-xl shadow-md">
              <div className="w-10 h-10 bg-purple-600 text-white rounded-full flex items-center justify-center font-bold flex-shrink-0">
                1
              </div>
              <div>
                <h3 className="text-xl font-semibold mb-2">快速开始</h3>
                <p className="text-gray-600">
                  完成安装配置，运行第一个示例程序，了解基本概念
                </p>
              </div>
            </div>
            
            <div className="flex items-start gap-4 bg-white p-6 rounded-xl shadow-md">
              <div className="w-10 h-10 bg-purple-600 text-white rounded-full flex items-center justify-center font-bold flex-shrink-0">
                2
              </div>
              <div>
                <h3 className="text-xl font-semibold mb-2">核心概念</h3>
                <p className="text-gray-600">
                  学习智能体、技能、记忆系统等核心概念和架构设计
                </p>
              </div>
            </div>
            
            <div className="flex items-start gap-4 bg-white p-6 rounded-xl shadow-md">
              <div className="w-10 h-10 bg-purple-600 text-white rounded-full flex items-center justify-center font-bold flex-shrink-0">
                3
              </div>
              <div>
                <h3 className="text-xl font-semibold mb-2">进阶开发</h3>
                <p className="text-gray-600">
                  开发自定义技能，集成第三方服务，优化性能
                </p>
              </div>
            </div>
            
            <div className="flex items-start gap-4 bg-white p-6 rounded-xl shadow-md">
              <div className="w-10 h-10 bg-purple-600 text-white rounded-full flex items-center justify-center font-bold flex-shrink-0">
                4
              </div>
              <div>
                <h3 className="text-xl font-semibold mb-2">实战应用</h3>
                <p className="text-gray-600">
                  参考57个真实案例，构建自己的AI助手应用
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 px-4 bg-purple-600 text-white text-center">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl font-bold mb-4">需要帮助？</h2>
          <p className="text-lg mb-8 text-purple-100">
            加入社区讨论或提交Issue获取支持
          </p>
          <a 
            href="https://github.com/geekan/MetaGPT/discussions" 
            target="_blank" 
            rel="noopener noreferrer"
            className="inline-block px-8 py-4 bg-white text-purple-600 font-semibold rounded-lg hover:bg-gray-100 transition-all"
          >
            加入社区讨论
          </a>
        </div>
      </section>
    </div>
  )
}

function DocCard({ icon, title, description, link }: { 
  icon: React.ReactNode; 
  title: string; 
  description: string;
  link: string;
}) {
  return (
    <a 
      href={link}
      target="_blank"
      rel="noopener noreferrer"
      className="bg-white p-6 rounded-xl shadow-md card-hover block"
    >
      <div className="mb-4">{icon}</div>
      <h3 className="text-xl font-semibold mb-2">{title}</h3>
      <p className="text-gray-600 mb-4">{description}</p>
      <span className="text-purple-600 font-medium flex items-center gap-2">
        查看文档
        <ExternalLink className="w-4 h-4" />
      </span>
    </a>
  )
}

function ResourceLink({ title, description, url }: { title: string; description: string; url: string }) {
  return (
    <a 
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      className="block bg-white p-6 rounded-xl shadow-md card-hover hover:shadow-xl"
    >
      <h3 className="text-lg font-semibold mb-2">{title}</h3>
      <p className="text-gray-600 text-sm">{description}</p>
    </a>
  )
}
