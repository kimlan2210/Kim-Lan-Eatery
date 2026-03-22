import dbConnect from '@/lib/mongodb';
import MonAnKem from '@/models/MonAnKem';
import { NextResponse } from 'next/server';

// GET - Lấy chi tiết món ăn
export async function GET(request, { params }) {
  try {
    await dbConnect();
    const monAn = await MonAnKem.findById(params.id);
    
    if (!monAn) {
      return NextResponse.json(
        { success: false, error: 'Không tìm thấy món ăn' },
        { status: 404 }
      );
    }
    
    return NextResponse.json({ success: true, data: monAn });
  } catch (error) {
    return NextResponse.json(
      { success: false, error: error.message },
      { status: 500 }
    );
  }
}

// PUT - Cập nhật món ăn
export async function PUT(request, { params }) {
  try {
    await dbConnect();
    const body = await request.json();
    
    const monAn = await MonAnKem.findByIdAndUpdate(
      params.id,
      {
        ...body,
        gia: body.gia ? Number(body.gia) : undefined
      },
      { new: true, runValidators: true }
    );
    
    if (!monAn) {
      return NextResponse.json(
        { success: false, error: 'Không tìm thấy món ăn' },
        { status: 404 }
      );
    }
    
    return NextResponse.json({ success: true, data: monAn });
  } catch (error) {
    return NextResponse.json(
      { success: false, error: error.message },
      { status: 400 }
    );
  }
}

// DELETE - Xóa món ăn (soft delete)
export async function DELETE(request, { params }) {
  try {
    await dbConnect();
    
    const monAn = await MonAnKem.findByIdAndUpdate(
      params.id,
      { trangThai: false },
      { new: true }
    );
    
    if (!monAn) {
      return NextResponse.json(
        { success: false, error: 'Không tìm thấy món ăn' },
        { status: 404 }
      );
    }
    
    return NextResponse.json({ success: true, data: monAn });
  } catch (error) {
    return NextResponse.json(
      { success: false, error: error.message },
      { status: 500 }
    );
  }
}