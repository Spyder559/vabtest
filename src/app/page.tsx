'use client';

import { useEffect, useRef } from 'react';

export default function Home() {
  const countersRef = useRef<HTMLDivElement[]>([]);

  useEffect(() => {
    const animateCounters = () => {
      countersRef.current.forEach(counter => {
        const target = parseInt(counter.getAttribute('data-target') || '0');
        const duration = 2000;
        const step = target / (duration / 16);
        let current = 0;

        const updateCounter = () => {
          current += step;
          if (current < target) {
            counter.textContent = Math.floor(current).toLocaleString();
            requestAnimationFrame(updateCounter);
          } else {
            counter.textContent = target.toLocaleString();
          }
        };

        updateCounter();
      });
    };

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            animateCounters();
            observer.disconnect();
          }
        });
      },
      { threshold: 0.5 }
    );

    countersRef.current.forEach(counter => {
      if (counter) observer.observe(counter);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <>
      {/* Hero Section */}
      <section className="relative pt-32 pb-20 px-4 md:px-8 lg:px-12 xl:px-16">
        <div className="max-w-7xl mx-auto relative z-10">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              {/* Trust Badges */}
              <div className="flex flex-wrap gap-3 mb-6">
                <div className="trust-badge">
                  <i className="fas fa-shield-alt" style={{ color: 'var(--vab-link)' }}></i>
                  <span>100% Veteran Staffed</span>
                </div>
                <div className="trust-badge">
                  <i className="fas fa-star" style={{ color: 'var(--vab-yellow)' }}></i>
                  <span>FDIC Insured</span>
                </div>
              </div>

              <h1 className="text-5xl md:text-7xl font-bold mb-6 leading-tight" style={{ color: 'var(--vab-frost)' }}>
                Tired of Civilian Banking?<br />
                <span className="accent-text">Welcome to The Alliance.</span>
              </h1>

              <p className="text-xl mb-8" style={{ color: 'var(--vab-font)' }}>
                The only bank that actually gets it. We're staffed entirely by veterans who understand your service because
                we've been there, done that, and got the T-shirt (that's probably still in a plastic bag somewhere).
              </p>

              {/* Enhanced Email Capture */}
              <div className="flex flex-col sm:flex-row gap-4 mb-6">
                <input 
                  type="email" 
                  placeholder="Enter your email" 
                  className="flex-1"
                  style={{ background: 'rgba(5, 11, 25, 0.6)', border: '1px solid rgba(152, 177, 228, 0.2)', color: 'var(--vab-frost)', padding: '16px 24px', borderRadius: '8px' }}
                />
                <button className="btn-accent pulse-animation">
                  Join The Alliance
                </button>
              </div>

              {/* Do You Qualify Button */}
              <div className="mb-8">
                <button className="btn-secondary">
                  <i className="fas fa-user-check mr-2"></i>Do You Qualify?
                </button>
              </div>

              {/* Live Stats */}
              <div className="grid grid-cols-3 gap-6 text-center">
                <div data-target="10000" className="counter">
                  <div ref={(el) => {
                    if (el) countersRef.current.push(el);
                  }} className="counter-value">0</div>
                  <div className="counter-label">Veterans Served</div>
                </div>
                <div data-target="500" className="counter">
                  <div ref={(el) => {
                    if (el) countersRef.current.push(el);
                  }} className="counter-value">0</div>
                  <div className="counter-label">Years Combined Service</div>
                </div>
                <div data-target="98" className="counter">
                  <div ref={(el) => {
                    if (el) countersRef.current.push(el);
                  }} className="counter-value">0%</div>
                  <div className="counter-label">Actually Get It</div>
                </div>
              </div>
            </div>

            <div className="relative">
              <div className="rounded-2xl p-8" style={{ background: 'rgba(5, 11, 25, 0.6)', border: '1px solid rgba(152, 177, 228, 0.2)' }}>
                <div className="h-full flex items-center justify-center">
                  <div className="text-center">
                    <div className="w-32 h-32 mx-auto mb-6 flex items-center justify-center rounded-full" style={{ background: 'linear-gradient(135deg, var(--vab-blue) 0%, #2a4a8f 100%)' }}>
                      <i className="fas fa-university text-5xl" style={{ color: 'var(--vab-frost)' }}></i>
                    </div>
                    <h3 className="text-2xl font-bold mb-2" style={{ color: 'var(--vab-frost)' }}>Exclusive Access</h3>
                    <p style={{ color: 'var(--vab-font)' }}>Banking that treats you like the VIP you are</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Social Proof Section */}
      <section className="py-16 px-4 md:px-8 lg:px-12 xl:px-16">
        <div className="max-w-7xl mx-auto relative z-10">
          <div className="text-center mb-8">
            <h2 className="text-3xl md:text-4xl font-bold mb-4" style={{ color: 'var(--vab-frost)' }}>
              Trusted By Those Who Serve
            </h2>
            <p className="text-lg" style={{ color: 'var(--vab-font)' }}>
              Over 10,000 veteran-owned businesses already banking with their own
            </p>
          </div>

          {/* Logo Ribbon */}
          <div className="overflow-hidden">
            <div className="flex logo-ribbon whitespace-nowrap">
              {/* Repeat logos for seamless scroll */}
              {Array(10).fill(0).map((_, i) => (
                <div key={i} className="flex-shrink-0 mx-8 opacity-50">
                  <img 
                    src="/assets/Veteran Alliance Bank Logo.png" 
                    alt="Partner Logo" 
                    className="h-12"
                  />
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Services Overview */}
      <section className="section px-4 md:px-8 lg:px-12 xl:px-16">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="section-title">Banking Built For Veterans</h2>
            <p className="section-subtitle">
              Every service designed with military service in mind
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="service-card">
              <div className="text-4xl mb-4" style={{ color: 'var(--vab-link)' }}>
                <i className="fas fa-building"></i>
              </div>
              <h3>Business Banking</h3>
              <p>
                From SBA loans to merchant services, we've got your business covered. Because we know running a business is harder than boot camp.
              </p>
            </div>

            <div className="service-card">
              <div className="text-4xl mb-4" style={{ color: 'var(--vab-link)' }}>
                <i className="fas fa-user"></i>
              </div>
              <h3>Personal Banking</h3>
              <p>
                Checking, savings, loans, and insurance - everything you need to manage your finances like a mission.
              </p>
            </div>

            <div className="service-card">
              <div className="text-4xl mb-4" style={{ color: 'var(--vab-link)' }}>
                <i className="fas fa-shield-alt"></i>
              </div>
              <h3>Veteran Benefits</h3>
              <p>
                Exclusive rates, priority support, and benefits that actually respect your service. No "thank you for your service" hollow words here.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section px-4 md:px-8 lg:px-12 xl:px-16">
        <div className="max-w-4xl mx-auto text-center">
          <div className="rounded-2xl p-12" style={{ background: 'rgba(5, 11, 25, 0.6)', border: '1px solid rgba(152, 177, 228, 0.2)' }}>
            <h2 className="text-4xl font-bold mb-6" style={{ color: 'var(--vab-frost)' }}>
              Ready to Join The Alliance?
            </h2>
            <p className="text-xl mb-8" style={{ color: 'var(--vab-font)' }}>
              Stop banking with civilians who don't understand. Start banking with your brothers and sisters.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button className="btn-primary pulse-animation">
                Open an Account
              </button>
              <button className="btn-secondary">
                Learn More
              </button>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}