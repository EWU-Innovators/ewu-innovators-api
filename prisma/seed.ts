import { prisma } from '../src/lib/prisma.js';

async function main() {
  await prisma.achievement.createMany({
    skipDuplicates: true,
    data: [
      {
        title: 'Champion at Inter-University Hackathon 2026',
        slug: 'champion-at-inter-university-hackathon-2026',
        description:
          'Secured 1st place among 60+ university teams by building an AI-assisted disaster response coordination platform within 24 hours.',
        eventName: 'National Tech Fest & Hackathon 2026',
        date: new Date('2026-11-15'),
        coverImage:
          'https://images.unsplash.com/photo-1504384308090-c894fdcc538d?w=1200',
        participantIds: [
          '62ff84bb-5d8d-455c-b4fb-9f1df5b5e214',
          '04102d92-eca8-47af-b581-727908d85a0d',
        ],
        status: 'PUBLISHED',
        createdById: '62ff84bb-5d8d-455c-b4fb-9f1df5b5e214',
      },
      {
        title: '1st Runner-Up in EWU National Robotics & IoT Challenge',
        slug: '1st-runner-up-in-ewu-national-robotics-and-iot-challenge',
        description:
          'Designed an automated smart-campus energy monitoring system using ESP32 sensors and a real-time NestJS telemetry dashboard.',
        eventName: 'EWU RoboFest 2026',
        date: new Date('2026-09-22'),
        coverImage:
          'https://images.unsplash.com/photo-1518770660439-4636190af475?w=1200',
        participantIds: ['62ff84bb-5d8d-455c-b4fb-9f1df5b5e214'],
        status: 'PUBLISHED',
        createdById: '62ff84bb-5d8d-455c-b4fb-9f1df5b5e214',
      },
      {
        title: 'Best UI/UX & Software Architecture Award at CodeSprint',
        slug: 'best-ui-ux-and-software-architecture-award-at-codesprint',
        description:
          'Recognized for clean modular architecture, role-based access control, and responsive frontend design.',
        eventName: 'CodeSprint 2026',
        date: new Date('2026-08-10'),
        coverImage:
          'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=1200',
        participantIds: ['04102d92-eca8-47af-b581-727908d85a0d'],
        status: 'PUBLISHED',
        createdById: '04102d92-eca8-47af-b581-727908d85a0d',
      },
      {
        title: 'Finalist at Bangladesh Innovation & Startup Summit',
        slug: 'finalist-at-bangladesh-innovation-and-startup-summit',
        description:
          'Selected among the top 10 student-led tech initiatives nationwide for building an open university innovator portal.',
        eventName: 'BD Innovation Summit 2026',
        date: new Date('2026-06-05'),
        coverImage:
          'https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=1200',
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
