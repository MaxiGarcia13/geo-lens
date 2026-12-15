export const GUIDE_SECTION_IDS = ['scores', 'mcp', 'keys'] as const;

export type GuideSectionId = (typeof GUIDE_SECTION_IDS)[number];

export function isGuideSectionId(value: string): value is GuideSectionId {
  return (GUIDE_SECTION_IDS as readonly string[]).includes(value);
}
