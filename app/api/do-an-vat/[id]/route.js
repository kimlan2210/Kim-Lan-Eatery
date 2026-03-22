import dbConnect from '@/lib/mongodb';
import DoAnVat from '@/models/DoAnVat';
import { NextResponse } from 'next/server';

export async function GET(request, { params }) {
  try {
    await dbConnect();
    const doAnVat = await DoAnVat.findById(params.id);
    
    if (!doAnVat) {
      return NextResponse.json(
        { success: false, error: 'Không tìm thấy đồ ăn vặt' },
        { status: 404 }
      );
    }
    
    return NextResponse.json({ success: true, data: doAnVat });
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
    
    const doAnVat = await DoAnVat.findByIdAndUpdate(
      params.id,
      {
        ...body,
        gia: body.gia ? Number(body.gia) : undefined
      },
      { new: true, runValidators: true }
    );
    
    if (!doAnVat) {
      return NextResponse.json(
        { success: false, error: 'Không tìm thấy đồ ăn vặt' },
        { status: 404 }
      );
    }
    
    return NextResponse.json({ success: true, data: doAnVat });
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
    
    const doAnVat = await DoAnVat.findByIdAndUpdate(
      params.id,
      { trangThai: false },
      { new: true }
    );
    
    if (!doAnVat) {
      return NextResponse.json(
        { success: false, error: 'Không tìm thấy đồ ăn vặt' },
        { status: 404 }
      );
    }
    
    return NextResponse.json({ success: true, data: doAnVat });
  } catch (error) {
    return NextResponse.json(
      { success: false, error: error.message },
      { status: 500 }
    );
  }
}