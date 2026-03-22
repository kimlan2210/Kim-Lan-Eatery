'use client';

import { useState, useEffect } from 'react';
import axios from 'axios';
import { FaEdit, FaTrash, FaUtensils, FaCocktail, FaIceCream } from 'react-icons/fa';
import MenuForm from './MenuForm';

interface MenuListProps {
  type: string;
}

interface MenuItem {
  _id: string;
  ten: string;
  gia: number;
  moTa: string;
  hinhAnh: string;
  loai?: string;
  createdAt: string;
}

export default function MenuList({ type }: MenuListProps) {
  const [items, setItems] = useState<MenuItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [editingItem, setEditingItem] = useState<MenuItem | null>(null);
  const [showModal, setShowModal] = useState(false);

  const fetchItems = async () => {
    try {
      setLoading(true);
      const response = await axios.get(`/api/${type}`);
      setItems(response.data.data);
    } catch (error) {
      console.error('Error fetching items:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchItems();
  }, [type]);

  const handleDelete = async (id: string) => {
    if (confirm('Bạn có chắc chắn muốn xóa món này?')) {
      try {
        await axios.delete(`/api/${type}/${id}`);
        fetchItems();
      } catch (error) {
        console.error('Error deleting item:', error);
        alert('Xóa thất bại');
      }
    }
  };

  const handleEdit = (item: MenuItem) => {
    setEditingItem(item);
    setShowModal(true);
  };

  const getIcon = () => {
    if (type === 'mon-an-kem') return <FaUtensils className="text-orange-500" />;
    if (type === 'nuoc-uong') return <FaCocktail className="text-blue-500" />;
    return <FaIceCream className="text-pink-500" />;
  };

  const getTitle = () => {
    if (type === 'mon-an-kem') return 'Món ăn kèm';
    if (type === 'nuoc-uong') return 'Nước uống';
    return 'Đồ ăn vặt';
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-orange-500"></div>
      </div>
    );
  }

  return (
    <div>
      {items.length === 0 ? (
        <div className="text-center py-12 bg-white rounded-lg shadow">
          <div className="text-6xl mb-4">🍽️</div>
          <p className="text-gray-500 text-lg">Chưa có {getTitle().toLowerCase()} nào</p>
          <p className="text-gray-400 text-sm mt-2">Hãy thêm {getTitle().toLowerCase()} mới bằng nút bên trên</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {items.map((item) => (
            <div key={item._id} className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1">
              <div className="relative h-48 overflow-hidden">
                <img
                  src={item.hinhAnh}
                  alt={item.ten}
                  className="w-full h-full object-cover hover:scale-110 transition-transform duration-300"
                  onError={(e) => {
                    const target = e.target as HTMLImageElement;
                    target.src = 'https://via.placeholder.com/300x200?text=No+Image';
                  }}
                />
                {item.loai && (
                  <span className="absolute top-2 right-2 bg-orange-500 text-white px-2 py-1 rounded-lg text-xs font-medium">
                    {item.loai}
                  </span>
                )}
              </div>
              <div className="p-4">
                <div className="flex justify-between items-start mb-2">
                  <h3 className="text-lg font-semibold text-gray-800 flex items-center gap-2">
                    {getIcon()}
                    {item.ten}
                  </h3>
                  <div className="flex space-x-2">
                    <button
                      onClick={() => handleEdit(item)}
                      className="text-blue-500 hover:text-blue-700 transition p-1"
                      title="Sửa"
                    >
                      <FaEdit size={18} />
                    </button>
                    <button
                      onClick={() => handleDelete(item._id)}
                      className="text-red-500 hover:text-red-700 transition p-1"
                      title="Xóa"
                    >
                      <FaTrash size={18} />
                    </button>
                  </div>
                </div>
                <p className="text-gray-600 text-sm mb-3 line-clamp-2">{item.moTa || 'Chưa có mô tả'}</p>
                <div className="flex justify-between items-center">
                  <p className="text-orange-500 font-bold text-lg">
                    {new Intl.NumberFormat('vi-VN', {
                      style: 'currency',
                      currency: 'VND',
                    }).format(item.gia)}
                  </p>
                  <span className="text-xs text-gray-400">
                    {new Date(item.createdAt).toLocaleDateString('vi-VN')}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Modal chỉnh sửa */}
      {showModal && editingItem && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-xl p-6 w-full max-w-md max-h-[90vh] overflow-y-auto">
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-xl font-bold text-gray-800">Chỉnh sửa {getTitle()}</h2>
              <button
                onClick={() => {
                  setShowModal(false);
                  setEditingItem(null);
                }}
                className="text-gray-400 hover:text-gray-600 text-2xl"
              >
                ×
              </button>
            </div>
            <MenuForm
              type={type}
              initialData={editingItem}
              onSuccess={() => {
                setShowModal(false);
                setEditingItem(null);
                fetchItems();
              }}
            />
          </div>
        </div>
      )}
    </div>
  );
}