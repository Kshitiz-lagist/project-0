import { Integration, ExternalUserMapping, GitHubPullRequest, TrackerIssue, CICDPipeline } from '../types';

// In a real app, these would make actual API calls to the backend
// For now, they use localStorage as a simple data store

const INTEGRATIONS_KEY = 'devinsight_integrations';
const USER_MAPPINGS_KEY = 'devinsight_user_mappings';
const PULL_REQUESTS_KEY = 'devinsight_pull_requests';
const ISSUES_KEY = 'devinsight_issues';
const PIPELINES_KEY = 'devinsight_pipelines';

// Integration Management
export const getIntegrations = (): Integration[] => {
  const stored = localStorage.getItem(INTEGRATIONS_KEY);
  return stored ? JSON.parse(stored) : [];
};

export const saveIntegration = (integration: Integration): Integration => {
  const integrations = getIntegrations();
  const existingIndex = integrations.findIndex(i => i.id === integration.id);

  if (existingIndex >= 0) {
    integrations[existingIndex] = integration;
  } else {
    integrations.push(integration);
  }

  localStorage.setItem(INTEGRATIONS_KEY, JSON.stringify(integrations));
  return integration;
};

export const deleteIntegration = (id: string): boolean => {
  const integrations = getIntegrations();
  const filteredIntegrations = integrations.filter(i => i.id !== id);
  
  if (filteredIntegrations.length < integrations.length) {
    localStorage.setItem(INTEGRATIONS_KEY, JSON.stringify(filteredIntegrations));
    return true;
  }
  
  return false;
};

export const testIntegrationConnection = async (integration: Integration): Promise<boolean> => {
  // In a real app, this would test the connection to the external service
  // For demo purposes, we'll just simulate a successful connection
  await new Promise(resolve => setTimeout(resolve, 1500));
  return true;
};

export const syncIntegrationData = async (integrationId: string): Promise<boolean> => {
  // In a real app, this would trigger a sync with the external service
  const integrations = getIntegrations();
  const integration = integrations.find(i => i.id === integrationId);
  
  if (!integration) return false;
  
  // Update the last sync time
  integration.lastSync = new Date().toISOString();
  saveIntegration(integration);
  
  return true;
};

// User Mapping
export const getUserMappings = (): ExternalUserMapping[] => {
  const stored = localStorage.getItem(USER_MAPPINGS_KEY);
  return stored ? JSON.parse(stored) : [];
};

export const saveUserMapping = (mapping: ExternalUserMapping): ExternalUserMapping => {
  const mappings = getUserMappings();
  const existingIndex = mappings.findIndex(m => m.id === mapping.id);

  if (existingIndex >= 0) {
    mappings[existingIndex] = mapping;
  } else {
    mappings.push(mapping);
  }

  localStorage.setItem(USER_MAPPINGS_KEY, JSON.stringify(mappings));
  return mapping;
};

// GitHub Pull Requests
export const getPullRequests = (): GitHubPullRequest[] => {
  const stored = localStorage.getItem(PULL_REQUESTS_KEY);
  return stored ? JSON.parse(stored) : [];
};

export const savePullRequest = (pr: GitHubPullRequest): GitHubPullRequest => {
  const prs = getPullRequests();
  const existingIndex = prs.findIndex(p => p.id === pr.id);

  if (existingIndex >= 0) {
    prs[existingIndex] = pr;
  } else {
    prs.push(pr);
  }

  localStorage.setItem(PULL_REQUESTS_KEY, JSON.stringify(prs));
  return pr;
};

// Issue Tracker Issues
export const getIssues = (): TrackerIssue[] => {
  const stored = localStorage.getItem(ISSUES_KEY);
  return stored ? JSON.parse(stored) : [];
};

export const saveIssue = (issue: TrackerIssue): TrackerIssue => {
  const issues = getIssues();
  const existingIndex = issues.findIndex(i => i.id === issue.id);

  if (existingIndex >= 0) {
    issues[existingIndex] = issue;
  } else {
    issues.push(issue);
  }

  localStorage.setItem(ISSUES_KEY, JSON.stringify(issues));
  return issue;
};

// CI/CD Pipelines
export const getPipelines = (): CICDPipeline[] => {
  const stored = localStorage.getItem(PIPELINES_KEY);
  return stored ? JSON.parse(stored) : [];
};

export const savePipeline = (pipeline: CICDPipeline): CICDPipeline => {
  const pipelines = getPipelines();
  const existingIndex = pipelines.findIndex(p => p.id === pipeline.id);

  if (existingIndex >= 0) {
    pipelines[existingIndex] = pipeline;
  } else {
    pipelines.push(pipeline);
  }

  localStorage.setItem(PIPELINES_KEY, JSON.stringify(pipelines));
  return pipeline;
};