import { describe, expect, it } from 'vitest';
import { buildAuditReportPdf } from '../src/build-audit-report-pdf.js';

describe('buildAuditReportPdf', () => {
  it('builds a PDF with Spanish labels and unsupported glyphs', async () => {
    const bytes = await buildAuditReportPdf(
      {
        input: {
          brand: 'Acme → 中文',
          url: 'https://example.com/',
          includeAiVisibility: false,
        },
        score: 72,
        verdict: 'La preparación del sitio necesita trabajo',
        dimensions: [
          { id: 'site-readiness', score: 72 },
          { id: 'ai-visibility', score: null },
        ],
        findings: [
          {
            id: 'missing-llms-txt',
            dimensionId: 'site-readiness',
            impact: 'medium',
            kind: 'gap',
            problem: 'Falta llms.txt',
            whatToDo: 'Añade un llms.txt en la raíz del sitio.',
            status: 'pending',
          },
        ],
        createdAt: '2026-04-15T12:00:00.000Z',
      },
      {
        labels: {
          title: 'Informe de auditoría Geo Lens',
          scoreLabel: 'Puntuación general',
          dimensionsTitle: 'Dimensiones',
          gapsTitle: 'Principales brechas',
          strengthsTitle: 'Lo que está bien',
          dimensionLabels: {
            'site-readiness': 'Preparación del sitio',
            'ai-visibility': 'Visibilidad en IA',
          },
          impactLabels: {
            high: 'Alto impacto',
            medium: 'Impacto medio',
            low: 'Bajo impacto',
          },
        },
      },
    );

    expect(bytes.byteLength).toBeGreaterThan(100);
    expect(bytes[0]).toBe(0x25);
    expect(String.fromCharCode(bytes[1], bytes[2], bytes[3])).toBe('PDF');
  });
});
