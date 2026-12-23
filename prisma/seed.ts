import { prisma } from '../src/lib/prisma.js';

async function main() {

  await prisma.teamProject.createMany({
    skipDuplicates: true,
    data: [
      {
        title: 'EWU Smart Campus Navigator',
        slug: 'ewu-smart-campus-navigator',
        description:
          'Interactive indoor/outdoor campus map and classroom finder built for East West University students.',
        coverImage:
          'https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=1200',
        liveUrl: 'https://navigator.ewuinnovators.com',
        githubClientUrl:
          'https://github.com/ewu-innovators/campus-navigator-web',
        githubServerUrl:
          'https://github.com/ewu-innovators/campus-navigator-api',
        tags: ['Next.js', 'NestJS', 'PostgreSQL', 'TailwindCSS'],
        participantIds: [
          '62ff84bb-5d8d-455c-b4fb-9f1df5b5e214',
          '04102d92-eca8-47af-b581-727908d85a0d',
        ],
        status: 'PUBLISHED',
        createdById: '62ff84bb-5d8d-455c-b4fb-9f1df5b5e214',
      },
      {
        title: 'EWU Course & Routine Planner',
        slug: 'ewu-course-and-routine-planner',
        description:
          'Semester routine builder with automatic clash detection and faculty section comparison.',
        coverImage:
          'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=1200',
        liveUrl: 'https://routine.ewuinnovators.com',
        githubClientUrl: 'https://github.com/ewu-innovators/routine-web',
        githubServerUrl: 'https://github.com/ewu-innovators/routine-api',
        tags: ['React', 'TypeScript', 'Express', 'Redis'],
        participantIds: ['62ff84bb-5d8d-455c-b4fb-9f1df5b5e214'],
        status: 'PUBLISHED',
        createdById: '62ff84bb-5d8d-455c-b4fb-9f1df5b5e214',
      },
      {
        title: 'AI Disaster Response Coordinator',
        slug: 'ai-disaster-response-coordinator',
        description:
          'Real-time flood & emergency resource coordination platform developed during Inter-University Hackathon 2026.',
        coverImage:
          'https://images.unsplash.com/photo-1504384308090-c894fdcc538d?w=1200',
        liveUrl: 'https://relief.ewuinnovators.com',
        githubClientUrl: 'https://github.com/ewu-innovators/relief-web',
        githubServerUrl: 'https://github.com/ewu-innovators/relief-api',
        tags: ['Next.js', 'Python', 'FastAPI', 'PostgreSQL'],
        participantIds: [
          '62ff84bb-5d8d-455c-b4fb-9f1df5b5e214',
          '04102d92-eca8-47af-b581-727908d85a0d',
        ],
        status: 'PUBLISHED',
        createdById: '62ff84bb-5d8d-455c-b4fb-9f1df5b5e214',
      },
      {
        title: 'Smart Campus Energy Monitor',
        slug: 'smart-campus-energy-monitor',
        description:
          'ESP32-based IoT telemetry system tracking lab power usage with live anomaly alerts.',
        coverImage:
          'https://images.unsplash.com/photo-1518770660439-4636190af475?w=1200',
        liveUrl: 'https://energy.ewuinnovators.com',
        githubClientUrl: 'https://github.com/ewu-innovators/energy-dashboard',
        githubServerUrl: 'https://github.com/ewu-innovators/energy-iot-api',
        tags: ['ESP32', 'MQTT', 'NestJS', 'TimescaleDB'],
        participantIds: ['62ff84bb-5d8d-455c-b4fb-9f1df5b5e214'],
        status: 'PUBLISHED',
        createdById: '62ff84bb-5d8d-455c-b4fb-9f1df5b5e214',
      },
      {
        title: 'EWU Innovators Community Portal',
        slug: 'ewu-innovators-community-portal',
        description:
          'Invite-only club management portal with role-based dashboards, blogs, projects, and team showcase.',
        coverImage:
          'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=1200',
        liveUrl: 'https://ewuinnovators.com',
        githubClientUrl:
          'https://github.com/ewu-innovators/ewu-innovators-client',
        githubServerUrl:
          'https://github.com/ewu-innovators/ewu-innovators-server',
        tags: ['Next.js', 'NestJS', 'Prisma', 'BetterAuth'],
        participantIds: [
          '62ff84bb-5d8d-455c-b4fb-9f1df5b5e214',
          '04102d92-eca8-47af-b581-727908d85a0d',
        ],
        status: 'PUBLISHED',
        createdById: '04102d92-eca8-47af-b581-727908d85a0d',
      },
      {
        title: 'Peer Code Review & Mentorship Hub',
        slug: 'peer-code-review-and-mentorship-hub',
        description:
          'Platform connecting junior EWU programmers with senior mentors for weekly code reviews and mock interviews.',
        coverImage:
          'https://images.unsplash.com/photo-1461749280684-dccba630e2f6?w=1200',
        liveUrl: 'https://mentors.ewuinnovators.com',
        githubClientUrl: 'https://github.com/ewu-innovators/mentorship-web',
        githubServerUrl: 'https://github.com/ewu-innovators/mentorship-api',
        tags: ['TypeScript', 'React', 'Node.js', 'MongoDB'],
        participantIds: ['04102d92-eca8-47af-b581-727908d85a0d'],
        status: 'PUBLISHED',
        createdById: '04102d92-eca8-47af-b581-727908d85a0d',
      },
      {
        title: 'Automated Lab Attendance & Seat Allocator',
        slug: 'automated-lab-attendance-and-seat-allocator',
        description:
          'QR-based lab attendance tracker and automated exam seat allocation tool for CS departments.',
        coverImage:
          'https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?w=1200',
        liveUrl: 'https://attendance.ewuinnovators.com',
        githubClientUrl: 'https://github.com/ewu-innovators/attendance-web',
        githubServerUrl: 'https://github.com/ewu-innovators/attendance-api',
        tags: ['Next.js', 'Prisma', 'PostgreSQL', 'QR'],
        participantIds: ['04102d92-eca8-47af-b581-727908d85a0d'],
        status: 'PUBLISHED',
        createdById: '04102d92-eca8-47af-b581-727908d85a0d',
      },
      {
        title: 'Open-Source Bangla Tech Docs',
        slug: 'open-source-bangla-tech-docs',
        description:
          'Community-maintained Bengali documentation and interactive guides for Data Structures, Algorithms, and Web Dev.',
        coverImage:
          'https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=1200',
        liveUrl: 'https://docs.ewuinnovators.com',
        githubClientUrl: 'https://github.com/ewu-innovators/bangla-docs',
        tags: ['MDX', 'Next.js', 'TailwindCSS'],
        participantIds: [
          '62ff84bb-5d8d-455c-b4fb-9f1df5b5e214',
          '04102d92-eca8-47af-b581-727908d85a0d',
        ],
        status: 'PUBLISHED',
        createdById: '04102d92-eca8-47af-b581-727908d85a0d',
      },
    ],
  });
}
main();
