'use client';

import { useState } from 'react';
import MenuForm from '@/components/MenuForm';
import MenuList from '@/components/MenuList';
import { FaPlus, FaTimes } from 'react-icons/fa';

export default function NuocUongPage() {
  const [showForm, setShowForm] = useState(false);
  const [refreshKey, setRefreshKey] = useState(0);

  const handleSuccess = () => {
    setShowForm(false);
    setRefreshKey(prev => prev + 1);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="bg-gradient-to-r from-blue-500 to-cyan-500 text-white">
        <div className="container mx-auto px-4 py-12">
          <h1 className="text-4xl font-bold mb-2">🥤 Quản lý nước uống</h1>
          <p className="text-lg opacity-90">Quản lý các loại nước uống giải khát</p>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8">
        <div className="flex justify-between items-center mb-6">
          <div>
            <h2 className="text-2xl font-bold text-gray-800">Danh sách nước uống</h2>
            <p className="text-gray-600 mt-1">Quản lý thêm, sửa, xóa nước uống</p>
          </div>
          <button
            onClick={() => setShowForm(!showForm)}
            className={`flex items-center gap-2 px-6 py-3 rounded-lg font-semibold transition-all ${
              showForm 
                ? 'bg-gray-500 text-white hover:bg-gray-600' 
                : 'bg-blue-500 text-white hover:bg-blue-600'
            }`}
          >
            {showForm ? <FaTimes /> : <FaPlus />}
            {showForm ? 'Đóng form' : 'Thêm nước uống'}
          </button>
        </div>

        {showForm && (
          <div className="bg-white rounded-xl shadow-lg p-6 mb-8 border border-blue-100 animate-slideDown">
            <h3 className="text-xl font-semibold mb-4 text-blue-600 flex items-center gap-2">
              <FaPlus /> Thêm nước uống mới
            </h3>
            <MenuForm type="nuoc-uong" onSuccess={handleSuccess} />
          </div>
        )}

        {/* Sửa ở đây: chỉ truyền type, không truyền onSuccess */}
        <MenuList type="nuoc-uong" key={refreshKey} />
      </div>
    </div>
  );
}