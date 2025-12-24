// Base Cosmic object interface
interface CosmicObject {
  id: string;
  slug: string;
  title: string;
  content?: string;
  metadata: Record<string, any>;
  type: string;
  created_at: string;
  modified_at: string;
}

// Game Project
export interface GameProject extends CosmicObject {
  type: 'game-projects';
  metadata: {
    project_name: string;
    user_prompt?: string;
    genre?: {
      key: string;
      value: string;
    };
    complexity_level?: {
      key: string;
      value: string;
    };
    generation_status?: {
      key: string;
      value: string;
    };
    progress_percentage?: number;
    estimated_completion?: string;
    active_agents?: AIAgent[];
    project_tasks?: ProjectTask[];
    generated_files?: GameFile[];
    template?: GameTemplate;
    target_platform?: string[];
    game_engine?: {
      key: string;
      value: string;
    };
    generation_log?: Record<string, any>;
    preview_image?: {
      url: string;
      imgix_url: string;
    };
  };
}

// AI Agent
export interface AIAgent extends CosmicObject {
  type: 'ai-agents';
  metadata: {
    agent_name: string;
    specialization?: {
      key: string;
      value: string;
    };
    description?: string;
    status?: {
      key: string;
      value: string;
    };
    capabilities?: string[];
    performance_rating?: number;
    tasks_completed?: number;
    current_task?: ProjectTask;
    avatar?: {
      url: string;
      imgix_url: string;
    };
    configuration?: Record<string, any>;
  };
}

// Project Task
export interface ProjectTask extends CosmicObject {
  type: 'project-tasks';
  metadata: {
    task_name: string;
    task_description?: string;
    task_type?: {
      key: string;
      value: string;
    };
    status?: {
      key: string;
      value: string;
    };
    priority?: {
      key: string;
      value: string;
    };
    assigned_agent?: AIAgent | string;
    parent_project?: GameProject;
    dependencies?: ProjectTask[];
    progress_percentage?: number;
    estimated_duration?: string;
    output_files?: GameFile[];
    task_logs?: Record<string, any>;
  };
}

// Game File
export interface GameFile extends CosmicObject {
  type: 'game-files';
  metadata: {
    file_name: string;
    file_type?: {
      key: string;
      value: string;
    };
    file_category?: {
      key: string;
      value: string;
    };
    file_path?: string;
    file_content?: string;
    file_attachment?: {
      url: string;
      imgix_url: string;
    };
    file_size?: string;
    generated_by?: AIAgent;
    related_task?: ProjectTask;
    parent_project?: GameProject;
    dependencies?: GameFile[];
    version?: string;
    metadata?: Record<string, any>;
  };
}

// Game Template
export interface GameTemplate extends CosmicObject {
  type: 'game-templates';
  metadata: {
    template_name: string;
    template_description?: string;
    template_genre?: {
      key: string;
      value: string;
    };
    complexity?: {
      key: string;
      value: string;
    };
    recommended_agents?: AIAgent[];
    base_architecture?: Record<string, any>;
    features_included?: string[];
    estimated_time?: string;
    template_icon?: {
      url: string;
      imgix_url: string;
    };
    preview_screenshot?: {
      url: string;
      imgix_url: string;
    };
  };
}