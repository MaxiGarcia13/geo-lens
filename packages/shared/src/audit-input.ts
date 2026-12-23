export interface AuditInput {
  url: string;
  brand: string;
  includeAiVisibility: boolean;
  region?: string;
  category?: string;
  competitors?: string[];
  positioning?: string;
}
