import dbConnect from '@/lib/mongodb';
import DoAnVat from '@/models/DoAnVat';
import { NextResponse } from 'next/server';

export async function GET() {
  try {
    await dbConnect();
    const doAnVats = await DoAnVat.find({ trangThai: true }).sort({ createdAt: -1 });
    return NextResponse.json({ success: true, data: doAnVats });
  } catch (error) {
    return NextResponse.json(
      { success: false, error: error.message },
      { status: 500 }
    );
  }
}

export async function POST(request) {
  try {
    await dbConnect();
    const body = await request.json();
    
    const doAnVat = await DoAnVat.create({
      ...body,
      gia: Number(body.gia)
    });
    
    return NextResponse.json({ success: true, data: doAnVat }, { status: 201 });
  } catch (error) {
    return NextResponse.json(
      { success: false, error: error.message },
      { status: 400 }
    );
  }
}