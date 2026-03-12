import { Check, X } from 'lucide-react'

export default function ProductsPage() {
  const products = [
    {
      name: 'OpenClaw',
      stars: '24.8万',
      openSource: true,
      features: {
        customization: true,
        multiModel: true,
        memory: true,
        privacy: true,
        plugin: true,
        free: true
      }
    },
    {
      name: 'AutoGPT',
      stars: '15.2万',
      openSource: true,
      features: {
        customization: true,
        multiModel: false,
        memory: false,
        privacy: true,
        plugin: false,
        free: true
      }
    },
    {
      name: 'ChatGPT',
      stars: '-',
      openSource: false,
      features: {
        customization: false,
        multiModel: false,
        memory: true,
        privacy: false,
        plugin: true,
        free: false
      }
    },
    {
      name: 'Claude',
      stars: '-',
      openSource: false,
      features: {
        customization: false,
        multiModel: false,
        memory: true,
        privacy: false,
        plugin: false,
        free: false
      }
    },
    {
      name: 'LangChain',
      stars: '7.5万',
      openSource: true,
      features: {
        customization: true,
        multiModel: true,
        memory: false,
        privacy: true,
        plugin: false,
        free: true
      }
    }
  ]

  return (
    <div className="min-h-screen pt-16">
      {/* Hero */}
      <section className="hero-gradient text-white py-20 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-6">产品对比</h1>
          <p className="text-xl text-gray-100">
            主流AI智能体框架对比分析
          </p>
        </div>
      </section>

      {/* 对比表格 */}
      <section className="py-16 px-4">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-bold mb-12 text-center">功能对比表</h2>
          
          <div className="overflow-x-auto">
            <table className="w-full bg-white rounded-xl shadow-lg overflow-hidden">
              <thead className="bg-purple-600 text-white">
                <tr>
                  <th className="px-6 py-4 text-left">产品名称</th>
                  <th className="px-6 py-4 text-center">GitHub Stars</th>
                  <th className="px-6 py-4 text-center">开源</th>
                  <th className="px-6 py-4 text-center">定制化</th>
                  <th className="px-6 py-4 text-center">多模型支持</th>
                  <th className="px-6 py-4 text-center">分层记忆</th>
                  <th className="px-6 py-4 text-center">隐私保护</th>
                  <th className="px-6 py-4 text-center">插件生态</th>
                  <th className="px-6 py-4 text-center">免费使用</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {products.map((product, index) => (
                  <tr key={index} className={product.name === 'OpenClaw' ? 'bg-purple-50' : ''}>
                    <td className="px-6 py-4">
                      <span className={`font-semibold ${product.name === 'OpenClaw' ? 'text-purple-600' : ''}`}>
                        {product.name}
                      </span>
                      {product.name === 'OpenClaw' && (
                        <span className="ml-2 text-xs bg-purple-600 text-white px-2 py-1 rounded">推荐</span>
                      )}
                    </td>
                    <td className="px-6 py-4 text-center font-semibold">{product.stars}</td>
                    <td className="px-6 py-4 text-center">
                      {product.openSource ? <Check className="w-5 h-5 text-green-600 mx-auto" /> : <X className="w-5 h-5 text-red-400 mx-auto" />}
                    </td>
                    <td className="px-6 py-4 text-center">
                      {product.features.customization ? <Check className="w-5 h-5 text-green-600 mx-auto" /> : <X className="w-5 h-5 text-red-400 mx-auto" />}
                    </td>
                    <td className="px-6 py-4 text-center">
                      {product.features.multiModel ? <Check className="w-5 h-5 text-green-600 mx-auto" /> : <X className="w-5 h-5 text-red-400 mx-auto" />}
                    </td>
                    <td className="px-6 py-4 text-center">
                      {product.features.memory ? <Check className="w-5 h-5 text-green-600 mx-auto" /> : <X className="w-5 h-5 text-red-400 mx-auto" />}
                    </td>
                    <td className="px-6 py-4 text-center">
                      {product.features.privacy ? <Check className="w-5 h-5 text-green-600 mx-auto" /> : <X className="w-5 h-5 text-red-400 mx-auto" />}
                    </td>
                    <td className="px-6 py-4 text-center">
                      {product.features.plugin ? <Check className="w-5 h-5 text-green-600 mx-auto" /> : <X className="w-5 h-5 text-red-400 mx-auto" />}
                    </td>
                    <td className="px-6 py-4 text-center">
                      {product.features.free ? <Check className="w-5 h-5 text-green-600 mx-auto" /> : <X className="w-5 h-5 text-red-400 mx-auto" />}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* 选型建议 */}
      <section className="py-16 px-4 bg-gray-50">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-bold mb-12 text-center">选型建议</h2>
          
          <div className="grid md:grid-cols-2 gap-8">
            <div className="bg-white p-8 rounded-xl shadow-md">
              <h3 className="text-2xl font-semibold mb-4 text-purple-600">适合使用 OpenClaw 的场景</h3>
              <ul className="space-y-3">
                <li className="flex items-start gap-2">
                  <Check className="w-5 h-5 text-green-600 mt-1 flex-shrink-0" />
                  <span>需要深度定制AI助手功能</span>
                </li>
                <li className="flex items-start gap-2">
                  <Check className="w-5 h-5 text-green-600 mt-1 flex-shrink-0" />
                  <span>对数据隐私有严格要求</span>
                </li>
                <li className="flex items-start gap-2">
                  <Check className="w-5 h-5 text-green-600 mt-1 flex-shrink-0" />
                  <span>需要支持多种AI模型</span>
                </li>
                <li className="flex items-start gap-2">
                  <Check className="w-5 h-5 text-green-600 mt-1 flex-shrink-0" />
                  <span>希望构建长期记忆的AI助手</span>
                </li>
                <li className="flex items-start gap-2">
                  <Check className="w-5 h-5 text-green-600 mt-1 flex-shrink-0" />
                  <span>需要丰富的插件生态</span>
                </li>
              </ul>
            </div>

            <div className="bg-white p-8 rounded-xl shadow-md">
              <h3 className="text-2xl font-semibold mb-4 text-gray-800">OpenClaw 的核心优势</h3>
              <ul className="space-y-3">
                <li className="flex items-start gap-2">
                  <span className="w-2 h-2 bg-purple-600 rounded-full mt-2 flex-shrink-0"></span>
                  <span><strong className="text-purple-600">社区最活跃：</strong>24.8万GitHub星标，全球第一</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="w-2 h-2 bg-purple-600 rounded-full mt-2 flex-shrink-0"></span>
                  <span><strong className="text-purple-600">生态最丰富：</strong>100+技能插件，57个真实案例</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="w-2 h-2 bg-purple-600 rounded-full mt-2 flex-shrink-0"></span>
                  <span><strong className="text-purple-600">架构最先进：</strong>分层记忆、事件驱动、插件化</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="w-2 h-2 bg-purple-600 rounded-full mt-2 flex-shrink-0"></span>
                  <span><strong className="text-purple-600">完全开源：</strong>MIT协议，完全免费使用</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 px-4 bg-purple-600 text-white text-center">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl font-bold mb-4">开始使用 OpenClaw</h2>
          <p className="text-lg mb-8 text-purple-100">
            立即体验最强大的AI智能体框架
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a 
              href="/demo" 
              className="px-8 py-4 bg-white text-purple-600 font-semibold rounded-lg hover:bg-gray-100 transition-all"
            >
              在线体验
            </a>
            <a 
              href="/docs" 
              className="px-8 py-4 border-2 border-white text-white font-semibold rounded-lg hover:bg-white hover:text-purple-600 transition-all"
            >
              查看文档
            </a>
          </div>
        </div>
      </section>
    </div>
  )
}
