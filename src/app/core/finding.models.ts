export type Severity = 'critical' | 'high' | 'medium' | 'low';
export type FindingStatus = 'open' | 'triaged' | 'resolved';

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

export type FindingEventDto =
  | { type: 'created'; finding: FindingDto }
  | { type: 'updated'; finding: FindingDto }
  | { type: 'deleted'; id: string };

export type FindingStreamMessage =
  | { kind: 'event'; event: FindingEventDto }
  | { kind: 'status'; status: 'connected' | 'reconnecting' }
  | { kind: 'error'; message: string };
