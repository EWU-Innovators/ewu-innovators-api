import { prisma } from '../src/lib/prisma.js';

async function main() {
  await prisma.memberProject.createMany({
    skipDuplicates: true,
    data: [
      {
        title: 'FitRack',
        description: `The Fitness Tracker Web Application is a MERN stack platform designed for fitness enthusiasts, trainers, and administrators. It features user authentication, role-based dashboards, trainer booking, Stripe payments, and a dynamic forum.

### Key Highlights
- Role-based dashboard for Users, Trainers & Admins.
- Stripe payment integration for trainer slot booking.
- Real-time fitness goal tracking & dynamic forum discussions.
- Structured membership system with multiple tiers.
- Newsletter subscription & user testimonial system.
- Secure authentication powered by Firebase & JWT.

### Problem It Solves
Managing fitness sessions, booking qualified trainers, and tracking personal goals usually requires multiple fragmented tools. FitRack unifies goal tracking, trainer booking, community support, and payment management into one single platform.

### How the Idea Started
Fitness enthusiasts often struggle to find verified trainers and manage their workout schedules seamlessly. I wanted to build an end-to-end platform where clients and certified trainers could interact, schedule sessions, and handle payments effortlessly.`,
        coverImage:
          'https://res.cloudinary.com/djdzuwgqr/image/upload/v1796042039/olm1fcuhjlt0r5ocuzs6.png',
        liveUrl: 'https://fitrackbd.vercel.app/',
        githubClientUrl: 'https://github.com/tm-fuad05/fitrack-client',
        githubServerUrl: 'https://github.com/tm-fuad05/fitrack-server',
        tags: [
          'React',
          'Tailwind CSS',
          'Express',
          'MongoDB',
          'Firebase',
          'JWT',
          'Stripe',
        ],
        isFeatured: true,
        createdAt: new Date('2024-12-06T00:00:00Z'),
        userId: '49b8c8e6-95b0-4361-954d-f4828e455f4a',
      },
      {
        title: 'PastPortals',
        description: `This web application allows users to track, manage, and interact with historical artifacts. Users can log in, add artifacts, and like artifacts while exploring detailed information about each item.

### Key Highlights
- Full CRUD operations for historical artifact management.
- Interactive artifact liking and saved collection system.
- Dynamic authentication & protected private routes.
- Real-time notifications, modal states & smooth loading animations.
- User-contributed artifact showcase & history timeline.
- Optimized database queries for fast search and filtering.

### Problem It Solves
Historical data and rare artifacts are often buried across scattered online archives. PastPortals provides a centralized, crowd-sourced digital museum where history buffs can catalog, preserve, and explore artifact history together.

### How the Idea Started
My passion for history inspired me to create a web portal where community members could archive forgotten historical artifacts and discuss their historical context with enthusiasts worldwide.`,
        coverImage:
          'https://res.cloudinary.com/djdzuwgqr/image/upload/v1796042055/v0qet0jl4dvarnekkkte.png',
        liveUrl: 'https://pastportalsbd.vercel.app/',
        githubClientUrl: 'https://github.com/tm-fuad05/past-portals-client',
        githubServerUrl: 'https://github.com/tm-fuad05/past-portals-server',
        tags: ['React', 'Express', 'MongoDB', 'Firebase', 'JWT'],
        isFeatured: true,
        createdAt: new Date('2024-12-07T00:00:00Z'),
        userId: '49b8c8e6-95b0-4361-954d-f4828e455f4a',
      },
      {
        title: 'LogicLab.',
        description: `LogicLab is a comprehensive React & JavaScript logic showcase engineered to demonstrate essential web development patterns, custom hook architectures, and frontend algorithms.

### Key Highlights
- Interactive playground for frontend algorithms & custom hooks.
- Real-time search filtering, debouncing & throttling demos.
- Intersection Observer & DOM visibility tracking examples.
- Form validation handlers with dynamic state management.
- Clean UI built with React 19 and TypeScript strict mode.
- One-click code snippet viewing and execution sandbox.

### Problem It Solves
Developers often search for clean, well-tested implementations of complex UI logic like debounced inputs, virtual scrolling, and state persistence. LogicLab provides interactive, production-ready reference implementations.

### How the Idea Started
While building complex client apps, I repeatedly noticed common UI pattern challenges. I created LogicLab to benchmark, refine, and document high-performance React logic patterns in one reusable repository.`,
        coverImage:
          'https://res.cloudinary.com/djdzuwgqr/image/upload/v1796042065/uljcutn731i77lrhpr4g.png',
        liveUrl: 'https://mylogiclab.vercel.app',
        githubClientUrl: 'https://github.com/tm-fuad05/LogicLab',
        tags: ['React', 'TypeScript', 'Tailwind CSS', 'Framer Motion'],
        isFeatured: true,
        createdAt: new Date('2024-12-08T00:00:00Z'),
        userId: '49b8c8e6-95b0-4361-954d-f4828e455f4a',
      },
      {
        title: 'Lingo Bingo',
        description: `Lingo Bingo is an engaging vocabulary-building web application built with React and Tailwind CSS. The app focuses on providing learners with a smooth, intuitive, and visually appealing experience.

### Key Highlights
- Gamified language learning & vocabulary building lessons.
- Interactive pronunciation audio support & instant quizzes.
- Progress tracking per lesson with visual score badges.
- Firebase authentication for personalized user sessions.
- Responsive, colorful UI tailored for engaged learning.
- Custom vocabulary filters by difficulty and category.

### Problem It Solves
Traditional vocabulary learning apps feel repetitive and uninspiring. Lingo Bingo gamifies daily word practice with audio, quizzes, and visual progress tracking to make language acquisition fun.

### How the Idea Started
Learning new languages requires consistent practice. I wanted to build a lightweight web application that allows learners to practice vocabulary interactively anytime on mobile or web.`,
        coverImage:
          'https://res.cloudinary.com/djdzuwgqr/image/upload/v1796042159/al23jpsejjc69n41dhf7.png',
        liveUrl: 'https://lingo-bingo-seven.vercel.app/',
        githubClientUrl: 'https://github.com/tm-fuad05/Lingo-Bingo',
        tags: ['React', 'Tailwind CSS', 'Firebase', 'Audio API'],
        isFeatured: true,
        createdAt: new Date('2024-12-09T00:00:00Z'),
        userId: '49b8c8e6-95b0-4361-954d-f4828e455f4a',
      },
    ],
  });

  await prisma.post.createMany({
    skipDuplicates: true,
    data: [
      {
        title: 'How Does a Browser Actually Render an HTML Page Behind the Scenes?',
        slug: 'how-does-a-browser-actually-render-an-html-page-behind-the-scenes',
        content: `When we write **HTML** and **CSS** in our text editor and open that file in any browser, it basically becomes visible through the following 5 steps.

**1) DOM:** We know that, to display the **UI**, the browser performs a rendering process (code -> UI). This is handled by the browser's rendering engine. The browser's rendering engine reads the **HTML** file and creates a tree-structured object called the **DOM** or **Document Object Model**. At the core of the browser is this **DOM**. The elements of the entire web page are arranged inside it in the form of objects. Changing anything inside a website basically means changing the **DOM** itself.

**2) CSSOM:** Just as the rendering engine reads **HTML** and creates the **DOM**, it creates the **CSSOM** or **Cascading Style Sheets Object Model** for **CSS**.

**3) Render Tree:** The **DOM** and **CSSOM** are combined to create the **Render Tree**. It deals with the visible parts of the browser. For example, if we use **\`display:none\`** in **CSS**, that element (such as **\`<p>\`**, **\`<img>\`**, etc.) remains in the **DOM**, but it is not visible in the browser. This is because the **Render Tree** is made up of only the parts that are visible in the browser.

**4) Layout:** After creating the **Render Tree**, the browser calculates the size, margin, and other geometric properties of the elements and creates a **layout**.

**5) Paint:** After completing the above steps, the browser creates the pixels for each element and its **CSS**, then combines all the layers together to make the web page visible to us.

---

When we change something inside it and run it again in the browser, the browser has to run **Layout** and **Paint** again. When we change the size or shape of something on a website, such as **\`width\`**, **\`height\`**, **\`font-size\`**, etc., **Layout** has to be recalculated, followed by **Paint**. Recalculating **Layout** is relatively expensive because the browser has to calculate the geometry and then **Paint** the entire visual output. However, if we only change the visual appearance, such as **\`color\`** or **\`background-color\`**, only **Paint** needs to run again. This is much faster compared to **Layout**.

---

## What does JavaScript do then?

**JavaScript** makes this static, lifeless body come alive. By using the created **DOM**, it directly works with its elements through the **\`document\`** object to perform tasks such as handling button clicks, submitting forms, changing styles, editing text, and more.`,
        coverImage:
          'https://res.cloudinary.com/djdzuwgqr/image/upload/v1789575710/tmfuad_portfolio/blogs/z9mkuyoj5qvhxnr6bx4k.png',
        status: 'PUBLISHED',
        authorId: '49b8c8e6-95b0-4361-954d-f4828e455f4a',
      },
      {
        title:
          'Is "Restaurant Waiter" really a perfect example of an API? Or are we thinking wrong?',
        slug: 'is-restaurant-waiter-really-a-perfect-example-of-an-api-or-are-we-thinking-wrong',
        content: `If you watch any video about **API** on YouTube or ask **AI** about it, you will find one common example. And that is the restaurant example.

In that example, the customer is the **Client**, the waiter is the **API**, the chef is the **Server**, and the kitchen is the **Database**. The customer (Client) does not directly place an order with the chef (Server); instead, they tell the waiter (API), and the waiter goes and informs the chef. At first glance, this example seems absolutely perfect.

But think about it for a moment. Doesn't this example make it seem like the waiter is only there to make things more convenient? If you want, you can simply go directly to the chef and place your order, right? Just like in a food court. There, the chef can handle everything by themselves.

Now think about this: how will the client communicate with the server? The client exists in one world, while the server exists in another. If the client wants to send a request to the server, exactly through whom or how will that request be sent? There has to be someone in between who will take the request to the server, and based on that request, the server will also send the response back to the client. This messenger is the **API**. Without an **API**, there is no way to establish communication between the client and the server. But in the restaurant example, it is still possible to place an order with the chef without a waiter. So, what would be a perfect example?

Let me share an example of my own. It is about an ordinary citizen communicating with or meeting the Prime Minister of a country. As an ordinary citizen, you cannot simply walk directly to the Prime Minister and start talking to them. You would first have to communicate with their protocol officer or assistant (API) and make your request (Request). The assistant would then inform the Prime Minister (Server) about the matter. The Prime Minister's response would once again be delivered to you by that assistant (Response).

## What became clear here?

1. **Necessity:** There is no alternative way to reach the Prime Minister without going through the assistant.
2. **Security:** Anyone cannot simply enter the system and cause harm; the protocol officer acts as the first filter.

In exactly the same way—just as communication between the client and server is impossible without an **API**, the security of the system's data and logic is also ensured through this **API**.`,
        coverImage:
          'https://res.cloudinary.com/djdzuwgqr/image/upload/v1790347239/tmfuad_portfolio/blogs/u639nx8xgaeuigfbv5rp.png',
        status: 'PUBLISHED',
        authorId: '49b8c8e6-95b0-4361-954d-f4828e455f4a',
      },
    ],
  });
}
main();
