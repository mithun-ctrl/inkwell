# Inkwell Blog Platform

A production-ready advanced blog writing platform built with **Next.js 15+ (App Router)** and **Sanity Studio**.

## Features

- **Modern Tech Stack**: Next.js 15+, React, TypeScript, Tailwind CSS
- **Sanity CMS**: Fully integrated Sanity Studio with custom schemas for Posts, Categories, Tags, Comments, and Users.
- **Authentication**: Email/Password and OAuth via NextAuth (Auth.js beta) with role-based access.
- **Premium UI**: Designed with Shadcn/UI, Radix, Framer Motion, and Tailwind CSS.
- **Dark Mode**: Fully supported using `next-themes`.

## Getting Started

1. **Install Dependencies**
   \`\`\`bash
   npm install
   \`\`\`

2. **Environment Variables**
   Copy the example environment file and fill in your values:
   \`\`\`bash
   cp .env.example .env.local
   \`\`\`
   - To generate `AUTH_SECRET`, run `npx auth secret`.
   - To get your Sanity config, create a project at [Sanity.io](https://sanity.io).
   - Set up Google and GitHub OAuth applications for login.

3. **Deploy Sanity Project**
   Make sure to deploy the initial GraphQL schema/cors domains or simply configure CORS in your Sanity project settings to allow `http://localhost:3000`.

4. **Run Development Server**
   \`\`\`bash
   npm run dev
   \`\`\`
   Open [http://localhost:3000](http://localhost:3000) to view the frontend.
   Open [http://localhost:3000/studio](http://localhost:3000/studio) to access Sanity Studio.

## Architecture

- `src/app/(frontend)` - Public-facing blog pages
- `src/app/(dashboard)` - Protected writer/admin dashboard
- `src/app/studio` - Sanity CMS Studio route
- `src/sanity` - Sanity schemas, config, and GROQ queries
- `src/components` - UI components (Shadcn)

## Deployment

This project is Vercel-ready. Simply link your GitHub repository to Vercel and set the environment variables.

For Sanity:
You can host the studio on Vercel as part of the Next.js app (already configured via `/studio`), or deploy separately using `npx sanity deploy`.
