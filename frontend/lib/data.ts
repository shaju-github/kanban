import type { BoardState } from './types';

export function createInitialBoard(): BoardState {
  return [
    {
      id: 'col-1',
      title: 'Backlog',
      cards: [
        {
          id: 'card-1',
          title: 'Define user personas',
          details: 'Identify the key user segments and document their goals, pain points, and behaviours to inform product decisions.',
        },
        {
          id: 'card-2',
          title: 'Set up CI/CD pipeline',
          details: 'Configure automated build and deployment pipeline with staging and production environments.',
        },
        {
          id: 'card-3',
          title: 'Conduct competitive analysis',
          details: 'Review five competing products and document feature gaps and opportunities for differentiation.',
        },
      ],
    },
    {
      id: 'col-2',
      title: 'To Do',
      cards: [
        {
          id: 'card-4',
          title: 'Design onboarding flow',
          details: 'Create wireframes for the new user onboarding experience, covering account setup, welcome screens, and first-use guidance.',
        },
        {
          id: 'card-5',
          title: 'Write API documentation',
          details: 'Document all public endpoints including request/response examples, authentication, and error codes.',
        },
      ],
    },
    {
      id: 'col-3',
      title: 'In Progress',
      cards: [
        {
          id: 'card-6',
          title: 'Implement authentication',
          details: 'Build login, registration, and password reset flows. Integrate JWT tokens and refresh token rotation.',
        },
        {
          id: 'card-7',
          title: 'Dashboard data visualisation',
          details: 'Develop interactive charts for key metrics: active users, revenue, and support ticket volume.',
        },
      ],
    },
    {
      id: 'col-4',
      title: 'In Review',
      cards: [
        {
          id: 'card-8',
          title: 'Notification system',
          details: 'Email and in-app notification service for task assignments, comments, and deadline reminders.',
        },
        {
          id: 'card-9',
          title: 'Performance audit',
          details: 'Run Lighthouse audits across all main pages and implement recommendations to achieve a score above 90.',
        },
      ],
    },
    {
      id: 'col-5',
      title: 'Done',
      cards: [
        {
          id: 'card-10',
          title: 'Project kickoff meeting',
          details: 'Align stakeholders on scope, timeline, and success metrics. Notes distributed to all participants.',
        },
        {
          id: 'card-11',
          title: 'Establish design system',
          details: 'Defined colour palette, typography scale, spacing tokens, and core component library in Figma.',
        },
        {
          id: 'card-12',
          title: 'Database schema design',
          details: 'ERD completed and reviewed. Schema covers users, projects, tasks, comments, and audit logging.',
        },
      ],
    },
  ];
}
