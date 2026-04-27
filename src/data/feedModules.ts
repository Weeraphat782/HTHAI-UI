/** Shared feed learning content — maps to Figma Feed Module cards & detail views */

export type FeedKind = 'video' | 'content'

export type FeedContentSection = {
  heading: string
  body: string
  list?: { title: string; items: string[] }[]
}

export type FeedItem = {
  id: string
  kind: FeedKind
  title: string
  description: string
  tags: string[]
  creator: string
  dateLabel: string
  /** Thumbnail / hero image */
  imageUrl: string
  /** Video-only: optional YouTube id for embed */
  youtubeVideoId?: string
  /** Content-only: long-form article */
  article?: {
    overviewTitle: string
    sections: FeedContentSection[]
  }
}

const DUNE_IMG =
  'https://images.unsplash.com/photo-1509316785289-025f5b846b35?auto=format&fit=crop&w=800&q=80'

export const FEED_ITEMS: FeedItem[] = [
  {
    id: 'how-to-create-a-client-profile',
    kind: 'video',
    title: 'How to create a client profile',
    description:
      'Learn the step-by-step process of creating customer profile',
    tags: ['Client Management', 'System', 'Basic', 'Tag', 'Tag', 'Tag'],
    creator: 'Creator Name',
    dateLabel: 'Jan 10, 2026',
    imageUrl: DUNE_IMG,
    youtubeVideoId: 'dQw4w9WgXcQ',
  },
  {
    id: 'master-luxury-client-engagement',
    kind: 'video',
    title: 'Master Luxury Client Engagement',
    description: 'Learn the step-by-step process of creating customer profile',
    tags: ['Customer Engagement', 'Training'],
    creator: 'Creator Name',
    dateLabel: 'Jan 10, 2026',
    imageUrl: DUNE_IMG,
    youtubeVideoId: '9bZkp7q19f0',
  },
  {
    id: 'spring-2026-collection-overview',
    kind: 'content',
    title: 'Spring 2026 Collection Overview',
    description:
      'Detail guide to the new Spring 2026 collection including key pieces, pricing, and selling points',
    tags: ['Product Knowledge', 'Collection'],
    creator: 'Creator Name',
    dateLabel: 'Jan 10, 2026',
    imageUrl: DUNE_IMG,
    article: {
      overviewTitle: 'Content Overview',
      sections: [
        {
          heading: 'The Art of Active Listening',
          body: 'When a customer presents a complaint, the first step is always to listen - truly listen.',
        },
        {
          heading: 'Key Principles',
          body: '',
          list: [
            {
              title: 'Key Principles',
              items: [
                'Stay Calm: Maintain composure regardless of the situation',
                'Show Empathy: Acknowledge their feelings and frustration',
                'Take Ownership: Even if it is not your fault, own the solution',
                'Act Quickly: Resolve issues promptly and professionally',
              ],
            },
          ],
        },
        {
          heading: 'Example Scenarios',
          body: 'Learn from real-world examples of how our top advisors have turned challenging situations into positive outcomes.',
        },
      ],
    },
  },
  {
    id: 'management-tasks-and-appointment',
    kind: 'content',
    title: 'Management tasks and appointment',
    description:
      'Complete guide to using the task management and appointment booking features',
    tags: ['Tutorial', 'Task', 'Appointment'],
    creator: 'Creator Name',
    dateLabel: 'Jan 10, 2026',
    imageUrl: DUNE_IMG,
    article: {
      overviewTitle: 'Content Overview',
      sections: [
        {
          heading: 'The Art of Active Listening',
          body: 'When a customer presents a complaint, the first step is always to listen - truly listen.',
        },
        {
          heading: 'Key Principles',
          body: '',
          list: [
            {
              title: 'Key Principles',
              items: [
                'Stay Calm: Maintain composure regardless of the situation',
                'Show Empathy: Acknowledge their feelings and frustration',
                'Take Ownership: Even if it is not your fault, own the solution',
                'Act Quickly: Resolve issues promptly and professionally',
              ],
            },
          ],
        },
        {
          heading: 'Example Scenarios',
          body: 'Learn from real-world examples of how our top advisors have turned challenging situations into positive outcomes.',
        },
      ],
    },
  },
  {
    id: 'advanced-cross-selling-techniques',
    kind: 'video',
    title: 'Advanced Cross-Selling Techniques',
    description:
      'Master the art of suggesting complementary products to enhance client satisfaction and ...',
    tags: ['Sale', 'Technique', 'Revenue'],
    creator: 'Creator Name',
    dateLabel: 'Jan 10, 2026',
    imageUrl: DUNE_IMG,
    youtubeVideoId: '9bZkp7q19f0',
  },
  {
    id: 'client-profile-deep-dive',
    kind: 'content',
    title: 'How to create a client profile',
    description: 'Learn the step by step process of creating client profile',
    tags: ['Client Management', 'System', 'Basic', 'Tag', 'Tag', 'Tag'],
    creator: 'Creator Name',
    dateLabel: 'Jan 10, 2026',
    imageUrl: DUNE_IMG,
    article: {
      overviewTitle: 'Content Overview',
      sections: [
        {
          heading: 'The Art of Active Listening',
          body: 'When a customer presents a complaint, the first step is always to listen - truly listen.',
        },
        {
          heading: 'Key Principles',
          body: '',
          list: [
            {
              title: 'Key Principles',
              items: [
                'Stay Calm: Maintain composure regardless of the situation',
                'Show Empathy: Acknowledge their feelings and frustration',
                'Take Ownership: Even if it is not your fault, own the solution',
                'Act Quickly: Resolve issues promptly and professionally',
              ],
            },
          ],
        },
        {
          heading: 'Example Scenarios',
          body: 'Learn from real-world examples of how our top advisors have turned challenging situations into positive outcomes.',
        },
      ],
    },
  },
]

export function getFeedById(id: string): FeedItem | undefined {
  return FEED_ITEMS.find((f) => f.id === id)
}
