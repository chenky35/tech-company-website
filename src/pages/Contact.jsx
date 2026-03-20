import { useState, useEffect } from 'react'

function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    company: '',
    email: '',
    message: '',
    product: '',
  })
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitStatus, setSubmitStatus] = useState(null)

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

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({ ...prev, [name]: value }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setIsSubmitting(true)
    
    // 模拟提交
    await new Promise(resolve => setTimeout(resolve, 1500))
    
    setSubmitStatus('success')
    setIsSubmitting(false)
    setFormData({
      name: '',
      phone: '',
      company: '',
      email: '',
      message: '',
      product: '',
    })

    // 3秒后清除状态
    setTimeout(() => setSubmitStatus(null), 5000)
  }

  const contactInfo = [
    {
      icon: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
          <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
        </svg>
      ),
      title: '电话咨询',
      content: '400-888-9999',
      description: '工作日 9:00-18:00',
    },
    {
      icon: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
          <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
          <polyline points="22,6 12,13 2,6" />
        </svg>
      ),
      title: '邮件联系',
      content: 'contact@zhiyun.com',
      description: '24小时内回复',
    },
    {
      icon: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
          <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
          <circle cx="12" cy="10" r="3" />
        </svg>
      ),
      title: '公司地址',
      content: '北京市朝阳区科技园区',
      description: 'A座 18 层',
    },
  ]

  const products = [
    { value: '', label: '请选择感兴趣的产品' },
    { value: 'datacloud', label: '智云数据平台' },
    { value: 'ai-assistant', label: 'AI 智能助手' },
    { value: 'cloudnative', label: '云原生架构' },
    { value: 'security', label: '企业安全网关' },
    { value: 'api', label: 'API 开放平台' },
    { value: 'mobile', label: '移动开发平台' },
    { value: 'other', label: '其他/定制需求' },
  ]

  return (
    <div className="contact-page">
      {/* Hero Section */}
      <section className="contact-hero">
        <div className="grid-pattern"></div>
        <div className="gradient-orb orb-1"></div>
        <div className="container">
          <div className="hero-content animate-on-scroll">
            <h1>联系我们</h1>
            <p>期待与您的合作，让我们一起探讨如何助力您的业务发展</p>
          </div>
        </div>
      </section>

      {/* Contact Info Cards */}
      <section className="contact-info section">
        <div className="container">
          <div className="info-grid">
            {contactInfo.map((info, index) => (
              <div key={index} className="info-card animate-on-scroll" style={{ animationDelay: `${index * 0.1}s` }}>
                <div className="info-icon">{info.icon}</div>
                <h3>{info.title}</h3>
                <p className="info-content">{info.content}</p>
                <p className="info-desc">{info.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Form Section */}
      <section className="contact-form-section section">
        <div className="container">
          <div className="form-wrapper animate-on-scroll">
            <div className="form-header">
              <h2>预约咨询</h2>
              <p>填写以下信息，我们的专业顾问将在24小时内与您联系</p>
            </div>

            {submitStatus === 'success' && (
              <div className="success-message">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
                  <polyline points="22 4 12 14.01 9 11.01" />
                </svg>
                <div>
                  <h4>提交成功！</h4>
                  <p>感谢您的咨询，我们将尽快与您联系。</p>
                </div>
              </div>
            )}

            <form onSubmit={handleSubmit} className="contact-form">
              <div className="form-row">
                <div className="form-group">
                  <label className="form-label" htmlFor="name">
                    姓名 <span className="required">*</span>
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    className="form-input"
                    placeholder="请输入您的姓名"
                    value={formData.name}
                    onChange={handleChange}
                    required
                  />
                </div>
                <div className="form-group">
                  <label className="form-label" htmlFor="phone">
                    电话 <span className="required">*</span>
                  </label>
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    className="form-input"
                    placeholder="请输入您的联系电话"
                    value={formData.phone}
                    onChange={handleChange}
                    required
                  />
                </div>
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label className="form-label" htmlFor="company">
                    公司名称 <span className="required">*</span>
                  </label>
                  <input
                    type="text"
                    id="company"
                    name="company"
                    className="form-input"
                    placeholder="请输入您的公司名称"
                    value={formData.company}
                    onChange={handleChange}
                    required
                  />
                </div>
                <div className="form-group">
                  <label className="form-label" htmlFor="email">
                    邮箱
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    className="form-input"
                    placeholder="请输入您的邮箱地址"
                    value={formData.email}
                    onChange={handleChange}
                  />
                </div>
              </div>

              <div className="form-group">
                <label className="form-label" htmlFor="product">
                  感兴趣的产品
                </label>
                <select
                  id="product"
                  name="product"
                  className="form-input"
                  value={formData.product}
                  onChange={handleChange}
                >
                  {products.map((product) => (
                    <option key={product.value} value={product.value}>
                      {product.label}
                    </option>
                  ))}
                </select>
              </div>

              <div className="form-group">
                <label className="form-label" htmlFor="message">
                  咨询内容
                </label>
                <textarea
                  id="message"
                  name="message"
                  className="form-input"
                  rows="4"
                  placeholder="请描述您的需求或问题..."
                  value={formData.message}
                  onChange={handleChange}
                />
              </div>

              <button 
                type="submit" 
                className="btn btn-primary btn-large submit-btn"
                disabled={isSubmitting}
              >
                {isSubmitting ? (
                  <>
                    <span className="spinner"></span>
                    提交中...
                  </>
                ) : (
                  '提交咨询'
                )}
              </button>
            </form>
          </div>
        </div>
      </section>

      {/* Map Section */}
      <section className="map-section">
        <div className="map-placeholder">
          <div className="map-content">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
              <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
              <circle cx="12" cy="10" r="3" />
            </svg>
            <h3>智云科技总部</h3>
            <p>北京市朝阳区科技园区 A座 18 层</p>
          </div>
        </div>
      </section>

      <style>{`
        /* Contact Hero */
        .contact-hero {
          position: relative;
          padding: 160px 0 100px;
          background: var(--bg-dark);
          overflow: hidden;
        }

        .contact-hero .orb-1 {
          width: 500px;
          height: 500px;
          background: var(--secondary-color);
          top: -200px;
          left: -100px;
        }

        .contact-hero .hero-content {
          text-align: center;
          position: relative;
          z-index: 1;
        }

        .contact-hero h1 {
          font-size: 3.5rem;
          font-weight: 700;
          margin-bottom: 20px;
          background: var(--gradient-primary);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
        }

        .contact-hero p {
          font-size: 1.25rem;
          color: var(--text-secondary);
          max-width: 600px;
          margin: 0 auto;
        }

        /* Contact Info */
        .contact-info {
          background: var(--bg-dark);
          padding-top: 0;
        }

        .info-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 24px;
        }

        .info-card {
          background: var(--bg-card);
          border: 1px solid var(--border-color);
          border-radius: 20px;
          padding: 40px 32px;
          text-align: center;
          transition: all 0.3s ease;
        }

        .info-card:hover {
          transform: translateY(-4px);
          border-color: var(--primary-color);
          box-shadow: var(--shadow-glow);
        }

        .info-icon {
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

        .info-icon svg {
          width: 28px;
          height: 28px;
        }

        .info-card h3 {
          font-size: 1.125rem;
          font-weight: 600;
          color: var(--text-primary);
          margin-bottom: 12px;
        }

        .info-content {
          font-size: 1.25rem;
          font-weight: 600;
          color: var(--primary-light);
          margin-bottom: 8px;
        }

        .info-desc {
          font-size: 14px;
          color: var(--text-secondary);
        }

        /* Contact Form Section */
        .contact-form-section {
          background: var(--bg-card);
        }

        .form-wrapper {
          max-width: 800px;
          margin: 0 auto;
          background: var(--bg-dark);
          border: 1px solid var(--border-color);
          border-radius: 24px;
          padding: 48px;
        }

        .form-header {
          text-align: center;
          margin-bottom: 40px;
        }

        .form-header h2 {
          font-size: 2rem;
          font-weight: 700;
          color: var(--text-primary);
          margin-bottom: 12px;
        }

        .form-header p {
          color: var(--text-secondary);
        }

        .success-message {
          display: flex;
          align-items: center;
          gap: 16px;
          background: rgba(16, 185, 129, 0.1);
          border: 1px solid rgba(16, 185, 129, 0.2);
          border-radius: 12px;
          padding: 20px 24px;
          margin-bottom: 32px;
        }

        .success-message svg {
          width: 32px;
          height: 32px;
          color: #10b981;
          flex-shrink: 0;
        }

        .success-message h4 {
          font-size: 1rem;
          font-weight: 600;
          color: #10b981;
          margin-bottom: 4px;
        }

        .success-message p {
          font-size: 14px;
          color: var(--text-secondary);
        }

        .contact-form {
          display: flex;
          flex-direction: column;
          gap: 8px;
        }

        .form-row {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 24px;
        }

        .required {
          color: #ef4444;
        }

        select.form-input {
          cursor: pointer;
          appearance: none;
          background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='24' height='24' viewBox='0 0 24 24' fill='none' stroke='%2394a3b8' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpolyline points='6 9 12 15 18 9'%3E%3C/polyline%3E%3C/svg%3E");
          background-repeat: no-repeat;
          background-position: right 14px center;
          background-size: 20px;
          padding-right: 48px;
        }

        textarea.form-input {
          resize: vertical;
          min-height: 120px;
        }

        .submit-btn {
          margin-top: 16px;
          width: 100%;
        }

        .spinner {
          width: 20px;
          height: 20px;
          border: 2px solid rgba(255, 255, 255, 0.3);
          border-top-color: white;
          border-radius: 50%;
          animation: spin 0.8s linear infinite;
        }

        @keyframes spin {
          to { transform: rotate(360deg); }
        }

        /* Map Section */
        .map-section {
          height: 400px;
        }

        .map-placeholder {
          width: 100%;
          height: 100%;
          background: linear-gradient(135deg, #1e293b 0%, #0f172a 100%);
          display: flex;
          align-items: center;
          justify-content: center;
          position: relative;
          overflow: hidden;
        }

        .map-placeholder::before {
          content: '';
          position: absolute;
          inset: 0;
          background-image: 
            linear-gradient(rgba(37, 99, 235, 0.05) 1px, transparent 1px),
            linear-gradient(90deg, rgba(37, 99, 235, 0.05) 1px, transparent 1px);
          background-size: 40px 40px;
        }

        .map-content {
          text-align: center;
          position: relative;
          z-index: 1;
        }

        .map-content svg {
          width: 64px;
          height: 64px;
          color: var(--primary-color);
          margin-bottom: 16px;
        }

        .map-content h3 {
          font-size: 1.5rem;
          font-weight: 600;
          color: var(--text-primary);
          margin-bottom: 8px;
        }

        .map-content p {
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
        @media (max-width: 768px) {
          .contact-hero {
            padding: 120px 0 60px;
          }

          .contact-hero h1 {
            font-size: 2.25rem;
          }

          .info-grid {
            grid-template-columns: 1fr;
          }

          .form-wrapper {
            padding: 32px 24px;
          }

          .form-row {
            grid-template-columns: 1fr;
            gap: 0;
          }

          .form-header h2 {
            font-size: 1.5rem;
          }
        }
      `}</style>
    </div>
  )
}

export default Contact
