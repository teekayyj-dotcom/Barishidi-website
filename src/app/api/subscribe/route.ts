import { NextResponse } from 'next/server';

export async function POST(request: Request) {
  try {
    const { email } = await request.json();

    if (!email || !/^\S+@\S+\.\S+$/.test(email)) {
      return NextResponse.json(
        { error: 'Email không hợp lệ' },
        { status: 400 }
      );
    }

    const API_URL = process.env.WORDPRESS_API_URL || process.env.NEXT_PUBLIC_WORDPRESS_API_URL || "https://cms.barishidi.com.vn/graphql";
    // Convert GraphQL URL to REST API Base URL
    const REST_API_URL = API_URL.replace('/graphql', '/wp-json/barishidi/v1/subscribe');

    const response = await fetch(REST_API_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Accept': 'application/json',
      },
      body: JSON.stringify({ email }),
    });

    const result = await response.json();

    if (!response.ok) {
      throw new Error(result.message || 'Lỗi khi gọi API WordPress');
    }

    return NextResponse.json({ success: true, message: 'Đăng ký thành công' });
  } catch (error) {
    console.error('Lỗi khi đăng ký nhận tin:', error);
    return NextResponse.json(
      { error: 'Có lỗi xảy ra, vui lòng thử lại sau.' },
      { status: 500 }
    );
  }
}
