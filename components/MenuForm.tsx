'use client';

import { useState } from 'react';
import axios from 'axios';

interface MenuFormProps {
  type: string;
  onSuccess: () => void;
  initialData?: any;
}

export default function MenuForm({ type, onSuccess, initialData = null }: MenuFormProps) {
  const [formData, setFormData] = useState({
    ten: initialData?.ten || '',
    gia: initialData?.gia || '',
    moTa: initialData?.moTa || '',
    loai: initialData?.loai || '',
    hinhAnh: initialData?.hinhAnh || 'https://via.placeholder.com/300x200?text=No+Image',
  });
  
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      const apiUrl = `/api/${type}`;
      const method = initialData ? 'put' : 'post';
      const url = initialData ? `${apiUrl}/${initialData._id}` : apiUrl;

      await axios[method](url, {
        ...formData,
        gia: Number(formData.gia),
      });

      onSuccess();
    } catch (err: any) {
      setError(err.response?.data?.error || 'Có lỗi xảy ra');
    } finally {
      setLoading(false);
    }
  };

  const getTitle = () => {
    if (type === 'mon-an-kem') return 'Món ăn kèm';
    if (type === 'nuoc-uong') return 'Nước uống';
    return 'Đồ ăn vặt';
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      {error && (
        <div className="bg-red-50 border border-red-400 text-red-700 px-4 py-3 rounded-lg">
          <strong>Lỗi!</strong> {error}
        </div>
      )}

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Tên {getTitle()} <span className="text-red-500">*</span>
        </label>
        <input
          type="text"
          name="ten"
          value={formData.ten}
          onChange={handleChange}
          required
          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent"
          placeholder={`Nhập tên ${getTitle()}`}
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Giá (VNĐ) <span className="text-red-500">*</span>
        </label>
        <input
          type="number"
          name="gia"
          value={formData.gia}
          onChange={handleChange}
          required
          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent"
          placeholder="Nhập giá"
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Mô tả
        </label>
        <textarea
          name="moTa"
          value={formData.moTa}
          onChange={handleChange}
          rows={3}
          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent"
          placeholder="Mô tả chi tiết về món ăn..."
        />
      </div>

      {(type === 'nuoc-uong' || type === 'do-an-vat') && (
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Loại
          </label>
          <select
            name="loai"
            value={formData.loai}
            onChange={handleChange}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent"
          >
            <option value="">Chọn loại</option>
            {type === 'nuoc-uong' ? (
              <>
                <option value="nước ngọt">🥤 Nước ngọt</option>
                <option value="nước ép">🍹 Nước ép</option>
                <option value="trà">🍵 Trà</option>
                <option value="cà phê">☕ Cà phê</option>
                <option value="sinh tố">🥭 Sinh tố</option>
                <option value="khác">✨ Khác</option>
              </>
            ) : (
              <>
                <option value="chiên">🍗 Chiên</option>
                <option value="nướng">🔥 Nướng</option>
                <option value="hấp">🥟 Hấp</option>
                <option value="xào">🍳 Xào</option>
                <option value="khác">✨ Khác</option>
              </>
            )}
          </select>
        </div>
      )}

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Hình ảnh (URL)
        </label>
        <input
          type="url"
          name="hinhAnh"
          value={formData.hinhAnh}
          onChange={handleChange}
          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent"
          placeholder="https://example.com/image.jpg"
        />
        {formData.hinhAnh && (
          <div className="mt-2">
            <img src={formData.hinhAnh} alt="Preview" className="h-20 w-20 object-cover rounded-lg" />
          </div>
        )}
      </div>

      <button
        type="submit"
        disabled={loading}
        className="w-full bg-orange-500 text-white py-2 px-4 rounded-lg hover:bg-orange-600 transition disabled:opacity-50 font-medium"
      >
        {loading ? 'Đang xử lý...' : initialData ? 'Cập nhật' : 'Thêm mới'}
      </button>
    </form>
  );
}