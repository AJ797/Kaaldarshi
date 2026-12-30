/* The pinned page table from the implementation plan. */
export const PILLARS = [
  ['data-engineering', 'Data engineering services', 'Data Engineering Services | Kaaldarshi'],
  ['business-systems', 'Custom ERP and CRM development', 'Custom ERP and CRM Development | Kaaldarshi'],
  ['analytics-ai', 'Advanced analytics and AI services', 'Advanced Analytics and AI Services | Kaaldarshi'],
  ['operational-intelligence', 'Operational intelligence', 'Operational Intelligence | Kaaldarshi'],
  ['platform-operations', 'Data platform services', 'Data Platform Services | Kaaldarshi'],
  ['strategy', 'Data strategy consulting', 'Data Strategy Consulting | Kaaldarshi'],
].map(([slug, h1, seoTitle]) => ({ slug, h1, seoTitle, path: `/solutions/${slug}` }));

export const SERVICES = [
  ['data-engineering', 'data-modeling', 'Data modeling services', 'Data Modeling Services | Kaaldarshi'],
  ['data-engineering', 'data-pipelines', 'Data pipeline development', 'Data Pipeline Development | Kaaldarshi'],
  ['data-engineering', 'platform-modernization', 'Data platform modernization', 'Data Platform Modernization | Kaaldarshi'],
  ['data-engineering', 'systems-integration', 'Data integration services', 'Data Integration Services | Kaaldarshi'],
  ['business-systems', 'custom-erp-development', 'Custom ERP development', 'Custom ERP Development | Kaaldarshi'],
  ['business-systems', 'custom-crm-development', 'Custom CRM development', 'Custom CRM Development | Kaaldarshi'],
  ['business-systems', 'custom-software', 'Custom business software development', 'Custom Business Software Development | Kaaldarshi'],
  ['analytics-ai', 'predictive-analytics', 'Predictive analytics services', 'Predictive Analytics Services | Kaaldarshi'],
  ['analytics-ai', 'demand-forecasting', 'Demand forecasting services', 'Demand Forecasting Services | Kaaldarshi'],
  ['analytics-ai', 'machine-learning', 'Machine learning development services', 'Machine Learning Development Services | Kaaldarshi'],
  ['analytics-ai', 'business-intelligence', 'Business intelligence services', 'Business Intelligence Services | Kaaldarshi'],
  ['operational-intelligence', 'real-time-monitoring', 'Real-time operations monitoring', 'Real-Time Operations Monitoring | Kaaldarshi'],
  ['operational-intelligence', 'kpi-systems', 'KPI dashboard development', 'KPI Dashboard Development | Kaaldarshi'],
  ['operational-intelligence', 'anomaly-detection', 'Anomaly detection services', 'Anomaly Detection Services | Kaaldarshi'],
  ['operational-intelligence', 'supply-chain-risk', 'Supply chain risk monitoring', 'Supply Chain Risk Monitoring | Kaaldarshi'],
  ['platform-operations', 'mlops', 'MLOps services', 'MLOps Services | Kaaldarshi'],
  ['platform-operations', 'llmops', 'LLMOps services', 'LLMOps Services | Kaaldarshi'],
  ['platform-operations', 'managed-operations', 'Managed analytics services', 'Managed Analytics Services | Kaaldarshi'],
  ['strategy', 'data-audit', 'Data audit services', 'Data Audit Services | Kaaldarshi'],
  ['strategy', 'data-roadmap', 'Data and AI roadmap', 'Data and AI Roadmap | Kaaldarshi'],
].map(([pillar, slug, h1, seoTitle]) => ({
  pillar,
  slug,
  h1,
  seoTitle,
  path: `/solutions/${pillar}/${slug}`,
}));
