import { createBucketClient } from '@cosmicjs/sdk';

export const cosmic = createBucketClient({
  bucketSlug: import.meta.env.COSMIC_BUCKET_SLUG,
  readKey: import.meta.env.COSMIC_READ_KEY,
  writeKey: import.meta.env.COSMIC_WRITE_KEY
});

// Helper function for error handling
function hasStatus(error: unknown): error is { status: number } {
  return typeof error === 'object' && error !== null && 'status' in error;
}

// Fetch game projects with related data
export async function getGameProjects() {
  try {
    const response = await cosmic.objects
      .find({ type: 'game-projects' })
      .props(['id', 'title', 'slug', 'metadata'])
      .depth(1);
    return response.objects;
  } catch (error) {
    if (hasStatus(error) && error.status === 404) {
      return [];
    }
    throw new Error('Failed to fetch game projects');
  }
}

// Fetch AI agents
export async function getAIAgents() {
  try {
    const response = await cosmic.objects
      .find({ type: 'ai-agents' })
      .props(['id', 'title', 'slug', 'metadata'])
      .depth(1);
    return response.objects;
  } catch (error) {
    if (hasStatus(error) && error.status === 404) {
      return [];
    }
    throw new Error('Failed to fetch AI agents');
  }
}

// Fetch project tasks
export async function getProjectTasks() {
  try {
    const response = await cosmic.objects
      .find({ type: 'project-tasks' })
      .props(['id', 'title', 'slug', 'metadata'])
      .depth(1);
    return response.objects;
  } catch (error) {
    if (hasStatus(error) && error.status === 404) {
      return [];
    }
    throw new Error('Failed to fetch project tasks');
  }
}

// Fetch game files
export async function getGameFiles() {
  try {
    const response = await cosmic.objects
      .find({ type: 'game-files' })
      .props(['id', 'title', 'slug', 'metadata'])
      .depth(1);
    return response.objects;
  } catch (error) {
    if (hasStatus(error) && error.status === 404) {
      return [];
    }
    throw new Error('Failed to fetch game files');
  }
}

// Fetch game templates
export async function getGameTemplates() {
  try {
    const response = await cosmic.objects
      .find({ type: 'game-templates' })
      .props(['id', 'title', 'slug', 'metadata'])
      .depth(1);
    return response.objects;
  } catch (error) {
    if (hasStatus(error) && error.status === 404) {
      return [];
    }
    throw new Error('Failed to fetch game templates');
  }
}