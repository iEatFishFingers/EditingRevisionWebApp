# Migration Plan: HTML MVP → Open SaaS

## Overview
This document outlines the migration from the pure HTML/CSS/JS MVP to a production-ready application using Wasp's Open SaaS template.

## Current State (HTML MVP - `stoic-shirley` branch)

### What We Built
✅ Video review interface with timestamp comments
✅ Google Drive integration (OAuth + file browsing)
✅ Local storage for comments
✅ Responsive UI with modern design
✅ File picker modal for Drive videos

### Limitations
❌ No backend server
❌ No database (using localStorage)
❌ No real user accounts
❌ No multi-user collaboration
❌ CORS issues with video streaming
❌ No production deployment strategy

## Target State (Open SaaS)

### Technology Stack
- **Frontend**: React (TypeScript)
- **Backend**: Node.js + Wasp framework
- **Database**: PostgreSQL
- **Auth**: Wasp Auth (supports Google OAuth, email/password)
- **Deployment**: Multiple options (Fly.io, Railway, etc.)
- **Payments**: Stripe integration (for future monetization)

### Features to Implement

#### Phase 1: Setup & Authentication (Week 1)
- [ ] Clone Open SaaS template
- [ ] Configure Wasp project
- [ ] Set up PostgreSQL database
- [ ] Implement user authentication (Google OAuth + email)
- [ ] Create basic user dashboard

#### Phase 2: Core Video Review Features (Week 2)
- [ ] Database schema for projects, videos, comments
- [ ] Video upload/linking functionality
- [ ] Video player component (React)
- [ ] Comment system with timestamps
- [ ] Real-time updates (optional)

#### Phase 3: Google Drive Integration (Week 3)
- [ ] Server-side Google Drive API integration
- [ ] Video proxy endpoint (solve CORS issues)
- [ ] File browser component (React)
- [ ] OAuth flow integration with Wasp Auth

#### Phase 4: Collaboration Features (Week 4)
- [ ] Project sharing
- [ ] User permissions (owner, reviewer, viewer)
- [ ] Comment threads and replies
- [ ] Notifications

#### Phase 5: Polish & Deploy (Week 5)
- [ ] UI/UX improvements
- [ ] Performance optimization
- [ ] Testing
- [ ] Production deployment
- [ ] Documentation

## Migration Steps

### Step 1: Initialize Open SaaS Project

```bash
# Install Wasp
curl -sSL https://get.wasp-lang.dev/installer.sh | sh

# Clone Open SaaS template
git clone https://github.com/wasp-lang/open-saas.git video-review-saas
cd video-review-saas

# Install dependencies
wasp start db  # Start PostgreSQL
wasp db migrate-dev
wasp start
```

### Step 2: Define Database Schema

Create `schema.prisma` for our data model:

```prisma
model Project {
  id          String    @id @default(uuid())
  name        String
  description String?
  createdAt   DateTime  @default(now())
  updatedAt   DateTime  @updatedAt

  owner       User      @relation("ProjectOwner", fields: [ownerId], references: [id])
  ownerId     String

  videos      Video[]
  members     ProjectMember[]
}

model Video {
  id          String    @id @default(uuid())
  name        String
  driveFileId String?   // Google Drive file ID
  uploadUrl   String?   // Or uploaded URL
  duration    Float?
  createdAt   DateTime  @default(now())

  project     Project   @relation(fields: [projectId], references: [id])
  projectId   String

  comments    Comment[]
}

model Comment {
  id          String    @id @default(uuid())
  text        String
  timestamp   Float     // Video timestamp in seconds
  createdAt   DateTime  @default(now())
  updatedAt   DateTime  @updatedAt

  author      User      @relation(fields: [authorId], references: [id])
  authorId    String

  video       Video     @relation(fields: [videoId], references: [id])
  videoId     String

  replies     Comment[] @relation("CommentReplies")
  parentId    String?
  parent      Comment?  @relation("CommentReplies", fields: [parentId], references: [id])
}

model ProjectMember {
  id        String   @id @default(uuid())
  role      String   // "owner", "editor", "viewer"
  createdAt DateTime @default(now())

  user      User     @relation(fields: [userId], references: [id])
  userId    String

  project   Project  @relation(fields: [projectId], references: [id])
  projectId String

  @@unique([userId, projectId])
}
```

### Step 3: Create Backend API Routes

Example Wasp routes:

```javascript
// wasp/main.wasp
route ProjectsRoute { path: "/projects", to: ProjectsPage }
route VideoReviewRoute { path: "/review/:videoId", to: VideoReviewPage }

query getProjects {
  fn: import { getProjects } from "@server/queries.js",
  entities: [Project]
}

query getVideo {
  fn: import { getVideo } from "@server/queries.js",
  entities: [Video, Comment]
}

action createComment {
  fn: import { createComment } from "@server/actions.js",
  entities: [Comment]
}
```

### Step 4: Build React Components

Reuse UI concepts from HTML MVP but in React:

```
src/
├── client/
│   ├── components/
│   │   ├── VideoPlayer.tsx       # Video player component
│   │   ├── CommentList.tsx       # Comments sidebar
│   │   ├── CommentForm.tsx       # Add comment form
│   │   ├── DriveFilePicker.tsx   # Google Drive picker
│   │   └── ProjectCard.tsx       # Project cards
│   ├── pages/
│   │   ├── DashboardPage.tsx
│   │   ├── VideoReviewPage.tsx
│   │   └── ProjectPage.tsx
│   └── styles/
│       └── ... (reuse CSS from HTML MVP)
```

### Step 5: Integrate Google Drive

Server-side Google Drive integration:

```javascript
// src/server/googleDrive.ts
import { google } from 'googleapis';

export async function getGoogleDriveClient(userAccessToken) {
  const oauth2Client = new google.auth.OAuth2(
    process.env.GOOGLE_CLIENT_ID,
    process.env.GOOGLE_CLIENT_SECRET,
    process.env.GOOGLE_REDIRECT_URI
  );

  oauth2Client.setCredentials({ access_token: userAccessToken });
  return google.drive({ version: 'v3', auth: oauth2Client });
}

export async function streamVideoFile(fileId, userAccessToken, res) {
  const drive = await getGoogleDriveClient(userAccessToken);

  const file = await drive.files.get(
    { fileId, alt: 'media' },
    { responseType: 'stream' }
  );

  file.data.pipe(res);  // Proxy video stream to solve CORS
}
```

### Step 6: Deploy

```bash
# Build for production
wasp build

# Deploy to Fly.io (or Railway, Render, etc.)
fly launch
fly deploy
```

## Data Migration

### Comments Migration Script

```javascript
// scripts/migrate-comments.js
// Read from localStorage backup
const oldComments = JSON.parse(fs.readFileSync('localStorage-backup.json'));

// Insert into PostgreSQL
for (const comment of oldComments) {
  await prisma.comment.create({
    data: {
      text: comment.text,
      timestamp: comment.timestamp,
      authorId: userId,  // Map to new user
      videoId: videoId,  // Map to new video
    }
  });
}
```

## Environment Variables

```env
# .env.server
DATABASE_URL="postgresql://user:pass@localhost:5432/videoreview"
GOOGLE_CLIENT_ID="your-oauth-client-id"
GOOGLE_CLIENT_SECRET="your-oauth-client-secret"
GOOGLE_API_KEY="your-api-key"
STRIPE_API_KEY="sk_test_..." # For future payments
```

## Testing Strategy

### Unit Tests
- [ ] Comment CRUD operations
- [ ] Video metadata parsing
- [ ] Google Drive file listing

### Integration Tests
- [ ] User authentication flow
- [ ] Project creation and sharing
- [ ] Comment posting and retrieval
- [ ] Google Drive OAuth flow

### E2E Tests
- [ ] Complete user journey (signup → create project → add video → comment)
- [ ] Collaboration flow (share project → other user adds comment)

## Rollout Plan

### Beta Testing (Week 6)
- Deploy to staging environment
- Invite 10-20 beta users
- Collect feedback
- Fix critical bugs

### Production Launch (Week 7)
- Deploy to production
- Monitor performance and errors
- Gradual rollout to more users

## Cost Estimation

### Infrastructure
- **Database**: Fly.io PostgreSQL ~$10/month
- **Hosting**: Fly.io App ~$10-20/month
- **Total**: ~$20-30/month for small scale

### Future Scaling
- Add CDN for video streaming
- Use cloud storage (S3/R2) for uploads
- Consider video transcoding service

## Success Metrics

- [ ] 100% feature parity with HTML MVP
- [ ] <2s page load time
- [ ] Support 100+ concurrent users
- [ ] 99.9% uptime
- [ ] <100ms API response time

## Risks & Mitigations

| Risk | Impact | Mitigation |
|------|--------|------------|
| CORS issues persist | High | Implement video proxy endpoint |
| Google API quota limits | Medium | Implement caching, request batching |
| Large video files crash browser | Medium | Implement chunked streaming |
| Database performance issues | Medium | Add indexes, optimize queries |
| User adoption low | High | Focus on UX, collect feedback early |

## Timeline Summary

- **Week 1**: Setup + Auth ✓
- **Week 2**: Core features ✓
- **Week 3**: Google Drive integration ✓
- **Week 4**: Collaboration ✓
- **Week 5**: Polish + Deploy ✓
- **Week 6**: Beta testing ✓
- **Week 7**: Production launch ✓

**Total**: ~7 weeks to production

## Resources

- Open SaaS Docs: https://docs.opensaas.sh/
- Wasp Docs: https://wasp-lang.dev/docs
- Google Drive API: https://developers.google.com/drive
- Prisma Docs: https://www.prisma.io/docs

---

**Status**: Planning Phase
**Next Action**: Clone Open SaaS template and start Week 1 tasks
**Created**: January 6, 2026
