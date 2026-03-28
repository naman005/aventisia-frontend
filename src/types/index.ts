export interface KnowledgeBase {
  id: string;
  name: string;
  description: string;
  createdOn: string;
}

export interface SidebarItem {
  id: string;
  label: string;
  icon: string;
  active?: boolean;
}

export interface CreateKnowledgeBaseFormData {
  name: string;
  description: string;
  vectorStore: string;
  llmEmbeddingModel: string;
}
