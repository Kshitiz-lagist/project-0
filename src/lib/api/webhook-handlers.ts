import { GitHubPullRequest, TrackerIssue, CICDPipeline, ExternalUserMapping } from '../types';
import { savePullRequest, saveIssue, savePipeline, saveUserMapping, getUserMappings } from './integrations';

// Define types for webhook payloads
interface GitHubSender {
  login: string;
  id: number;
  [key: string]: unknown;
}

interface GitHubPullRequestPayload {
  pull_request: {
    id: number;
    number: number;
    title: string;
    body?: string;
    state: string;
    merged?: boolean;
    created_at: string;
    updated_at: string;
    merged_at?: string;
    closed_at?: string;
    head: { ref: string };
    base: { ref: string };
    commits?: number;
    comments?: number;
    additions?: number;
    deletions?: number;
    labels?: Array<{ name: string; [key: string]: unknown }>;
    [key: string]: unknown;
  };
  repository: {
    id: number;
    [key: string]: unknown;
  };
  sender: GitHubSender;
  [key: string]: unknown;
}

interface JiraIssuePayload {
  issue: {
    id: string;
    key: string;
    fields: {
      summary: string;
      description?: string;
      status: { name: string; [key: string]: unknown };
      issuetype: { name: string; [key: string]: unknown };
      priority?: { name: string; [key: string]: unknown };
      assignee?: { name: string; [key: string]: unknown };
      reporter?: { name: string; [key: string]: unknown };
      created: string;
      updated: string;
      resolutiondate?: string;
      duedate?: string;
      customfield_10002?: number; // Story points
      sprint?: { id: string; [key: string]: unknown };
      project: { id: string; [key: string]: unknown };
      labels?: string[];
      [key: string]: unknown;
    };
    [key: string]: unknown;
  };
  [key: string]: unknown;
}

interface GitHubWorkflowPayload {
  workflow_run: {
    id: number;
    head_branch: string;
    head_sha: string;
    conclusion: string | null;
    created_at: string;
    updated_at: string;
    pull_requests?: Array<{ id: number; [key: string]: unknown }>;
    [key: string]: unknown;
  };
  repository: {
    id: number;
    [key: string]: unknown;
  };
  sender: GitHubSender;
  [key: string]: unknown;
}

interface GitHubUserPayload {
  id: number;
  login: string;
  email?: string;
  [key: string]: unknown;
}

interface JiraUserPayload {
  accountId: string;
  name: string;
  emailAddress?: string;
  [key: string]: unknown;
}

type WebhookPayload = Record<string, unknown>;

// This simulates webhook handlers that would run on the server
// In a real app, these would be API endpoints that receive webhook payloads

// GitHub webhook handler
export const handleGitHubWebhook = (event: string, payload: WebhookPayload): boolean => {
  try {
    switch (event) {
      case 'pull_request': {
        const prPayload = payload as GitHubPullRequestPayload;
        // Map the external GitHub user to internal user
        const userMappings = getUserMappings();
        const userMapping = userMappings.find(m => 
          m.externalProvider === 'github' && 
          m.externalUsername === prPayload.sender.login
        );
        
        const pr: GitHubPullRequest = {
          id: `gh-pr-${prPayload.pull_request.id}`,
          prNumber: prPayload.pull_request.number,
          title: prPayload.pull_request.title,
          body: prPayload.pull_request.body || '',
          state: prPayload.pull_request.merged ? 'merged' : prPayload.pull_request.state,
          createdAt: prPayload.pull_request.created_at,
          updatedAt: prPayload.pull_request.updated_at,
          mergedAt: prPayload.pull_request.merged_at,
          closedAt: prPayload.pull_request.closed_at,
          userId: userMapping?.internalUserId || 'unknown',
          reviewers: [], // Would map reviewer logins to internal IDs
          repositoryId: `gh-repo-${prPayload.repository.id}`,
          branchName: prPayload.pull_request.head.ref,
          baseBranchName: prPayload.pull_request.base.ref,
          commitCount: prPayload.pull_request.commits || 0,
          commentCount: prPayload.pull_request.comments || 0,
          additions: prPayload.pull_request.additions || 0,
          deletions: prPayload.pull_request.deletions || 0,
          labels: (prPayload.pull_request.labels || []).map(l => l.name),
        };
        
        savePullRequest(pr);
        return true;
      }
      
      case 'push': {
        // Process push events
        return true;
      }
      
      case 'commit_comment': {
        // Process commit comments
        return true;
      }
      
      case 'pull_request_review': {
        // Process PR reviews
        return true;
      }
      
      case 'deployment': {
        // Process deployment events
        return true;
      }
      
      default:
        console.warn(`Unhandled GitHub event: ${event}`);
        return false;
    }
  } catch (error) {
    console.error('Error handling GitHub webhook:', error);
    return false;
  }
};

// Jira webhook handler
export const handleJiraWebhook = (event: string, payload: WebhookPayload): boolean => {
  try {
    switch (event) {
      case 'issue_created':
      case 'issue_updated': {
        const issuePayload = payload as JiraIssuePayload;
        const userMappings = getUserMappings();
        
        // Map Jira users to internal users
        const assigneeMapping = userMappings.find(m => 
          m.externalProvider === 'jira' && 
          m.externalUsername === issuePayload.issue.fields.assignee?.name
        );
        
        const reporterMapping = userMappings.find(m => 
          m.externalProvider === 'jira' && 
          m.externalUsername === issuePayload.issue.fields.reporter?.name
        );
        
        const issue: TrackerIssue = {
          id: `jira-${issuePayload.issue.id}`,
          issueKey: issuePayload.issue.key,
          title: issuePayload.issue.fields.summary,
          description: issuePayload.issue.fields.description || '',
          status: issuePayload.issue.fields.status.name,
          issueType: issuePayload.issue.fields.issuetype.name,
          priority: issuePayload.issue.fields.priority?.name || 'None',
          assigneeId: assigneeMapping?.internalUserId,
          reporterId: reporterMapping?.internalUserId,
          createdAt: issuePayload.issue.fields.created,
          updatedAt: issuePayload.issue.fields.updated,
          resolvedAt: issuePayload.issue.fields.resolutiondate,
          dueDate: issuePayload.issue.fields.duedate,
          storyPoints: issuePayload.issue.fields.customfield_10002, // Assuming this is the story points field
          sprintId: issuePayload.issue.fields.sprint?.id,
          projectId: `jira-project-${issuePayload.issue.fields.project.id}`,
          labels: issuePayload.issue.fields.labels || [],
          linkedPullRequests: [], // Would be populated by PR reference mapping
        };
        
        saveIssue(issue);
        return true;
      }
      
      default:
        console.warn(`Unhandled Jira event: ${event}`);
        return false;
    }
  } catch (error) {
    console.error('Error handling Jira webhook:', error);
    return false;
  }
};

// CI/CD webhook handler (e.g., GitHub Actions)
export const handleCICDWebhook = (provider: string, event: string, payload: WebhookPayload): boolean => {
  try {
    // Process based on CI/CD provider
    switch (provider) {
      case 'github-actions': {
        const workflowPayload = payload as GitHubWorkflowPayload;
        const userMappings = getUserMappings();
        
        const triggeredByMapping = userMappings.find(m => 
          m.externalProvider === 'github' && 
          m.externalUsername === workflowPayload.sender.login
        );
        
        const pipeline: CICDPipeline = {
          id: `gh-workflow-${workflowPayload.workflow_run.id}`,
          pipelineId: workflowPayload.workflow_run.id.toString(),
          provider: 'github-actions',
          repositoryId: `gh-repo-${workflowPayload.repository.id}`,
          branch: workflowPayload.workflow_run.head_branch,
          commitSha: workflowPayload.workflow_run.head_sha,
          status: workflowPayload.workflow_run.conclusion === 'success' ? 'success' : 
                  workflowPayload.workflow_run.conclusion === 'failure' ? 'failure' : 
                  workflowPayload.workflow_run.conclusion === 'cancelled' ? 'cancelled' : 'running',
          startedAt: workflowPayload.workflow_run.created_at,
          finishedAt: workflowPayload.workflow_run.updated_at,
          duration: (new Date(workflowPayload.workflow_run.updated_at).getTime() - 
                    new Date(workflowPayload.workflow_run.created_at).getTime()) / 1000,
          triggeredBy: triggeredByMapping?.internalUserId,
          jobs: [], // Would be populated with job details
          pullRequestId: workflowPayload.workflow_run.pull_requests?.[0]?.id ? 
                        `gh-pr-${workflowPayload.workflow_run.pull_requests[0].id}` : undefined,
        };
        
        savePipeline(pipeline);
        return true;
      }
      
      // Handle other CI providers
      default:
        console.warn(`Unhandled CI/CD provider: ${provider}`);
        return false;
    }
  } catch (error) {
    console.error('Error handling CI/CD webhook:', error);
    return false;
  }
};

// Map external users to internal users
export const mapExternalUser = (provider: string, externalUser: GitHubUserPayload | JiraUserPayload): ExternalUserMapping | null => {
  try {
    switch (provider) {
      case 'github': {
        const githubUser = externalUser as GitHubUserPayload;
        const mapping: ExternalUserMapping = {
          id: `${provider}-${githubUser.id}`,
          internalUserId: '', // Would look up or create an internal user
          externalProvider: provider,
          externalUserId: githubUser.id.toString(),
          externalUsername: githubUser.login,
          externalEmail: githubUser.email,
        };
        
        // For demo purposes, we'll just use a placeholder internal ID
        mapping.internalUserId = `user-${Math.floor(Math.random() * 10000)}`;
        
        saveUserMapping(mapping);
        return mapping;
      }
      
      case 'jira': {
        const jiraUser = externalUser as JiraUserPayload;
        const mapping: ExternalUserMapping = {
          id: `${provider}-${jiraUser.accountId}`,
          internalUserId: '', // Would look up or create an internal user
          externalProvider: provider,
          externalUserId: jiraUser.accountId,
          externalUsername: jiraUser.name,
          externalEmail: jiraUser.emailAddress,
        };
        
        // For demo purposes, we'll just use a placeholder internal ID
        mapping.internalUserId = `user-${Math.floor(Math.random() * 10000)}`;
        
        saveUserMapping(mapping);
        return mapping;
      }
      
      default:
        console.warn(`Unhandled provider for user mapping: ${provider}`);
        return null;
    }
  } catch (error) {
    console.error('Error mapping external user:', error);
    return null;
  }
};