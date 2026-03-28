import { KnowledgeBase } from '../types';

export const knowledgeBases: KnowledgeBase[] = [
  {
    id: '1',
    name: 'Test',
    description:
      'Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry\'s standard dummy',
    createdOn: '14/07/2025',
  },
  {
    id: '2',
    name: 'Test',
    description:
      'Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry\'s standard dummy',
    createdOn: '14/07/2025',
  },
  {
    id: '3',
    name: 'Test',
    description:
      'Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry\'s standard dummy',
    createdOn: '14/07/2025',
  },
  {
    id: '4',
    name: 'Test',
    description:
      'Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry\'s standard dummy',
    createdOn: '14/07/2025',
  },
  {
    id: '5',
    name: 'Test',
    description:
      'Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry\'s standard dummy',
    createdOn: '14/07/2025',
  },
  {
    id: '6',
    name: 'Test',
    description:
      'Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry\'s standard dummy',
    createdOn: '14/07/2025',
  },
];

export const vectorStoreOptions = ['Qdrant', 'Pinecone', 'Weaviate', 'Milvus', 'Chroma'];

export const llmEmbeddingModelOptions = [
  'text-embedding-ada-002',
  'text-embedding-3-small',
  'text-embedding-3-large',
  'text-embedding-gecko',
];
