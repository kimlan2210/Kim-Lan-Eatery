import dbConnect from '@/lib/mongodb';
import NuocUong from '@/models/NuocUong';
import { NextResponse } from 'next/server';

export async function GET(request, { params }) {
  try {
    await dbConnect();
    const nuocUong = await NuocUong.findById(params.id);
    
    if (!nuocUong) {
      return NextResponse.json(
        { success: false, error: 'Không tìm thấy nước uống' },
        { status: 404 }
      );
    }
    
    return NextResponse.json({ success: true, data: nuocUong });
  } catch (error) {
    return NextResponse.json(
      { success: false, error: error.message },
      { status: 500 }
    );
  }
}

export async function PUT(request, { params }) {
  try {
    await dbConnect();
    const body = await request.json();
    
    const nuocUong = await NuocUong.findByIdAndUpdate(
      params.id,
      {
        ...body,
        gia: body.gia ? Number(body.gia) : undefined
      },
      { new: true, runValidators: true }
    );
    
    if (!nuocUong) {
      return NextResponse.json(
        { success: false, error: 'Không tìm thấy nước uống' },
        { status: 404 }
      );
    }
    
    return NextResponse.json({ success: true, data: nuocUong });
  } catch (error) {
    return NextResponse.json(
      { success: false, error: error.message },
      { status: 400 }
    );
  }
}

export async function DELETE(request, { params }) {
  try {
    await dbConnect();
    
    const nuocUong = await NuocUong.findByIdAndUpdate(
      params.id,
      { trangThai: false },
      { new: true }
    );
    
    if (!nuocUong) {
      return NextResponse.json(
        { success: false, error: 'Không tìm thấy nước uống' },
        { status: 404 }
      );
    }
    
    return NextResponse.json({ success: true, data: nuocUong });
  } catch (error) {
    return NextResponse.json(
      { success: false, error: error.message },
      { status: 500 }
    );
  }
}