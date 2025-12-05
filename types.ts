export interface SubTask {
  id: string;
  text: string;
  completed: boolean;
}

export interface Task {
  id: string;
  text: string;
  completed: boolean;
  subtasks: SubTask[];
  isExpanded: boolean;
  isLoadingAI: boolean;
}

export interface GeminiResponse {
  subtasks: string[];
}