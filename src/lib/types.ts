// Core types for the application

// User types
export interface User {
  id: string;
  name: string;
  email: string;
  avatar?: string;
  role: 'admin' | 'manager' | 'developer' | 'viewer';
}

// Organization types
export interface Organization {
  id: string;
  name: string;
  logo?: string;
}

// Team types
export interface Team {
  id: string;
  name: string;
  organizationId: string;
  members: string[]; // User IDs
  repositories: string[]; // Repository IDs
}

// Repository types
export interface Repository {
  id: string;
  name: string;
  provider: 'github' | 'gitlab' | 'bitbucket';
  url: string;
  teamId: string;
}

// PR types
export interface PullRequest {
  id: string;
  title: string;
  description: string;
  author: string; // User ID
  reviewers: string[]; // User IDs
  status: 'open' | 'closed' | 'merged';
  createdAt: string;
  updatedAt: string;
  repositoryId: string;
  branchName: string;
  healthScore?: number;
  mergeConfidence?: number;
  codeQualityIssues?: number;
  securityIssues?: number;
}

// DORA Metrics types
export interface DORAMetrics {
  deploymentFrequency: number;
  leadTime: number;
  meanTimeToRestore: number;
  changeFailureRate: number;
}

// Engineering Analytics types
export interface EngineeringAnalytics {
  codeReviewSpeed: number;
  prThroughput: number;
  bottlenecks: string[];
  resourceAllocation: Record<string, number>;
  developerProductivity: number[];
}

// Project/Initiative types
export interface Initiative {
  id: string;
  name: string;
  description: string;
  status: 'planning' | 'in-progress' | 'completed' | 'at-risk';
  startDate: string;
  endDate: string;
  teamId: string;
  progress: number;
  riskLevel: 'low' | 'medium' | 'high';
  timeSpent: Record<string, number>; // Developer ID to hours
}

// Sprint types
export interface Sprint {
  id: string;
  name: string;
  startDate: string;
  endDate: string;
  teamId: string;
  status: 'planned' | 'active' | 'completed';
  health: 'good' | 'warning' | 'critical';
  completedStories: number;
  totalStories: number;
}

// Feedback types
export interface FeedbackSurvey {
  id: string;
  title: string;
  questions: FeedbackQuestion[];
  teamId: string;
  createdAt: string;
  status: 'active' | 'completed';
  respondents: number;
}

export interface FeedbackQuestion {
  id: string;
  text: string;
  type: 'rating' | 'text' | 'multiple-choice';
  options?: string[];
}

// Integration types
export interface Integration {
  id: string;
  type: 'github' | 'gitlab' | 'jira' | 'slack' | 'bitbucket' | 'linear' | 'github-actions' | 'circleci' | 'jenkins' | 'gitlab-ci';
  organizationId: string;
  status: 'active' | 'inactive' | 'error';
  config: Record<string, unknown>;
  lastSync?: string;
}

// External user mapping
export interface ExternalUserMapping {
  id: string;
  internalUserId: string;
  externalProvider: string; // 'github', 'gitlab', etc.
  externalUserId: string;
  externalUsername: string;
  externalEmail?: string;
}

// GitHub specific types
export interface GitHubPullRequest {
  id: string;
  prNumber: number;
  title: string;
  body: string;
  state: 'open' | 'closed' | 'merged';
  createdAt: string;
  updatedAt: string;
  mergedAt?: string;
  closedAt?: string;
  userId: string; // Author's internal user ID (after mapping)
  reviewers: string[]; // Internal user IDs (after mapping)
  repositoryId: string;
  branchName: string;
  baseBranchName: string;
  commitCount: number;
  commentCount: number;
  additions: number;
  deletions: number;
  labels: string[];
}

// Issue tracker specific types
export interface TrackerIssue {
  id: string;
  issueKey: string; // e.g., PROJECT-123
  title: string;
  description: string;
  status: string;
  issueType: string; // 'bug', 'feature', 'epic', etc.
  priority: string;
  assigneeId?: string; // Internal user ID (after mapping)
  reporterId?: string; // Internal user ID (after mapping)
  createdAt: string;
  updatedAt: string;
  resolvedAt?: string;
  dueDate?: string;
  storyPoints?: number;
  sprintId?: string;
  projectId: string;
  labels: string[];
  linkedPullRequests: string[]; // PR IDs
}

// CI/CD specific types
export interface CICDPipeline {
  id: string;
  pipelineId: string; // External pipeline ID
  provider: string; // 'github-actions', 'circleci', etc.
  repositoryId: string;
  branch: string;
  commitSha: string;
  status: 'running' | 'success' | 'failure' | 'cancelled';
  startedAt: string;
  finishedAt?: string;
  duration: number; // In seconds
  triggeredBy?: string; // Internal user ID (after mapping)
  jobs: CICDJob[];
  deploymentEnvironment?: string;
  pullRequestId?: string;
}

export interface CICDJob {
  id: string;
  jobId: string; // External job ID
  pipelineId: string;
  name: string;
  status: 'running' | 'success' | 'failure' | 'cancelled';
  startedAt: string;
  finishedAt?: string;
  duration: number; // In seconds
  logs?: string;
  testResults?: {
    total: number;
    passed: number;
    failed: number;
    skipped: number;
  };
  codeCoverage?: number; // Percentage
}

// Alert types
export interface Alert {
  id: string;
  title: string;
  description: string;
  severity: 'info' | 'warning' | 'critical';
  createdAt: string;
  targetType: 'user' | 'team' | 'repository' | 'pr';
  targetId: string;
  read: boolean;
}

// Dashboard widget types
export interface Widget {
  id: string;
  type: 'dora' | 'pr-activity' | 'team-health' | 'sprint-progress' | 'code-quality' | 'resource-allocation';
  title: string;
  size: 'small' | 'medium' | 'large';
  config: Record<string, unknown>;
}

// Dashboard types
export interface Dashboard {
  id: string;
  name: string;
  ownerId: string; // User ID
  teamId?: string;
  widgets: Widget[];
  isDefault: boolean;
}

// Report types
export interface Report {
  id: string;
  name: string;
  description: string;
  schedule: 'daily' | 'weekly' | 'monthly' | 'custom';
  lastGenerated?: string;
  recipients: string[]; // Email addresses
  template: string;
  filters: Record<string, unknown>;
}