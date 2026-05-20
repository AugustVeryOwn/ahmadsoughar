export default function Footer() {
  return (
    <footer className="bg-secondary-bg border-t border-border mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <h3 className="text-accent font-bold mb-4">Ahmad Soughar</h3>
            <p className="text-foreground text-sm opacity-75">Commercial Real Estate Consulting & Investment Advisory</p>
          </div>
          <div>
            <h4 className="text-accent font-semibold mb-4">Services</h4>
            <ul className="space-y-2 text-sm text-foreground opacity-75">
              <li><a href="/sellers" className="hover:text-accent transition">For Sellers</a></li>
              <li><a href="/buyers" className="hover:text-accent transition">For Buyers</a></li>
              <li><a href="/investors" className="hover:text-accent transition">For Investors</a></li>
              <li><a href="/cash-offers" className="hover:text-accent transition">Cash Offers</a></li>
            </ul>
          </div>
          <div>
            <h4 className="text-accent font-semibold mb-4">Contact</h4>
            <p className="text-sm text-foreground opacity-75">Phoenix, Arizona</p>
            <p className="text-sm text-foreground opacity-75 mt-2">info@ahmadsoughar.com</p>
          </div>
        </div>
        <div className="border-t border-border mt-8 pt-8 text-center text-sm text-foreground opacity-50">
          <p>&copy; 2025 Ahmad Soughar. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
