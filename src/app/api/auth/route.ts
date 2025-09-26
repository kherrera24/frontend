// 📁 src/app/api/auth/route.ts
import { NextRequest, NextResponse } from 'next/server';

export const runtime = 'nodejs'; // no usar 'edge': necesitamos headers/cookies completos

const BACKEND_BASE = (process.env.BACKEND_URL || '').replace(/\/+$/, ''); // sin slash final

function buildForwardHeaders(req: NextRequest) {
  const headers = new Headers();

  // ✅ usar forEach en lugar de for...of
  req.headers.forEach((value, key) => {
    const k = key.toLowerCase();
    if (k === 'host' || k === 'content-length') return;
    headers.set(key, value);
  });

  if (!headers.has('content-type')) {
    headers.set('content-type', 'application/json');
  }
  return headers;
}

async function forward(request: NextRequest, { params }: { params: { path: string[] } }) {
  if (!BACKEND_BASE) {
    return NextResponse.json({ error: 'BACKEND_URL no configurada' }, { status: 500 });
  }

  const subpath = params.path?.join('/') ?? '';
  const search = request.nextUrl.search || '';
  const targetUrl = `${BACKEND_BASE}/api/auth/${subpath}${search}`;

  const method = request.method.toUpperCase();
  const headers = buildForwardHeaders(request);

  // reenviar cookies entrantes
  const cookie = request.headers.get('cookie');
  if (cookie) headers.set('cookie', cookie);

  // cuerpo para métodos con body
  let body: BodyInit | null = null;
  if (!['GET', 'HEAD'].includes(method)) {
    const text = await request.text();
    body = text || null;
  }

  const backendRes = await fetch(targetUrl, {
    method,
    headers,
    body,
    redirect: 'manual',
  });

  // copiar headers (incluyendo Set-Cookie)
  const respHeaders = new Headers();
  // undici/next fetch: getSetCookie() en Node; fallback a raw() si existiera
  const setCookies =
    (backendRes.headers as any).getSetCookie?.() ||
    (backendRes.headers as any).raw?.()?.['set-cookie'];

  if (Array.isArray(setCookies)) {
    setCookies.forEach((c: string) => respHeaders.append('set-cookie', c));
  } else {
    const sc = backendRes.headers.get('set-cookie');
    if (sc) respHeaders.append('set-cookie', sc);
  }

  backendRes.headers.forEach((value, key) => {
    if (key.toLowerCase() !== 'set-cookie') {
      respHeaders.set(key, value);
    }
  });

  const buf = await backendRes.arrayBuffer();
  return new NextResponse(buf, { status: backendRes.status, headers: respHeaders });
}

export async function GET(req: NextRequest, ctx: any) { return forward(req, ctx); }
export async function POST(req: NextRequest, ctx: any) { return forward(req, ctx); }
export async function PUT(req: NextRequest, ctx: any) { return forward(req, ctx); }
export async function PATCH(req: NextRequest, ctx: any) { return forward(req, ctx); }
export async function DELETE(req: NextRequest, ctx: any) { return forward(req, ctx); }
export async function HEAD(req: NextRequest, ctx: any) { return forward(req, ctx); }
export async function OPTIONS(req: NextRequest, ctx: any) { return forward(req, ctx); }
