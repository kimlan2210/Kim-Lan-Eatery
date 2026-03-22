import dbConnect from '@/lib/mongodb';
import NuocUong from '@/models/NuocUong';
import { NextResponse } from 'next/server';

export async function GET() {
  try {
    await dbConnect();
    const nuocUongs = await NuocUong.find({ trangThai: true }).sort({ createdAt: -1 });
    return NextResponse.json({ success: true, data: nuocUongs });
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
    
    const nuocUong = await NuocUong.create({
      ...body,
      gia: Number(body.gia)
    });
    
    return NextResponse.json({ success: true, data: nuocUong }, { status: 201 });
  } catch (error) {
    return NextResponse.json(
      { success: false, error: error.message },
      { status: 400 }
    );
  }
}