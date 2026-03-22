import Link from 'next/link';
import { FaUtensils, FaCocktail, FaIceCream, FaStar, FaArrowRight } from 'react-icons/fa';

interface MenuItem {
  title: string;
  description: string;
  icon: JSX.Element;
  color: string;
  link: string;
  stats: string;
  bgGradient: string;
}

export default function Home() {
  const menuItems: MenuItem[] = [
    {
      title: 'Món ăn kèm',
      description: 'Các món ăn kèm đa dạng cho cơm phần',
      icon: <FaUtensils className="text-5xl" />,
      color: 'text-orange-500',
      link: '/mon-an-kem',
      stats: '15+ món',
      bgGradient: 'from-orange-50 to-orange-100 hover:from-orange-100 hover:to-orange-200'
    },
    {
      title: 'Nước uống',
      description: 'Thức uống giải khát mát lạnh',
      icon: <FaCocktail className="text-5xl" />,
      color: 'text-blue-500',
      link: '/nuoc-uong',
      stats: '20+ loại',
      bgGradient: 'from-blue-50 to-cyan-100 hover:from-blue-100 hover:to-cyan-200'
    },
    {
      title: 'Đồ ăn vặt',
      description: 'Món ăn vặt hấp dẫn',
      icon: <FaIceCream className="text-5xl" />,
      color: 'text-pink-500',
      link: '/do-an-vat',
      stats: '10+ món',
      bgGradient: 'from-pink-50 to-purple-100 hover:from-pink-100 hover:to-purple-200'
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-orange-50">
      {/* Hero Section */}
      <div className="relative overflow-hidden bg-gradient-to-r from-orange-600 to-red-600 text-white">
        {/* Animated Background */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-0 -left-40 w-80 h-80 bg-white rounded-full filter blur-3xl animate-pulse"></div>
          <div className="absolute bottom-0 -right-40 w-80 h-80 bg-yellow-300 rounded-full filter blur-3xl animate-pulse delay-1000"></div>
        </div>
        
        <div className="relative container mx-auto px-4 py-24 text-center">
          <div className="animate-fade-in">
            <h1 className="text-6xl md:text-7xl font-bold mb-4 bg-clip-text text-transparent bg-gradient-to-r from-yellow-300 to-orange-200">
              Kim Lan Eatery
            </h1>
            <p className="text-xl md:text-2xl mb-8 opacity-95">
              Hệ thống quản lý nhà hàng chuyên nghiệp
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <div className="bg-white/20 backdrop-blur-sm rounded-full px-6 py-3 flex items-center gap-2">
                <span className="text-2xl">🍚</span>
                <span className="font-semibold">Cơm phần chất lượng</span>
              </div>
              <div className="bg-white/20 backdrop-blur-sm rounded-full px-6 py-3 flex items-center gap-2">
                <FaStar className="text-yellow-400" />
                <span className="font-semibold">4.8/5 đánh giá</span>
              </div>
              <div className="bg-white/20 backdrop-blur-sm rounded-full px-6 py-3 flex items-center gap-2">
                <span className="text-2xl">🏆</span>
                <span className="font-semibold">Top 10 nhà hàng</span>
              </div>
            </div>
          </div>
        </div>
        
        {/* Wave Decoration */}
        <div className="absolute bottom-0 left-0 right-0">
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1440 320" className="w-full">
            <path fill="#f9fafb" fillOpacity="1" d="M0,96L48,112C96,128,192,160,288,160C384,160,480,128,576,122.7C672,117,768,139,864,154.7C960,171,1056,181,1152,165.3C1248,149,1344,107,1392,85.3L1440,64L1440,320L1392,320C1344,320,1248,320,1152,320C1056,320,960,320,864,320C768,320,672,320,576,320C480,320,384,320,288,320C192,320,96,320,48,320L0,320Z"></path>
          </svg>
        </div>
      </div>

      {/* Stats Section */}
      <div className="container mx-auto px-4 py-20">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-gray-800 mb-4">Quản lý đơn giản</h2>
          <p className="text-lg text-gray-600">Hệ thống quản lý toàn diện cho nhà hàng của bạn</p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {menuItems.map((item, index) => (
            <Link href={item.link} key={index} className="group">
              <div className={`bg-gradient-to-br ${item.bgGradient} rounded-2xl shadow-lg p-8 transform transition-all duration-300 hover:scale-105 hover:shadow-2xl cursor-pointer border-2 border-transparent hover:border-white`}>
                <div className={`${item.color} mb-4 flex justify-center transform group-hover:scale-110 transition-transform duration-300`}>
                  {item.icon}
                </div>
                <h2 className={`text-2xl font-bold text-center mb-3 ${item.color}`}>
                  {item.title}
                </h2>
                <p className="text-gray-600 text-center mb-4">
                  {item.description}
                </p>
                <div className="flex justify-between items-center mt-6 pt-4 border-t border-gray-200">
                  <span className="text-sm font-semibold bg-white px-3 py-1 rounded-full shadow">
                    {item.stats}
                  </span>
                  <span className="flex items-center gap-2 text-gray-600 group-hover:text-orange-500 transition-all group-hover:gap-3">
                    Quản lý
                    <FaArrowRight className="text-sm group-hover:translate-x-1 transition-transform" />
                  </span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>

      {/* Features Section */}
      <div className="bg-white py-20">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl font-bold text-center text-gray-800 mb-4">
            Tính năng nổi bật
          </h2>
          <p className="text-center text-gray-600 mb-12 max-w-2xl mx-auto">
            Công cụ quản lý hiện đại, giúp bạn vận hành nhà hàng hiệu quả hơn
          </p>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            <div className="group bg-gradient-to-br from-gray-50 to-gray-100 rounded-2xl p-8 text-center transform transition-all duration-300 hover:scale-105 hover:shadow-xl">
              <div className="w-20 h-20 bg-gradient-to-br from-green-400 to-green-500 rounded-full flex items-center justify-center mx-auto mb-6 group-hover:rotate-12 transition-transform">
                <span className="text-4xl">➕</span>
              </div>
              <h3 className="text-xl font-bold text-gray-800 mb-3">Thêm mới dễ dàng</h3>
              <p className="text-gray-600">Form đơn giản, thông minh, thêm món ăn nhanh chóng chỉ trong vài giây</p>
            </div>
            
            <div className="group bg-gradient-to-br from-gray-50 to-gray-100 rounded-2xl p-8 text-center transform transition-all duration-300 hover:scale-105 hover:shadow-xl">
              <div className="w-20 h-20 bg-gradient-to-br from-blue-400 to-blue-500 rounded-full flex items-center justify-center mx-auto mb-6 group-hover:rotate-12 transition-transform">
                <span className="text-4xl">✏️</span>
              </div>
              <h3 className="text-xl font-bold text-gray-800 mb-3">Chỉnh sửa linh hoạt</h3>
              <p className="text-gray-600">Cập nhật thông tin món ăn, giá cả và hình ảnh một cách dễ dàng</p>
            </div>
            
            <div className="group bg-gradient-to-br from-gray-50 to-gray-100 rounded-2xl p-8 text-center transform transition-all duration-300 hover:scale-105 hover:shadow-xl">
              <div className="w-20 h-20 bg-gradient-to-br from-red-400 to-red-500 rounded-full flex items-center justify-center mx-auto mb-6 group-hover:rotate-12 transition-transform">
                <span className="text-4xl">🗑️</span>
              </div>
              <h3 className="text-xl font-bold text-gray-800 mb-3">Xóa an toàn</h3>
              <p className="text-gray-600">Xóa mềm, không mất dữ liệu, có thể khôi phục khi cần thiết</p>
            </div>
          </div>
        </div>
      </div>

      {/* Call to Action Section */}
      <div className="bg-gradient-to-r from-orange-500 to-red-500 py-16">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            Sẵn sàng quản lý nhà hàng của bạn?
          </h2>
          <p className="text-white/90 text-lg mb-8 max-w-2xl mx-auto">
            Bắt đầu ngay hôm nay để trải nghiệm hệ thống quản lý hiện đại và chuyên nghiệp
          </p>
          <Link href="/mon-an-kem">
            <button className="bg-white text-orange-600 px-8 py-3 rounded-full font-semibold hover:shadow-xl transform hover:scale-105 transition-all duration-300">
              Bắt đầu ngay
            </button>
          </Link>
        </div>
      </div>
    </div>
  );
}