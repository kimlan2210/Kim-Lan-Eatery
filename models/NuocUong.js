import mongoose from 'mongoose';

const NuocUongSchema = new mongoose.Schema({
  ten: {
    type: String,
    required: [true, 'Vui lòng nhập tên nước uống'],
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
  },
  hinhAnh: {
    type: String,
    default: 'https://via.placeholder.com/300x200?text=No+Image',
  },
  loai: {
    type: String,
    enum: ['nước ngọt', 'nước ép', 'trà', 'cà phê', 'sinh tố', 'khác'],
    default: 'khác',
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

export default mongoose.models.NuocUong || mongoose.model('NuocUong', NuocUongSchema);