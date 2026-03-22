import dbConnect from '@/lib/mongodb';
import MonAnKem from '@/models/MonAnKem';
import { NextResponse } from 'next/server';

// GET - Lấy danh sách món ăn kèm
export async function GET() {
  try {
    await dbConnect();
    const monAns = await MonAnKem.find({ trangThai: true }).sort({ createdAt: -1 });
    return NextResponse.json({ success: true, data: monAns });
  } catch (error) {
    return NextResponse.json(
      { success: false, error: error.message },
      { status: 500 }
    );
  }
}

// POST - Thêm món ăn kèm mới
export async function POST(request) {
  try {
    await dbConnect();
    const body = await request.json();
    
    const monAn = await MonAnKem.create({
      ...body,
      gia: Number(body.gia)
    });
    
    return NextResponse.json({ success: true, data: monAn }, { status: 201 });
  } catch (error) {
    return NextResponse.json(
      { success: false, error: error.message },
      { status: 400 }
    );
  }
}