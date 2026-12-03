export const SERVICE_DESK_URL = 'https://servicedesk.cncf.io';

// Display order of category sections.
export const CATEGORIES = [
  { id: 'governance', label: 'Governance, legal & funding' },
  { id: 'infrastructure', label: 'Infrastructure & CI/CD' },
  { id: 'tools', label: 'Developer & AI tools' },
  { id: 'security', label: 'Security' },
  { id: 'community', label: 'Communication & collaboration' },
  { id: 'support', label: 'Support & project health' },
  { id: 'growth', label: 'Growth, events & training' },
];

export const REQUEST_METHODS = [
  { id: 'service-desk', label: 'Service Desk' },
  { id: 'vendor', label: 'Apply to vendor' },
  { id: 'form-email', label: 'Form, proposal, or email' },
  { id: 'none', label: 'No request needed' },
];

export const MATURITY_LABELS = {
  sandbox: 'Sandbox',
  incubating: 'Incubating',
  graduated: 'Graduated',
};
