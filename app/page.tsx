import Link from 'next/link'
import { Github, Star, GitFork, Users, Zap, Shield, Globe, Code } from 'lucide-react'

export default function Home() {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="hero-gradient text-white py-20 px-4">
        <div className="max-w-6xl mx-auto text-center">
          <h1 className="text-5xl md:text-7xl font-bold mb-6 animate-fade-in">
            OpenClaw
          </h1>
          <p className="text-xl md:text-2xl mb-4 text-gray-100">
            AI智能体框架的未来
          </p>
          <p className="text-lg mb-8 text-gray-200">
            GitHub 24.8万星标，登顶榜首
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
            <Link 
              href="/demo"
              className="px-8 py-4 bg-white text-purple-600 font-semibold rounded-lg hover:bg-gray-100 transition-all"
            >
              立即体验
            </Link>
            <Link 
              href="/docs"
              className="px-8 py-4 border-2 border-white text-white font-semibold rounded-lg hover:bg-white hover:text-purple-600 transition-all"
            >
              查看文档
            </Link>
          </div>

          {/* GitHub Stats */}
          <div className="flex flex-wrap justify-center gap-8 text-lg">
            <div className="flex items-center gap-2">
              <Star className="w-5 h-5" />
              <span>24.8万 Stars</span>
            </div>
            <div className="flex items-center gap-2">
              <GitFork className="w-5 h-5" />
              <span>3.2万 Forks</span>
            </div>
            <div className="flex items-center gap-2">
              <Users className="w-5 h-5" />
              <span>1000+ Contributors</span>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 px-4 bg-gray-50">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-bold text-center mb-16">核心亮点</h2>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            <FeatureCard 
              icon={<Star className="w-10 h-10 text-purple-600" />}
              title="24.8万 GitHub星标"
              description="全球最受欢迎的AI智能体框架，登顶GitHub榜首"
            />
            <FeatureCard 
              icon={<Zap className="w-10 h-10 text-purple-600" />}
              title="57个真实应用案例"
              description="覆盖办公提效、内容生产、数据处理等多个领域"
            />
            <FeatureCard 
              icon={<Globe className="w-10 h-10 text-purple-600" />}
              title="支持所有主流平台"
              description="Windows、macOS、Linux全平台支持，开箱即用"
            />
            <FeatureCard 
              icon={<Code className="w-10 h-10 text-purple-600" />}
              title="开源免费"
              description="完全开源，MIT协议，自由使用和二次开发"
            />
          </div>
        </div>
      </section>

      {/* Navigation Cards */}
      <section className="py-20 px-4">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-bold text-center mb-16">快速导航</h2>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            <NavCard 
              title="技术介绍"
              description="深入了解OpenClaw的架构和核心特点"
              href="/about"
            />
            <NavCard 
              title="应用场景"
              description="探索57个真实应用案例"
              href="/scenarios"
            />
            <NavCard 
              title="产品对比"
              description="与其他AI框架对比分析"
              href="/products"
            />
            <NavCard 
              title="在线体验"
              description="立即体验OpenClaw的强大功能"
              href="/demo"
            />
            <NavCard 
              title="文档中心"
              description="完整的开发文档和API参考"
              href="/docs"
            />
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 px-4 bg-purple-600 text-white">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-4 gap-8 text-center">
            <StatCard number="100+" label="技能数量" />
            <StatCard number="10+" label="集成产品" />
            <StatCard number="50万+" label="社区成员" />
            <StatCard number="57" label="应用场景" />
          </div>
        </div>
      </section>
    </div>
  )
}

function FeatureCard({ icon, title, description }: { icon: React.ReactNode; title: string; description: string }) {
  return (
    <div className="bg-white p-6 rounded-xl shadow-lg card-hover">
      <div className="mb-4">{icon}</div>
      <h3 className="text-xl font-semibold mb-2">{title}</h3>
      <p className="text-gray-600">{description}</p>
    </div>
  )
}

function NavCard({ title, description, href }: { title: string; description: string; href: string }) {
  return (
    <Link href={href} className="block bg-white p-6 rounded-xl shadow-md card-hover hover:shadow-xl">
      <h3 className="text-xl font-semibold mb-2">{title}</h3>
      <p className="text-gray-600">{description}</p>
    </Link>
  )
}

function StatCard({ number, label }: { number: string; label: string }) {
  return (
    <div>
      <div className="text-4xl md:text-5xl font-bold mb-2">{number}</div>
      <div className="text-lg text-purple-100">{label}</div>
    </div>
  )
}
