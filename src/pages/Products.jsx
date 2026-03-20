import { useEffect } from 'react'
import { Link } from 'react-router-dom'

function Products() {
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

  const products = [
    {
      id: 1,
      icon: '📊',
      title: '智云数据平台',
      subtitle: 'DataCloud Platform',
      description: '一站式大数据处理与分析平台，支持海量数据实时处理，提供可视化数据洞察，助力企业数据驱动决策。',
      features: ['实时数据处理', '可视化报表', '智能预警', '多数据源接入'],
      price: '¥9,999',
      period: '/月起',
      popular: true,
    },
    {
      id: 2,
      icon: '🤖',
      title: 'AI 智能助手',
      subtitle: 'AI Assistant Pro',
      description: '基于大语言模型的企业智能助手，支持智能客服、文档生成、代码辅助等多种场景，提升工作效率。',
      features: ['智能对话', '文档生成', '代码辅助', '知识库管理'],
      price: '¥4,999',
      period: '/月起',
      popular: false,
    },
    {
      id: 3,
      icon: '☁️',
      title: '云原生架构',
      subtitle: 'CloudNative Stack',
      description: '弹性可扩展的云端基础设施，支持容器化部署、自动扩缩容，为业务增长提供强劲动力。',
      features: ['容器编排', '自动扩缩容', '微服务架构', 'DevOps集成'],
      price: '¥14,999',
      period: '/月起',
      popular: false,
    },
    {
      id: 4,
      icon: '🔒',
      title: '企业安全网关',
      subtitle: 'SecureGateway',
      description: '全方位企业网络安全解决方案，提供零信任架构、威胁检测、数据防泄漏等多重安全保障。',
      features: ['零信任架构', '威胁检测', '数据防泄漏', '访问控制'],
      price: '¥7,999',
      period: '/月起',
      popular: false,
    },
    {
      id: 5,
      icon: '🔗',
      title: 'API 开放平台',
      subtitle: 'API Gateway',
      description: '统一的 API 管理与开放平台，支持 API 设计、发布、监控和 monetization，加速业务创新。',
      features: ['API 设计', '流量控制', '监控分析', '开发者门户'],
      price: '¥3,999',
      period: '/月起',
      popular: false,
    },
    {
      id: 6,
      icon: '📱',
      title: '移动开发平台',
      subtitle: 'MobileDev Suite',
      description: '跨平台移动应用开发解决方案，一套代码同时支持 iOS 和 Android，大幅降低开发成本。',
      features: ['跨平台开发', '热更新', '性能监控', '推送服务'],
      price: '¥5,999',
      period: '/月起',
      popular: false,
    },
  ]

  const solutions = [
    {
      title: '金融科技',
      description: '为金融机构提供安全合规的技术解决方案',
      image: '🏦',
    },
    {
      title: '智能制造',
      description: '助力制造业实现数字化转型和智能化升级',
      image: '🏭',
    },
    {
      title: '新零售',
      description: '全渠道零售解决方案，提升消费者体验',
      image: '🛒',
    },
    {
      title: '医疗健康',
      description: '医疗信息化解决方案，提高医疗服务质量',
      image: '🏥',
    },
  ]

  return (
    <div className="products-page">
      {/* Hero Section */}
      <section className="products-hero">
        <div className="grid-pattern"></div>
        <div className="gradient-orb orb-1"></div>
        <div className="container">
          <div className="hero-content animate-on-scroll">
            <h1>产品与服务</h1>
            <p>为企业提供全方位的数字化解决方案，助力业务创新与增长</p>
          </div>
        </div>
      </section>

      {/* Products Grid */}
      <section className="products-list section">
        <div className="container">
          <h2 className="section-title animate-on-scroll">核心产品</h2>
          <p className="section-subtitle animate-on-scroll">
            选择适合您业务需求的产品，开启数字化转型之旅
          </p>
          <div className="products-grid">
            {products.map((product, index) => (
              <div 
                key={product.id} 
                className={`product-detail-card animate-on-scroll ${product.popular ? 'popular' : ''}`}
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                {product.popular && <span className="popular-badge">热门推荐</span>}
                <div className="product-header">
                  <div className="product-icon">{product.icon}</div>
                  <div className="product-titles">
                    <h3>{product.title}</h3>
                    <span className="product-subtitle">{product.subtitle}</span>
                  </div>
                </div>
                <p className="product-desc">{product.description}</p>
                <ul className="product-features">
                  {product.features.map((feature, idx) => (
                    <li key={idx}>
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <polyline points="20 6 9 17 4 12" />
                      </svg>
                      {feature}
                    </li>
                  ))}
                </ul>
                <div className="product-footer">
                  <div className="product-price">
                    <span className="price">{product.price}</span>
                    <span className="period">{product.period}</span>
                  </div>
                  <Link to="/contact" className="btn btn-primary">
                    立即咨询
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Solutions Section */}
      <section className="solutions section">
        <div className="container">
          <h2 className="section-title animate-on-scroll">行业解决方案</h2>
          <p className="section-subtitle animate-on-scroll">
            深耕行业场景，为不同领域提供专业的数字化解决方案
          </p>
          <div className="solutions-grid">
            {solutions.map((solution, index) => (
              <div key={index} className="solution-card animate-on-scroll" style={{ animationDelay: `${index * 0.1}s` }}>
                <div className="solution-image">{solution.image}</div>
                <h3>{solution.title}</h3>
                <p>{solution.description}</p>
                <Link to="/contact" className="solution-link">
                  了解详情
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M5 12h14M12 5l7 7-7 7" />
                  </svg>
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="products-cta">
        <div className="container">
          <div className="cta-box animate-on-scroll">
            <div className="cta-text">
              <h3>需要定制化解决方案？</h3>
              <p>我们的专家团队将为您量身定制最适合的技术方案</p>
            </div>
            <Link to="/contact" className="btn btn-primary btn-large">
              联系我们
            </Link>
          </div>
        </div>
      </section>

      <style>{`
        /* Products Hero */
        .products-hero {
          position: relative;
          padding: 160px 0 100px;
          background: var(--bg-dark);
          overflow: hidden;
        }

        .products-hero .orb-1 {
          width: 500px;
          height: 500px;
          background: var(--primary-color);
          top: -200px;
          right: -100px;
        }

        .products-hero .hero-content {
          text-align: center;
          position: relative;
          z-index: 1;
        }

        .products-hero h1 {
          font-size: 3.5rem;
          font-weight: 700;
          margin-bottom: 20px;
          background: var(--gradient-primary);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
        }

        .products-hero p {
          font-size: 1.25rem;
          color: var(--text-secondary);
          max-width: 600px;
          margin: 0 auto;
        }

        /* Products List */
        .products-list {
          background: var(--bg-dark);
        }

        .products-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 24px;
        }

        .product-detail-card {
          background: var(--bg-card);
          border: 1px solid var(--border-color);
          border-radius: 20px;
          padding: 32px;
          position: relative;
          transition: all 0.3s ease;
        }

        .product-detail-card:hover {
          transform: translateY(-4px);
          border-color: var(--primary-color);
          box-shadow: var(--shadow-glow);
        }

        .product-detail-card.popular {
          border-color: var(--primary-color);
          box-shadow: 0 0 0 1px var(--primary-color);
        }

        .popular-badge {
          position: absolute;
          top: -1px;
          right: 24px;
          background: var(--gradient-primary);
          color: white;
          font-size: 12px;
          font-weight: 600;
          padding: 6px 16px;
          border-radius: 0 0 8px 8px;
        }

        .product-header {
          display: flex;
          align-items: center;
          gap: 16px;
          margin-bottom: 20px;
        }

        .product-icon {
          font-size: 2.5rem;
          width: 64px;
          height: 64px;
          background: rgba(37, 99, 235, 0.1);
          border-radius: 16px;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .product-titles h3 {
          font-size: 1.25rem;
          font-weight: 600;
          color: var(--text-primary);
          margin-bottom: 4px;
        }

        .product-subtitle {
          font-size: 13px;
          color: var(--text-secondary);
          text-transform: uppercase;
          letter-spacing: 0.5px;
        }

        .product-desc {
          font-size: 14px;
          color: var(--text-secondary);
          line-height: 1.6;
          margin-bottom: 24px;
        }

        .product-features {
          list-style: none;
          margin-bottom: 24px;
        }

        .product-features li {
          display: flex;
          align-items: center;
          gap: 10px;
          font-size: 14px;
          color: var(--text-primary);
          margin-bottom: 10px;
        }

        .product-features svg {
          width: 18px;
          height: 18px;
          color: #10b981;
          flex-shrink: 0;
        }

        .product-footer {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding-top: 20px;
          border-top: 1px solid var(--border-color);
        }

        .product-price {
          display: flex;
          align-items: baseline;
          gap: 4px;
        }

        .product-price .price {
          font-size: 1.5rem;
          font-weight: 700;
          color: var(--text-primary);
        }

        .product-price .period {
          font-size: 14px;
          color: var(--text-secondary);
        }

        /* Solutions Section */
        .solutions {
          background: var(--bg-card);
        }

        .solutions-grid {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 24px;
        }

        .solution-card {
          background: var(--bg-dark);
          border: 1px solid var(--border-color);
          border-radius: 16px;
          padding: 32px 24px;
          text-align: center;
          transition: all 0.3s ease;
        }

        .solution-card:hover {
          transform: translateY(-4px);
          border-color: var(--primary-color);
        }

        .solution-image {
          font-size: 3rem;
          margin-bottom: 20px;
        }

        .solution-card h3 {
          font-size: 1.125rem;
          font-weight: 600;
          color: var(--text-primary);
          margin-bottom: 12px;
        }

        .solution-card p {
          font-size: 14px;
          color: var(--text-secondary);
          margin-bottom: 20px;
          line-height: 1.6;
        }

        .solution-link {
          display: inline-flex;
          align-items: center;
          gap: 6px;
          color: var(--primary-light);
          font-weight: 500;
          font-size: 14px;
          transition: gap 0.3s ease;
        }

        .solution-link:hover {
          gap: 10px;
        }

        .solution-link svg {
          width: 16px;
          height: 16px;
        }

        /* Products CTA */
        .products-cta {
          background: var(--bg-dark);
          padding: 60px 0 100px;
        }

        .cta-box {
          background: var(--bg-card);
          border: 1px solid var(--border-color);
          border-radius: 20px;
          padding: 48px;
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 40px;
        }

        .cta-text h3 {
          font-size: 1.5rem;
          font-weight: 600;
          color: var(--text-primary);
          margin-bottom: 8px;
        }

        .cta-text p {
          color: var(--text-secondary);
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
          .products-grid {
            grid-template-columns: repeat(2, 1fr);
          }

          .solutions-grid {
            grid-template-columns: repeat(2, 1fr);
          }
        }

        @media (max-width: 768px) {
          .products-hero {
            padding: 120px 0 60px;
          }

          .products-hero h1 {
            font-size: 2.25rem;
          }

          .products-grid {
            grid-template-columns: 1fr;
          }

          .solutions-grid {
            grid-template-columns: 1fr;
          }

          .cta-box {
            flex-direction: column;
            text-align: center;
            padding: 32px;
          }

          .product-footer {
            flex-direction: column;
            gap: 16px;
            align-items: stretch;
          }

          .product-footer .btn {
            width: 100%;
          }
        }
      `}</style>
    </div>
  )
}

export default Products
