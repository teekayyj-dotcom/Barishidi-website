export default async (request: Request) => {
  const url = new URL(request.url);
  const ngrokUrl = 'https://gluten-pope-cucumber.ngrok-free.dev' + url.pathname + url.search;
  
  const response = await fetch(ngrokUrl, {
    headers: {
      'ngrok-skip-browser-warning': 'true'
    }
  });

  // Trả về luồng ảnh nguyên bản để tối ưu tốc độ và bộ nhớ
  return new Response(response.body, {
    status: response.status,
    headers: {
      'Content-Type': response.headers.get('content-type') || 'image/jpeg',
      'Cache-Control': 'public, max-age=31536000, immutable'
    }
  });
};
