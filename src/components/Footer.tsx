import Link from 'next/link';

export default function Footer() {
  return (
    <footer>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
          {/* Brand Column */}
          <div>
            <img 
              src="/assets/Veteran Alliance Bank Logo.png" 
              alt="The Veteran Alliance Bank" 
              className="vab-logo-footer"
            />
            <p style={{ color: 'var(--vab-font)', fontSize: '14px', lineHeight: '1.6' }}>
              Service Before Self. Banking Before All.
            </p>
          </div>

          {/* Business Banking */}
          <div>
            <h4>Business Banking</h4>
            <ul className="space-y-2">
              <li><Link href="#" className="block">Checking and Savings</Link></li>
              <li><Link href="#" className="block">SBA Loans</Link></li>
              <li><Link href="#" className="block">Business Loans</Link></li>
              <li><Link href="#" className="block">Commercial RE Loans</Link></li>
              <li><Link href="#" className="block">Business Insurance</Link></li>
            </ul>
          </div>

          {/* Personal Banking */}
          <div>
            <h4>Personal Banking</h4>
            <ul className="space-y-2">
              <li><Link href="/personal-banking" className="block">Checking and Savings</Link></li>
              <li><Link href="#" className="block">VA Home Loans</Link></li>
              <li><Link href="#" className="block">Auto Loans</Link></li>
              <li><Link href="#" className="block">Insurance</Link></li>
              <li><Link href="/home-warranty" className="block">Home Warranty</Link></li>
            </ul>
          </div>

          {/* Resources */}
          <div>
            <h4>Resources</h4>
            <ul className="space-y-2">
              <li><Link href="/about" className="block">About Us</Link></li>
              <li><Link href="/blog" className="block">Blog</Link></li>
              <li><Link href="/careers" className="block">Careers</Link></li>
              <li><Link href="#" className="block">Contact</Link></li>
              <li><Link href="/swag-store" className="block">Swag Store</Link></li>
            </ul>
          </div>
        </div>

        {/* Social Media */}
        <div className="mt-12 pt-8 border-t border-opacity-10" style={{ borderColor: 'var(--vab-link)' }}>
          <div className="flex justify-center space-x-6">
            <a href="#" className="nav-link text-2xl">
              <i className="fab fa-facebook"></i>
            </a>
            <a href="#" className="nav-link text-2xl">
              <i className="fab fa-twitter"></i>
            </a>
            <a href="#" className="nav-link text-2xl">
              <i className="fab fa-instagram"></i>
            </a>
            <a href="#" className="nav-link text-2xl">
              <i className="fab fa-linkedin"></i>
            </a>
            <a href="#" className="nav-link text-2xl">
              <i className="fab fa-youtube"></i>
            </a>
          </div>
        </div>
      </div>

      {/* Disclosure Section */}
      <div className="disclosure-section">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p>
            <strong>IMPORTANT DISCLAIMER:</strong> Veteran Alliance Bank is a fictitious entity created for demonstration purposes only. 
            All information presented on this website is for educational and illustrative purposes and should not be considered as actual 
            financial advice or an offer of banking services. No actual banking services, loans, or financial products are available 
            through this website. Any resemblance to real banks, financial institutions, or organizations is purely coincidental. 
            Always consult with a licensed financial professional for actual banking and financial advice.
          </p>
          <p>
            © 2024 Veteran Alliance Bank. All rights reserved. | 
            <Link href="#" className="ml-2">Privacy Policy</Link> | 
            <Link href="#" className="ml-2">Terms of Service</Link>
          </p>
        </div>
      </div>
    </footer>
  );
}