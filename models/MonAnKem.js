import mongoose from 'mongoose';

const MonAnKemSchema = new mongoose.Schema({
  ten: {
    type: String,
    required: [true, 'Vui lòng nhập tên món'],
    trim: true,
  },
  gia: {
    type: Number,
    required: [true, 'Vui lòng nhập giá'],
    min: [0, 'Giá không thể âm'],
  },
  moTa: {
    type: String,
    default: '',
    maxlength: [500, 'Mô tả không quá 500 ký tự'],
  },
  hinhAnh: {
    type: String,
    default: 'https://via.placeholder.com/300x200?text=No+Image',
  },
  trangThai: {
    type: Boolean,
    default: true,
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
});

export default mongoose.models.MonAnKem || mongoose.model('MonAnKem', MonAnKemSchema);