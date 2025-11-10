
import { User, Post, Role } from './types';

export const MOCK_USERS: User[] = [
  { id: 'user-1', name: 'Alice Admin', role: Role.ADMIN, email: 'admin@example.com' },
  { id: 'user-2', name: 'Bob Editor', role: Role.EDITOR, email: 'editor@example.com' },
  { id: 'user-3', name: 'Charlie Viewer', role: Role.VIEWER, email: 'viewer@example.com' },
  { id: 'user-4', name: 'Diana Editor', role: Role.EDITOR, email: 'diana@example.com' },
];

export const MOCK_POSTS: Post[] = [
  {
    id: 'post-1',
    title: 'The Future of AI',
    content: 'Exploring the advancements in artificial intelligence and machine learning...',
    authorId: 'user-2', // Bob Editor
    authorName: 'Bob Editor',
    createdAt: '2023-10-26T10:00:00Z'
  },
  {
    id: 'post-2',
    title: 'A Guide to Modern Frontend',
    content: 'An in-depth look at React, Vue, and Svelte frameworks.',
    authorId: 'user-1', // Alice Admin
    authorName: 'Alice Admin',
    createdAt: '2023-10-25T14:30:00Z'
  },
  {
    id: 'post-3',
    title: 'Understanding Containerization',
    content: 'How Docker and Kubernetes are changing the landscape of software deployment.',
    authorId: 'user-4', // Diana Editor
    authorName: 'Diana Editor',
    createdAt: '2023-10-24T09:15:00Z'
  },
];
