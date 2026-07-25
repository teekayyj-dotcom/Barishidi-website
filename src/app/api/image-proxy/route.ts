import { NextResponse } from 'next/server';

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const url = searchParams.get('url');

  if (!url) {
    return new NextResponse('Missing url parameter', { status: 400 });
  }

  try {
    const ngrokUrl = url.startsWith('http') ? url : `https://gluten-pope-cucumber.ngrok-free.dev${url}`;
    
    const response = await fetch(ngrokUrl, {
      headers: {
        'ngrok-skip-browser-warning': 'true'
      }
    });

    const buffer = await response.arrayBuffer();

    const headers = new Headers();
    headers.set('Content-Type', response.headers.get('content-type') || 'image/jpeg');
    headers.set('Cache-Control', 'public, max-age=86400');

    return new NextResponse(buffer, {
      status: 200,
      headers
    });
  } catch (error) {
    console.error('Proxy error:', error);
    return new NextResponse('Failed to proxy image', { status: 500 });
  }
}
