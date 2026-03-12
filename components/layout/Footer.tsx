import Link from 'next/link'
import { Github, Twitter, Mail } from 'lucide-react'

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300 py-12 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="grid md:grid-cols-4 gap-8 mb-8">
          {/* Brand */}
          <div>
            <h3 className="text-2xl font-bold text-white mb-4">OpenClaw</h3>
            <p className="text-sm">
              AI智能体框架的未来，GitHub 24.8万星标，登顶榜首
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-semibold text-white mb-4">快速链接</h4>
            <ul className="space-y-2 text-sm">
              <li><Link href="/about" className="hover:text-purple-400 transition-colors">技术介绍</Link></li>
              <li><Link href="/scenarios" className="hover:text-purple-400 transition-colors">应用场景</Link></li>
              <li><Link href="/products" className="hover:text-purple-400 transition-colors">产品对比</Link></li>
              <li><Link href="/demo" className="hover:text-purple-400 transition-colors">在线体验</Link></li>
            </ul>
          </div>

          {/* Resources */}
          <div>
            <h4 className="font-semibold text-white mb-4">资源</h4>
            <ul className="space-y-2 text-sm">
              <li><Link href="/docs" className="hover:text-purple-400 transition-colors">文档中心</Link></li>
              <li><a href="https://github.com/geekan/MetaGPT" target="_blank" rel="noopener noreferrer" className="hover:text-purple-400 transition-colors">GitHub仓库</a></li>
              <li><a href="#" className="hover:text-purple-400 transition-colors">API参考</a></li>
              <li><a href="#" className="hover:text-purple-400 transition-colors">更新日志</a></li>
            </ul>
          </div>

          {/* Social */}
          <div>
            <h4 className="font-semibold text-white mb-4">关注我们</h4>
            <div className="flex gap-4">
              <a href="https://github.com/geekan/MetaGPT" target="_blank" rel="noopener noreferrer" className="hover:text-purple-400 transition-colors">
                <Github className="w-5 h-5" />
              </a>
              <a href="#" className="hover:text-purple-400 transition-colors">
                <Twitter className="w-5 h-5" />
              </a>
              <a href="#" className="hover:text-purple-400 transition-colors">
                <Mail className="w-5 h-5" />
              </a>
            </div>
          </div>
        </div>

        {/* Copyright */}
        <div className="border-t border-gray-800 pt-8 text-center text-sm">
          <p>&copy; 2025 OpenClaw. All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}
