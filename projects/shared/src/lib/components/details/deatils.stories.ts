import type { Meta, StoryObj } from '@storybook/angular';
import { Details } from './details';
import { Finding } from '../../core/finding.models';

const mockFindingCritical: Finding = {
  id: 'FIND-1092',
  title: 'Remote Code Execution in Authentication Service',
  severity: 'critical',
  status: 'open',
  asset: 'auth-service.prod.net',
  description: 'An unauthenticated remote code execution vulnerability was identified in the authentication service due to unsanitized input processing.',
  updatedAt: new Date('2026-08-19T14:30:00Z'),
};

const mockFindingHigh: Finding = {
  id: 'FIND-2041',
  title: 'SQL Injection in Reporting API',
  severity: 'high',
  status: 'triaged',
  asset: 'reporting-api.internal',
  description: 'Improper parameter binding in SQL query allows authenticated users to extract metadata from database tables.',
  updatedAt: new Date('2026-08-18T09:15:00Z'),
};

const mockFindingResolved: Finding = {
  id: 'FIND-3015',
  title: 'Insecure Direct Object Reference on User Profile',
  severity: 'low',
  status: 'resolved',
  asset: 'portal.example.com',
  description: 'User ID parameters were vulnerable to manipulation, now remediated with strict tenant context validation.',
  updatedAt: new Date('2026-08-15T11:00:00Z'),
};

const meta: Meta<Details> = {
  title: 'Details',
  component: Details,
};

export default meta;
type Story = StoryObj<Details>;

export const NoSelection: Story = {
  args: {
    finding: null,
  },
};

export const Default: Story = {
  args: {
    finding: mockFindingCritical,
  },
};

export const HighSeverity: Story = {
  args: {
    finding: mockFindingHigh,
  },
};

export const ResolvedFinding: Story = {
  args: {
    finding: mockFindingResolved,
  },
};
