'use client';

import { useState } from 'react';
import Link from 'next/link';

export default function Navigation() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <nav>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          {/* Logo and Brand */}
          <div className="flex items-center">
            <div className="flex-shrink-0 flex items-center">
              <Link href="/">
                <img 
                  src="/assets/Veteran Alliance Bank Logo.png" 
                  alt="The Veteran Alliance Bank" 
                  className="vab-logo mr-3" 
                />
              </Link>
            </div>
            <span className="ml-3 text-sm hidden md:block" style={{ color: 'var(--vab-frost)' }}>
              Veteran Alliance Bank
            </span>
          </div>
          
          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            <div className="dropdown relative">
              <button className="nav-link">Business Banking</button>
              <div className="dropdown-menu absolute top-full left-0 mt-2 w-80 rounded-lg shadow-lg">
                <Link href="#" className="block px-4 py-3 text-sm">Checking and Savings</Link>
                <Link href="#" className="block px-4 py-3 text-sm">SBA Loans</Link>
                <Link href="#" className="block px-4 py-3 text-sm">Business Loans</Link>
                <Link href="#" className="block px-4 py-3 text-sm">Commercial RE Loans</Link>
                <Link href="#" className="block px-4 py-3 text-sm">Business Insurance</Link>
                <Link href="#" className="block px-4 py-3 text-sm font-semibold">Business Services</Link>
                <div className="pl-8 pr-4 py-2" style={{ background: 'rgba(0,0,0,0.2)' }}>
                  <Link href="#" className="block px-4 py-2 text-sm">CC Processing</Link>
                  <Link href="#" className="block px-4 py-2 text-sm">Veteran Alliance Payroll</Link>
                  <Link href="#" className="block px-4 py-2 text-sm">Group Benefits</Link>
                </div>
                <Link href="#" className="block px-4 py-3 text-sm">LandLord Bundle</Link>
                <Link href="#" className="block px-4 py-3 text-sm">Credit Cards</Link>
                <Link href="#" className="block px-4 py-3 text-sm">Business Lines of Credit</Link>
              </div>
            </div>
            
            <div className="dropdown relative">
              <button className="nav-link">Personal Banking</button>
              <div className="dropdown-menu absolute top-full left-0 mt-2 w-80 rounded-lg shadow-lg">
                <Link href="/personal-banking" className="block px-4 py-3 text-sm">Checking and Savings</Link>
                <Link href="#" className="block px-4 py-3 text-sm">VA Home Loans</Link>
                <Link href="#" className="block px-4 py-3 text-sm">Auto Loans</Link>
                <Link href="#" className="block px-4 py-3 text-sm">Home and Auto Insurance</Link>
                <Link href="#" className="block px-4 py-3 text-sm">VetLife Insurance</Link>
                <Link href="/home-warranty" className="block px-4 py-3 text-sm">Veteran Alliance Home Warranty</Link>
                <Link href="#" className="block px-4 py-3 text-sm">Veteran Alliance Legacy Planning</Link>
                <Link href="#" className="block px-4 py-3 text-sm">Health and Disability Insurance</Link>
                <Link href="#" className="block px-4 py-3 text-sm">Debt Consolidation</Link>
                <Link href="#" className="block px-4 py-3 text-sm">Pet Insurance</Link>
                <Link href="#" className="block px-4 py-3 text-sm">Firearm Insurance</Link>
                <Link href="#" className="block px-4 py-3 text-sm">Boats, RV, and Airplane Loans</Link>
              </div>
            </div>
            
            <Link href="#" className="nav-link">Veteran Resources</Link>
            <Link href="#" className="nav-link">Personal Banking 101</Link>
            <Link href="/about" className="nav-link">About</Link>
          </div>
          
          {/* Right Side Actions */}
          <div className="flex items-center space-x-4">
            <Link 
              href="/swag-store" 
              className="hidden md:block btn-secondary"
              style={{ padding: '10px 20px', fontSize: '14px' }}
            >
              <i className="fas fa-shopping-bag mr-2"></i>Swag Store
            </Link>
            
            <button 
              className="hidden md:block btn-primary pulse-animation"
              style={{ padding: '10px 24px', fontSize: '14px' }}
            >
              Join The Alliance
            </button>
            
            <button 
              className="md:hidden p-2"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              <i className="fas fa-bars" style={{ color: 'var(--vab-frost)' }}></i>
            </button>
          </div>
        </div>
      </div>
      
      {/* Mobile Menu */}
      <div 
        className={`mobile-menu fixed top-20 left-0 w-64 h-full md:hidden ${mobileMenuOpen ? 'active' : ''}`}
      >
        <div className="p-4">
          <Link href="#" className="block py-3 nav-link">Business Banking</Link>
          <Link href="/personal-banking" className="block py-3 nav-link">Personal Banking</Link>
          <Link href="#" className="block py-3 nav-link">Veteran Resources</Link>
          <Link href="#" className="block py-3 nav-link">Personal Banking 101</Link>
          <Link href="/about" className="block py-3 nav-link">About</Link>
          <Link href="/swag-store" className="block py-3 nav-link">Swag Store</Link>
        </div>
      </div>
    </nav>
  );
}