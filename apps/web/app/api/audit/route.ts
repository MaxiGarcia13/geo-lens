import { runAudit } from '@geo-lens/analysis';
import { NextResponse } from 'next/server';
import { assertPublicAuditUrl } from '#/utils/assert-public-audit-url.js';
import { classifyWebAuditError } from '#/utils/classify-web-audit-error.js';
import { createSafeFetch } from '#/utils/create-safe-fetch.js';

export const runtime = 'nodejs';

interface AuditRequestBody {
  url?: unknown;
  brand?: unknown;
}

export async function POST(request: Request) {
  let body: AuditRequestBody;
  try {
    body = await request.json() as AuditRequestBody;
  } catch {
    return NextResponse.json({
      error: { code: 'invalid-url' },
    }, { status: 400 });
  }

  if (typeof body.url !== 'string') {
    return NextResponse.json({
      error: { code: 'invalid-url' },
    }, { status: 400 });
  }

  const brand = typeof body.brand === 'string'
    ? body.brand
    : undefined;

  try {
    const parsed = await assertPublicAuditUrl(body.url);
    const result = await runAudit(
      {
        url: parsed.toString(),
        brand,
        includeAiVisibility: false,
      },
      {
        fetchImpl: createSafeFetch(),
      },
    );
    return NextResponse.json(result);
  } catch (error) {
    const classified = classifyWebAuditError(error);
    const status = classified.code === 'invalid-url' || classified.code === 'blocked-url'
      ? 400
      : 502;
    return NextResponse.json({ error: classified }, { status });
  }
}
