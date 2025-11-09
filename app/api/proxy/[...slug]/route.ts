import { NextResponse } from 'next/server';
import httpProxy from 'http-proxy';

const proxy = httpProxy.createProxyServer();

export async function GET(req: Request) {
  return new Promise((resolve, reject) => {
    req.headers.host = new URL(process.env.API_URL!).host;

    proxy.web(req as any, new (require('http').ServerResponse)(req) as any, { target: process.env.API_URL, changeOrigin: true }, (err) => {
      if (err) {
        console.error('Proxy error:', err);
        reject(new NextResponse('Proxy error', { status: 500 }));
      } else {
        resolve(new NextResponse(null, { status: 200 }));
      }
    });
  });
}