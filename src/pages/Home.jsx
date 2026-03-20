import { useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'

function Home() {
  const heroRef = useRef(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('animate-in')
          }
        })
      },
      { threshold: 0.1 }
    )

    document.querySelectorAll('.animate-on-scroll').forEach((el) => {
      observer.observe(el)
    })

    return () => observer.disconnect()
  }, [])

  const features = [
    {
      icon: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
          <path d="M3 13h8V3H3v10zm0 8h8v-6H3v6zm10 0h8V11h-8v10zm0-18v6h8V3h-8z" />
        </svg>
      ),
      title: '智能数据分析',
      description: '基于 AI 的实时数据分析，帮助企业洞察业务趋势，做出数据驱动的决策。',
    },
    {
      icon: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
          <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
        </svg>
      ),
      title: '企业级安全',
      description: '采用银行级加密技术，多重身份验证，确保企业数据安全无忧。',
    },
    {
      icon: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
          <path d="M13 10V3L4 14h7v7l9-11h-7z" />
        </svg>
      ),
      title: '极速性能',
      description: '毫秒级响应速度，支持百万级并发，为业务增长提供强劲动力。',
    },
    {
      icon: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
          <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
          <circle cx="9" cy="7" r="4" />
          <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
          <path d="M16 3.13a4 4 0 0 1 0 7.75" />
        </svg>
      ),
      title: '团队协作',
      description: '支持多角色权限管理，实时协作编辑，提升团队工作效率。',
    },
  ]

  const products = [
    {
      title: '智云数据平台',
      description: '一站式大数据处理与分析平台',
      image: '📊',
    },
    {
      title: 'AI 智能助手',
      description: '基于大语言模型的企业智能助手',
      image: '🤖',
    },
    {
      title: '云原生架构',
      description: '弹性可扩展的云端基础设施',
      image: '☁️',
    },
  ]

  return (
    <div className="home">
      {/* Hero Section */}
      <section className="hero" ref={heroRef}>
        <div className="grid-pattern"></div>
        <div className="gradient-orb orb-1"></div>
        <div className="gradient-orb orb-2"></div>
        
        <div className="container hero-container">
          <div className="hero-content">
            <div className="hero-badge animate-on-scroll">
              <span className="badge-dot"></span>
              新一代企业智能平台
            </div>
            <h1 className="hero-title animate-on-scroll">
              数据驱动决策
              <br />
              <span className="gradient-text">智能引领未来</span>
            </h1>
            <p className="hero-description animate-on-scroll">
              智云科技为企业提供全方位的数字化转型解决方案，
              通过人工智能与大数据技术，助力企业实现智能化升级。
            </p>
            <div className="hero-cta animate-on-scroll">
              <Link to="/contact" className="btn btn-primary btn-large">
                免费试用
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M5 12h14M12 5l7 7-7 7" />
                </svg>
              </Link>
              <Link to="/products" className="btn btn-secondary btn-large">
                了解产品
              </Link>
            </div>
            <div className="hero-stats animate-on-scroll">
              <div className="stat-item">
                <span className="stat-number">500+</span>
                <span className="stat-label">企业客户</span>
              </div>
              <div className="stat-item">
                <span className="stat-number">99.9%</span>
                <span className="stat-label">服务可用性</span>
              </div>
              <div className="stat-item">
                <span className="stat-number">24/7</span>
                <span className="stat-label">技术支持</span>
              </div>
            </div>
          </div>
          <div className="hero-visual animate-on-scroll">
            <div className="hero-card">
              <div className="card-header">
                <div className="card-dots">
                  <span></span>
                  <span></span>
                  <span></span>
                </div>
                <span className="card-title">实时数据监控</span>
              </div>
              <div className="card-content">
                <div className="chart-bar">
                  <div className="bar" style={{ height: '60%' }}></div>
                  <div className="bar" style={{ height: '80%' }}></div>
                  <div className="bar active" style={{ height: '95%' }}></div>
                  <div className="bar" style={{ height: '70%' }}></div>
                  <div className="bar" style={{ height: '85%' }}></div>
                </div>
                <div className="metrics">
                  <div className="metric">
                    <span className="metric-label">处理速度</span>
                    <span className="metric-value">+128%</span>
                  </div>
                  <div className="metric">
                    <span className="metric-label">效率提升</span>
                    <span className="metric-value">+85%</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="features section">
        <div className="container">
          <h2 className="section-title animate-on-scroll">核心优势</h2>
          <p className="section-subtitle animate-on-scroll">
            我们提供全面的技术解决方案，帮助企业实现数字化转型
          </p>
          <div className="features-grid">
            {features.map((feature, index) => (
              <div key={index} className="feature-card card animate-on-scroll" style={{ animationDelay: `${index * 0.1}s` }}>
                <div className="feature-icon">{feature.icon}</div>
                <h3 className="feature-title">{feature.title}</h3>
                <p className="feature-description">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Products Section */}
      <section className="products-preview section">
        <div className="container">
          <h2 className="section-title animate-on-scroll">产品服务</h2>
          <p className="section-subtitle animate-on-scroll">
            探索我们的核心产品，找到适合您业务的解决方案
          </p>
          <div className="products-grid">
            {products.map((product, index) => (
              <div key={index} className="product-card animate-on-scroll" style={{ animationDelay: `${index * 0.1}s` }}>
                <div className="product-image">{product.image}</div>
                <h3 className="product-title">{product.title}</h3>
                <p className="product-description">{product.description}</p>
                <Link to="/products" className="product-link">
                  了解更多
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M5 12h14M12 5l7 7-7 7" />
                  </svg>
                </Link>
              </div>
            ))}
          </div>
          <div className="products-cta animate-on-scroll">
            <Link to="/products" className="btn btn-primary">
              查看全部产品
            </Link>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="cta-section">
        <div className="container">
          <div className="cta-content animate-on-scroll">
            <h2>准备好开始数字化转型了吗？</h2>
            <p>立即联系我们，获取专属解决方案和免费试用机会</p>
            <div className="cta-buttons">
              <Link to="/contact" className="btn btn-primary btn-large">
                免费咨询
              </Link>
              <Link to="/contact" className="btn btn-secondary btn-large">
                预约演示
              </Link>
            </div>
          </div>
        </div>
      </section>

      <style>{`
        /* Hero Section */
        .hero {
          position: relative;
          min-height: 100vh;
          display: flex;
          align-items: center;
          padding: 120px 0 80px;
          overflow: hidden;
        }

        .orb-1 {
          width: 600px;
          height: 600px;
          background: var(--primary-color);
          top: -200px;
          right: -200px;
        }

        .orb-2 {
          width: 400px;
          height: 400px;
          background: var(--secondary-color);
          bottom: -100px;
          left: -100px;
        }

        .hero-container {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 80px;
          align-items: center;
          position: relative;
          z-index: 1;
        }

        .hero-badge {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          background: rgba(37, 99, 235, 0.1);
          border: 1px solid rgba(37, 99, 235, 0.2);
          padding: 8px 16px;
          border-radius: 100px;
          font-size: 14px;
          color: var(--primary-light);
          margin-bottom: 24px;
          width: fit-content;
        }

        .badge-dot {
          width: 8px;
          height: 8px;
          background: var(--primary-color);
          border-radius: 50%;
          animation: pulse 2s infinite;
        }

        .hero-title {
          font-size: 4rem;
          font-weight: 700;
          line-height: 1.1;
          margin-bottom: 24px;
          color: var(--text-primary);
        }

        .gradient-text {
          background: var(--gradient-primary);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
        }

        .hero-description {
          font-size: 1.25rem;
          color: var(--text-secondary);
          margin-bottom: 40px;
          max-width: 520px;
          line-height: 1.7;
        }

        .hero-cta {
          display: flex;
          gap: 16px;
          margin-bottom: 48px;
        }

        .hero-cta svg {
          width: 18px;
          height: 18px;
        }

        .hero-stats {
          display: flex;
          gap: 48px;
        }

        .stat-item {
          display: flex;
          flex-direction: column;
        }

        .stat-number {
          font-size: 2rem;
          font-weight: 700;
          color: var(--text-primary);
        }

        .stat-label {
          font-size: 14px;
          color: var(--text-secondary);
        }

        /* Hero Visual */
        .hero-visual {
          display: flex;
          justify-content: center;
          align-items: center;
        }

        .hero-card {
          background: var(--bg-card);
          border: 1px solid var(--border-color);
          border-radius: 20px;
          padding: 28px;
          width: 100%;
          max-width: 400px;
          box-shadow: var(--shadow-lg);
          animation: float 6s ease-in-out infinite;
        }

        .card-header {
          display: flex;
          align-items: center;
          gap: 12px;
          margin-bottom: 24px;
        }

        .card-dots {
          display: flex;
          gap: 6px;
        }

        .card-dots span {
          width: 10px;
          height: 10px;
          border-radius: 50%;
        }

        .card-dots span:nth-child(1) { background: #ef4444; }
        .card-dots span:nth-child(2) { background: #f59e0b; }
        .card-dots span:nth-child(3) { background: #10b981; }

        .card-title {
          font-size: 14px;
          color: var(--text-secondary);
        }

        .card-content {
          display: flex;
          flex-direction: column;
          gap: 24px;
        }

        .chart-bar {
          display: flex;
          align-items: flex-end;
          gap: 12px;
          height: 150px;
          padding: 20px;
          background: rgba(37, 99, 235, 0.05);
          border-radius: 12px;
        }

        .bar {
          flex: 1;
          background: var(--border-color);
          border-radius: 6px;
          transition: all 0.3s ease;
        }

        .bar.active {
          background: var(--gradient-primary);
        }

        .metrics {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 16px;
        }

        .metric {
          background: rgba(255, 255, 255, 0.03);
          padding: 16px;
          border-radius: 12px;
        }

        .metric-label {
          display: block;
          font-size: 12px;
          color: var(--text-secondary);
          margin-bottom: 4px;
        }

        .metric-value {
          font-size: 1.5rem;
          font-weight: 700;
          color: #10b981;
        }

        /* Features Section */
        .features {
          background: var(--bg-dark);
        }

        .features-grid {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 24px;
        }

        .feature-card {
          text-align: center;
        }

        .feature-icon {
          width: 64px;
          height: 64px;
          background: var(--gradient-primary);
          border-radius: 16px;
          display: flex;
          align-items: center;
          justify-content: center;
          margin: 0 auto 20px;
          color: white;
        }

        .feature-icon svg {
          width: 28px;
          height: 28px;
        }

        .feature-title {
          font-size: 1.125rem;
          font-weight: 600;
          margin-bottom: 12px;
          color: var(--text-primary);
        }

        .feature-description {
          font-size: 14px;
          color: var(--text-secondary);
          line-height: 1.6;
        }

        /* Products Section */
        .products-preview {
          background: var(--bg-card);
        }

        .products-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 32px;
          margin-bottom: 48px;
        }

        .product-card {
          background: var(--bg-dark);
          border: 1px solid var(--border-color);
          border-radius: 20px;
          padding: 40px 32px;
          text-align: center;
          transition: all 0.3s ease;
        }

        .product-card:hover {
          transform: translateY(-8px);
          border-color: var(--primary-color);
          box-shadow: var(--shadow-glow);
        }

        .product-image {
          font-size: 4rem;
          margin-bottom: 24px;
        }

        .product-title {
          font-size: 1.25rem;
          font-weight: 600;
          margin-bottom: 12px;
          color: var(--text-primary);
        }

        .product-description {
          font-size: 14px;
          color: var(--text-secondary);
          margin-bottom: 20px;
        }

        .product-link {
          display: inline-flex;
          align-items: center;
          gap: 6px;
          color: var(--primary-light);
          font-weight: 500;
          font-size: 14px;
          transition: gap 0.3s ease;
        }

        .product-link:hover {
          gap: 10px;
        }

        .product-link svg {
          width: 16px;
          height: 16px;
        }

        .products-cta {
          text-align: center;
        }

        /* CTA Section */
        .cta-section {
          background: var(--gradient-primary);
          padding: 100px 0;
          position: relative;
          overflow: hidden;
        }

        .cta-section::before {
          content: '';
          position: absolute;
          inset: 0;
          background: url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.05'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E");
          opacity: 0.5;
        }

        .cta-content {
          position: relative;
          z-index: 1;
          text-align: center;
          max-width: 600px;
          margin: 0 auto;
        }

        .cta-content h2 {
          font-size: 2.5rem;
          font-weight: 700;
          color: white;
          margin-bottom: 16px;
        }

        .cta-content p {
          font-size: 1.125rem;
          color: rgba(255, 255, 255, 0.9);
          margin-bottom: 40px;
        }

        .cta-buttons {
          display: flex;
          gap: 16px;
          justify-content: center;
        }

        .cta-buttons .btn-secondary {
          border-color: rgba(255, 255, 255, 0.3);
          color: white;
        }

        .cta-buttons .btn-secondary:hover {
          background: rgba(255, 255, 255, 0.1);
          border-color: white;
        }

        /* Animation */
        .animate-on-scroll {
          opacity: 0;
          transform: translateY(30px);
          transition: all 0.6s ease;
        }

        .animate-on-scroll.animate-in {
          opacity: 1;
          transform: translateY(0);
        }

        /* Responsive */
        @media (max-width: 1024px) {
          .hero-container {
            grid-template-columns: 1fr;
            gap: 60px;
            text-align: center;
          }

          .hero-title {
            font-size: 3rem;
          }

          .hero-description {
            margin-left: auto;
            margin-right: auto;
          }

          .hero-cta {
            justify-content: center;
          }

          .hero-stats {
            justify-content: center;
          }

          .features-grid {
            grid-template-columns: repeat(2, 1fr);
          }

          .products-grid {
            grid-template-columns: repeat(2, 1fr);
          }
        }

        @media (max-width: 768px) {
          .hero {
            padding: 100px 0 60px;
          }

          .hero-title {
            font-size: 2.25rem;
          }

          .hero-description {
            font-size: 1rem;
          }

          .hero-cta {
            flex-direction: column;
            align-items: center;
          }

          .hero-stats {
            flex-direction: column;
            gap: 24px;
          }

          .features-grid {
            grid-template-columns: 1fr;
          }

          .products-grid {
            grid-template-columns: 1fr;
          }

          .cta-content h2 {
            font-size: 1.875rem;
          }

          .cta-buttons {
            flex-direction: column;
            align-items: center;
          }
        }
      `}</style>
    </div>
  )
}

export default Home
