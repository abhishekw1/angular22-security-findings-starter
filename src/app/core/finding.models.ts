export type Severity = 'critical' | 'high' | 'medium' | 'low';
export type FindingStatus = 'open' | 'triaged' | 'resolved';
export type Sort = 'severity' | 'updatedAt';

export const SEVERITY_OPTIONS = [
  { value: 'critical', label: 'Critical' },
  { value: 'high', label: 'High' },
  { value: 'medium', label: 'Medium' },
  { value: 'low', label: 'Low' },
] satisfies { value: Severity; label: string }[];

export const FINDING_STATUS_OPTIONS = [
  { value: 'open', label: 'Open' },
  { value: 'triaged', label: 'Triaged' },
  { value: 'resolved', label: 'Resolved' },
] satisfies { value: FindingStatus; label: string }[];

export const SORT_OPTIONS = [
  { value: 'severity', label: 'Severity' },
  { value: 'updatedAt', label: 'Last Updated' },
] satisfies { value: Sort; label: string }[];

export interface SelectOption {
  value: string;
  label: string;
}

export interface FindingDto {
  id: string;
  title: string;
  severity: string;
  status: string;
  asset: string;
  description?: string;
  updatedAt: string;
}

export interface Finding {
  id: string;
  title: string;
  severity: Severity;
  status: FindingStatus;
  asset: string;
  description: string;
  updatedAt: Date;
}

export type SeverityCountMap = Record<Severity, number>;

export type FindingEventDto =
  | { type: 'created'; finding: FindingDto }
  | { type: 'updated'; finding: FindingDto }
  | { type: 'deleted'; id: string };

export type FindingStreamMessage =
  | { kind: 'event'; event: FindingEventDto }
  | { kind: 'status'; status: 'connected' | 'reconnecting' }
  | { kind: 'error'; message: string };
