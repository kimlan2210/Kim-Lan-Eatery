import './globals.css';
import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Kim Lan Eatery - Quản lý nhà hàng',
  description: 'Hệ thống quản lý nhà hàng chuyên nghiệp',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="vi">
      <body>
        <nav className="bg-white shadow-lg sticky top-0 z-50">
          <div className="container mx-auto px-4">
            <div className="flex justify-between items-center py-4">
              <Link href="/" className="text-2xl font-bold bg-gradient-to-r from-orange-500 to-red-500 bg-clip-text text-transparent">
                🍚 Kim Lan Eatery
              </Link>
              <div className="flex space-x-6">
                <Link 
                  href="/mon-an-kem" 
                  className="text-gray-700 hover:text-orange-500 transition font-medium"
                >
                  🍛 Món ăn kèm
                </Link>
                <Link 
                  href="/nuoc-uong" 
                  className="text-gray-700 hover:text-orange-500 transition font-medium"
                >
                  🥤 Nước uống
                </Link>
                <Link 
                  href="/do-an-vat" 
                  className="text-gray-700 hover:text-orange-500 transition font-medium"
                >
                  🍿 Đồ ăn vặt
                </Link>
              </div>
            </div>
          </div>
        </nav>
        {children}
        
        {/* Footer */}
        <footer className="bg-gray-800 text-white py-8 mt-12">
          <div className="container mx-auto px-4 text-center">
            <p className="text-gray-300">© 2024 Kim Lan Eatery. All rights reserved.</p>
            <p className="text-gray-400 text-sm mt-2">Hệ thống quản lý nhà hàng chuyên nghiệp</p>
          </div>
        </footer>
      </body>
    </html>
  );
}