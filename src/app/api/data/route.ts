import { NextRequest, NextResponse } from 'next/server';
import { getData, saveData } from '../../../../lib/db';

export async function GET() {
  try {
    const data = await getData();
    return NextResponse.json(data);
  } catch (error) {
    console.error('Error reading data:', error);
    return NextResponse.json({ message: 'Error reading data' }, { status: 500 });
  }
}

export async function POST(request: NextRequest) {
  try {
    const data = await request.json();
    await saveData(data);
    return NextResponse.json({ message: 'Data updated successfully' });
  } catch (error) {
    console.error('Error writing data:', error);
    return NextResponse.json({ message: 'Error updating data' }, { status: 500 });
  }
}