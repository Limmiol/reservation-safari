import React from 'react';
import { base44 } from '@/api/base44Client';
import { ArrowRight, Map, Users, Shield, BarChart3 } from 'lucide-react';

export default function Landing() {
  const handleLogin = async () => {
    await base44.auth.redirectToLogin();
  };

  return (
    <div style={{ fontFamily: "'Helvetica Neue', Helvetica, Arial, sans-serif" }}>
      <style>{`
        .landing-nav {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 16px;
          padding: 24px 32px;
          position: sticky;
          top: 0;
          z-index: 20;
          backdrop-filter: blur(18px);
          background: rgba(255,255,255,0.88);
          border-bottom: 1px solid rgba(15, 23, 42, 0.08);
          box-shadow: 0 20px 80px rgba(15, 23, 42, 0.05);
        }
        .landing-brand {
          font-size: 1.5rem;
          font-weight: 800;
          color: #111827;
          letter-spacing: -0.03em;
        }
        .landing-section {
          background: linear-gradient(135deg, #f7fdf6 0%, #ffffff 100%);
          padding: 80px 24px 56px;
          max-width: 1400px;
          margin: 0 auto;
          border-radius: 36px;
          box-shadow: 0 40px 120px rgba(15, 23, 42, 0.08);
        }
        .landing-hero {
          display: grid;
          grid-template-columns: minmax(0, 1.05fr) minmax(300px, 0.95fr);
          gap: 56px;
          align-items: center;
        }
        .landing-hero-content {
          max-width: 620px;
        }
        .landing-hero-img {
          display: flex;
          position: relative;
          justify-content: center;
        }
        .landing-hero-img::before {
          content: "";
          position: absolute;
          inset: -24px;
          background: radial-gradient(circle at top left, rgba(34,197,94,0.16), transparent 45%);
          filter: blur(36px);
          z-index: 0;
        }
        .landing-button {
          background: linear-gradient(135deg, #16a34a 0%, #22c55e 100%);
          color: #ffffff;
          border: none;
          padding: 16px 36px;
          border-radius: 14px;
          cursor: pointer;
          font-size: 16px;
          font-weight: 700;
          display: inline-flex;
          align-items: center;
          gap: 10px;
          transition: transform 0.25s ease, box-shadow 0.25s ease, background 0.25s ease;
          box-shadow: 0 18px 36px rgba(34, 197, 94, 0.22);
        }
        .landing-button:hover { transform: translateY(-3px); background: linear-gradient(135deg, #22c55e 0%, #16a34a 100%); }
        .landing-features {
          display: grid;
          grid-template-columns: repeat(4, minmax(0, 1fr));
          gap: 24px;
          margin-top: 40px;
        }
        .landing-feature-card {
          background: #ffffff;
          border: 1px solid rgba(15, 23, 42, 0.06);
          border-radius: 24px;
          padding: 28px 24px;
          min-height: 220px;
          transition: transform 0.25s ease, box-shadow 0.25s ease, border-color 0.25s ease;
        }
        .landing-feature-card:hover {
          transform: translateY(-6px);
          box-shadow: 0 30px 60px rgba(15, 23, 42, 0.08);
          border-color: rgba(34, 197, 94, 0.24);
        }
        .landing-hero-img img {
          width: 100%;
          border-radius: 28px;
          z-index: 1;
          position: relative;
        }
        @media (max-width: 900px) {
          .landing-section { border-radius: 28px; padding: 56px 18px 40px; }
          .landing-hero { grid-template-columns: 1fr; gap: 34px; }
          .landing-features { grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 18px; }
          .landing-hero-img::before { inset: -16px; }
        }
        @media (max-width: 720px) {
          .landing-nav { flex-wrap: wrap; justify-content: center; padding: 20px; }
          .landing-hero { gap: 28px; }
          .landing-features { grid-template-columns: 1fr; }
          .landing-hero-img { display: none; }
        }
      `}</style>
      {/* Navigation */}
      <nav className="landing-nav">
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          <div className="landing-brand">Reservation Safari</div>
        </div>
        <button className="landing-button" onClick={handleLogin}>
          Sign In
        </button>
      </nav>

      {/* Hero Section */}
      <section className="landing-section">
        <div className="landing-hero">
          <div className="landing-hero-content">
        {/* Left Content */}
        <div>
          <h1 style={{
           fontSize: '48px',
           fontWeight: '800',
           color: '#1a1a1a',
           lineHeight: '1.2',
           marginBottom: '20px'
          }}>
           Your Safari Operations,<br />
            <span style={{ color: '#2ecc71' }}>Streamlined & Express</span>
          </h1>
          <p style={{
           fontSize: '18px',
           color: '#555555',
           lineHeight: '1.8',
           marginBottom: '40px'
          }}>
           Reservation Safari is the #1 safari management software for African tour operators. Manage bookings, payments, vehicles, drivers, equipment, and create unforgettable safari experiences — all in one powerful platform.
          </p>

          <button className="landing-button" onClick={handleLogin}>
            Get Started <ArrowRight size={20} />
          </button>

          <p style={{
            fontSize: '13px',
            color: '#888888',
            marginTop: '20px'
          }}>
            ✓ No credit card required · ✓ 24-hour setup · ✓ Free for 14 days
          </p>
        </div>
      </div>

      {/* Right Image */}
        <div className="landing-hero-img" style={{
          position: 'relative',
          alignItems: 'center',
          justifyContent: 'center'
        }}>
          <div style={{
            position: 'absolute',
            width: '300px',
            height: '300px',
            background: 'radial-gradient(circle, rgba(46, 158, 79, 0.1) 0%, transparent 70%)',
            borderRadius: '50%',
            zIndex: '1'
          }} />
          <img
            src="https://images.unsplash.com/photo-1552664730-d307ca884978?w=600&q=80"
            alt="Happy user with safari"
            style={{
              width: '100%',
              maxWidth: '500px',
              borderRadius: '20px',
              boxShadow: '0 30px 60px rgba(0, 0, 0, 0.15)',
              position: 'relative',
              zIndex: '2'
            }}
          />
        </div>
      </div>
      </section>

      {/* Features Section */}
      <section style={{
        padding: '60px 24px',
        background: '#ffffff',
        maxWidth: '1400px',
        margin: '0 auto'
      }}>
        <div style={{ textAlign: 'center', marginBottom: '40px' }}>
          <h2 style={{
            fontSize: '36px',
            fontWeight: '800',
            color: '#1a1a1a',
            marginBottom: '16px'
          }}>
            Complete Safari Management & Booking System
          </h2>
          <p style={{
            fontSize: '18px',
            color: '#555555'
          }}>
            Professional safari booking software with integrated payment processing, resource management, and client CRM
          </p>
        </div>

        <div className="landing-features">
          {[
            { icon: Users, title: 'Client Management & CRM', desc: 'Track contacts, bookings, documents, and feedback from safari clients' },
            { icon: Map, title: 'Safari Booking System', desc: 'Create safari quotes, manage reservations, track booking status and payments' },
            { icon: BarChart3, title: 'Payment & Financial Tools', desc: 'Invoicing, payment processing, revenue tracking and financial reporting' },
            { icon: Shield, title: 'Resource & Fleet Management', desc: 'Manage safari vehicles, drivers, equipment, and resource assignments' }
          ].map((feature, i) => {
            const Icon = feature.icon;
            return (
              <div key={i} className="landing-feature-card">
                <div style={{
                  width: '48px',
                  height: '48px',
                  background: '#f0faf3',
                  borderRadius: '10px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: '#2ecc71',
                  margin: '0 auto 16px'
                }}>
                  <Icon size={24} />
                </div>
                <h3 style={{
                  fontSize: '16px',
                  fontWeight: '700',
                  color: '#1a1a1a',
                  marginBottom: '8px'
                }}>
                  {feature.title}
                </h3>
                <p style={{
                  fontSize: '14px',
                  color: '#666666',
                  lineHeight: '1.6'
                }}>
                  {feature.desc}
                </p>
              </div>
            );
          })}
        </div>
      </section>

      {/* CTA Section */}
      <section style={{
        background: 'linear-gradient(135deg, #27ae60 0%, #2ecc71 100%)',
        padding: '60px 24px',
        textAlign: 'center'
      }}>
        <h2 style={{
          fontSize: '36px',
          fontWeight: '800',
          color: '#ffffff',
          marginBottom: '20px'
        }}>
          Ready to Transform Your Safari Business?
        </h2>
        <p style={{
          fontSize: '18px',
          color: 'rgba(255, 255, 255, 0.9)',
          marginBottom: '40px'
        }}>
          Join safari companies across Africa using Reservation Safari
        </p>
        <button
          onClick={handleLogin}
          style={{
            background: '#ffffff',
            color: '#2ecc71',
            border: 'none',
            padding: '16px 40px',
            borderRadius: '10px',
            cursor: 'pointer',
            fontSize: '16px',
            fontWeight: '700',
            transition: 'all 0.3s ease',
            display: 'inline-flex',
            alignItems: 'center',
            gap: '10px'
          }}
          onMouseEnter={(e) => e.target.style.transform = 'scale(1.05)'}
          onMouseLeave={(e) => e.target.style.transform = 'scale(1)'}
        >
          Start Free Trial <ArrowRight size={20} />
        </button>
      </section>

      {/* Footer */}
      <footer style={{
        background: '#1a1a1a',
        color: '#aaaaaa',
        padding: '40px',
        textAlign: 'center',
        fontSize: '13px'
      }}>
        <p>© {new Date().getFullYear()} Reservation Safari. All rights reserved.</p>
      </footer>
    </div>
  );
}