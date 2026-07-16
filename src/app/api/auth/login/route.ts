import { NextRequest, NextResponse } from 'next/server';
import { cookies } from 'next/headers';

const ADMIN_EMAIL = 'admin001@admin.ad';
const ADMIN_PASSWORD = '159753AboShm';

export async function POST(request: NextRequest) {
  try {
    const { email, password } = await request.json();

    if (email === ADMIN_EMAIL && password === ADMIN_PASSWORD) {
      // إنشاء كوكيز للجلسة
      const cookieStore = await cookies();
      cookieStore.set('admin_auth', 'true', {
        httpOnly: true,
        secure: process.env.NODE_ENV === 'production',
        maxAge: 60 * 60 * 24 * 7, // أسبوع واحد
        path: '/',
      });

      return NextResponse.json({ message: 'تم تسجيل الدخول بنجاح' });
    } else {
      return NextResponse.json(
        { message: 'بريد إلكتروني أو كلمة مرور غير صحيحة' },
        { status: 401 }
      );
    }
  } catch (error) {
    return NextResponse.json(
      { message: 'حدث خطأ أثناء تسجيل الدخول' },
      { status: 500 }
    );
  }
}

export async function GET() {
  // للتحقق من حالة تسجيل الدخول
  const cookieStore = await cookies();
  const auth = cookieStore.get('admin_auth');
  return NextResponse.json({ isAuthenticated: auth?.value === 'true' });
}

export async function DELETE() {
  // تسجيل الخروج
  const cookieStore = await cookies();
  cookieStore.delete('admin_auth');
  return NextResponse.json({ message: 'تم تسجيل الخروج بنجاح' });
}
