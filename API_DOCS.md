# EWU Innovators Server — API Documentation

**Base URL:** `/api/v1` (e.g., `http://localhost:5000/api/v1`)  
**Authentication:** BetterAuth session cookies (`credentials: 'include'` required on all requests).  
**Global Response Format:** All responses are wrapped by `ResponseInterceptor`.

---

## 1. Health Check
| Method | Endpoint | Auth | Description |
| :--- | :--- | :--- | :--- |
| `GET` | `/` | Public | Returns server health/hello message |

---

## 2. Authentication (BetterAuth)
Handled by BetterAuth at `/api/auth/*` (e.g. `POST /api/auth/sign-in/email`, `POST /api/auth/sign-out`, `GET /api/auth/get-session`).  
> **Note:** Public sign-up is disabled. New members must be invited via `POST /users/send-invitation` and onboard via `POST /users/accept-invitation`.

---

## 3. Users (`/users`)
| Method | Endpoint | Auth / Role | Description |
| :--- | :--- | :--- | :--- |
| `GET` | `/users` | `ADMIN`, `SUPER_ADMIN` | Get all users with roles |
| `GET` | `/users/me` | Authenticated | Get current logged-in user data |
| `GET` | `/users/:id` | `ADMIN`, `SUPER_ADMIN` | Get user by ID |
| `PATCH` | `/users/change-role/:id` | `ADMIN`, `SUPER_ADMIN` | Change a user's role |
| `PATCH` | `/users/status/:id` | `ADMIN`, `SUPER_ADMIN` | Activate or suspend a user |
| `DELETE` | `/users/:id` | `ADMIN`, `SUPER_ADMIN` | Delete a user |
| `POST` | `/users/send-invitation` | `ADMIN`, `SUPER_ADMIN` | Send invite email to a new member |
| `POST` | `/users/accept-invitation` | Public | Accept invite and create account |

### Request Bodies
- **`PATCH /users/change-role/:id`**: `{ "role": "ADMIN" | "SUPER_ADMIN" | "MEMBER" }`
- **`PATCH /users/status/:id`**: `{ "status": "ACTIVE" | "SUSPENDED" }`
- **`POST /users/send-invitation`**: `{ "email": "user@example.com" }`
- **`POST /users/accept-invitation`**:
  ```json
  {
    "name": "John Doe",
    "email": "user@example.com",
    "password": "Password1!",
    "token": "invite-token-string"
  }
  ```

---

## 4. Profiles (`/profiles`)
| Method | Endpoint | Auth / Role | Description |
| :--- | :--- | :--- | :--- |
| `GET` | `/profiles` | `ADMIN`, `SUPER_ADMIN` | Get all member profiles |
| `GET` | `/profiles/me` | Authenticated | Get logged-in user's profile |
| `GET` | `/profiles/:username` | Public | Get public profile by username |
| `PATCH` | `/profiles/me` | Authenticated | Update logged-in user's profile |

### Request Body (`PATCH /profiles/me`) — All fields optional
```json
{
  "fullName": "John Doe",
  "username": "johndoe",
  "coverImage": "https://...",
  "image": "https://...",
  "studentId": "2026-2-60-211",
  "designation": "Backend Developer",
  "bio": "Short bio (max 300 chars)",
  "socialLinks": { "github": "https://...", "linkedin": "https://..." }
}
```

---

## 5. Team Showcase (`/team-showcase`)
| Method | Endpoint | Auth / Role | Description |
| :--- | :--- | :--- | :--- |
| `GET` | `/team-showcase` | Public | Get all showcase members ordered by `displayOrder` |
| `GET` | `/team-showcase/:id` | Public | Get single showcase member by ID |
| `POST` | `/team-showcase` | `ADMIN`, `SUPER_ADMIN` | Add a member to team showcase |
| `PATCH` | `/team-showcase/:id` | `ADMIN`, `SUPER_ADMIN` | Update showcase member |
| `DELETE` | `/team-showcase/:id` | `ADMIN`, `SUPER_ADMIN` | Remove member from showcase |

### Request Body (`POST /team-showcase`, `PATCH /team-showcase/:id` partial)
```json
{
  "image": "https://...",
  "displayOrder": 1,
  "profileId": "uuid-of-profile"
}
```

---

## 6. Teams (`/teams`)
| Method | Endpoint | Auth / Role | Description |
| :--- | :--- | :--- | :--- |
| `GET` | `/teams` | Public | Get all teams |
| `GET` | `/teams/:slug` | Public | Get team by slug |
| `GET` | `/teams/:teamId/members` | Public | Get all members of a team |
| `GET` | `/teams/:teamId/members/:userId` | Public | Get a specific team member |
| `POST` | `/teams` | `ADMIN`, `SUPER_ADMIN` | Create a new team |
| `PATCH` | `/teams/:teamId` | Team Lead or Admin | Update team details (`isActive` optional) |
| `DELETE` | `/teams/:teamId` | Team Lead or Admin | Delete a team |
| `POST` | `/teams/:teamId/members` | Team Lead or Admin | Add member to team |
| `PATCH` | `/teams/:teamId/members/:userId` | Team Lead or Admin | Update member position (`LEAD` \| `MEMBER`) |
| `DELETE` | `/teams/:teamId/members/:userId` | Team Lead or Admin | Remove member from team |

### Request Bodies
- **`POST /teams`**: `{ "name": "Web Team", "description": "Max 300 chars", "coverImage": "https://..." }`
- **`POST /teams/:teamId/members`**: `{ "userId": "uuid", "position": "LEAD" | "MEMBER" }`
- **`PATCH /teams/:teamId/members/:userId`**: `{ "position": "LEAD" | "MEMBER" }`

---

## 7. Member Projects (`/member-projects`)
| Method | Endpoint | Auth / Role | Description |
| :--- | :--- | :--- | :--- |
| `GET` | `/member-projects/me` | Authenticated | Get logged-in user's projects |
| `GET` | `/member-projects/featured` | Public | Get all featured projects |
| `GET` | `/member-projects/:id` | Public (optional auth) | Get project by ID |
| `POST` | `/member-projects` | Authenticated | Create a new member project |
| `PATCH` | `/member-projects/:id` | Authenticated (Owner) | Update own project |
| `PATCH` | `/member-projects/:id/toggle-feature` | Authenticated (Owner) | Toggle `isFeatured` |
| `DELETE` | `/member-projects/:id` | Authenticated (Owner) | Delete own project |

### Request Body (`POST /member-projects`, `PATCH /member-projects/:id` partial without `isFeatured`)
```json
{
  "title": "Project Title",
  "description": "Optional description",
  "coverImage": "https://...",
  "liveUrl": "https://...",
  "githubClientUrl": "https://...",
  "githubServerUrl": "https://...",
  "tags": ["Next.js", "NestJS"],
  "isFeatured": false
}
```

---

## 8. Posts (`/posts`)
| Method | Endpoint | Auth / Role | Description |
| :--- | :--- | :--- | :--- |
| `POST` | `/posts` | `ADMIN`, `SUPER_ADMIN` | Create a post |
| `GET` | `/posts` | `ADMIN`, `SUPER_ADMIN` | Get all posts |
| `GET` | `/posts/published` | Public | Get all published posts |
| `GET` | `/posts/published/:id` | Public | Get published post by ID |
| `GET` | `/posts/slug/:slug` | Public | Get published post by slug (includes author & profile) |
| `GET` | `/posts/pending` | Authenticated | Get user's pending posts |
| `GET` | `/posts/rejected` | Authenticated | Get user's rejected posts |
| `GET` | `/posts/:id` | `ADMIN`, `SUPER_ADMIN` | Get any post by ID |
| `PATCH` | `/posts/:id/approve` | `ADMIN`, `SUPER_ADMIN` | Approve a post |
| `PATCH` | `/posts/:id/reject` | `ADMIN`, `SUPER_ADMIN` | Reject a post |
| `PATCH` | `/posts/:id` | Authenticated (Author) | Edit own post |
| `DELETE` | `/posts/:id` | Authenticated (Author) | Delete own post |

### Request Bodies
- **`POST /posts`**: `{ "title": "...", "content": "...", "coverImage": "https://...", "status": "PENDING" | "PUBLISHED" }`
- **`PATCH /posts/:id/reject`**: `{ "reasonForRejection": "Reason (max 200 chars)" }`

---

## 9. Achievements (`/achievements`)
Supports optional query param `?type=ACHIEVEMENT|PROJECT` on list endpoints.

| Method | Endpoint | Auth / Role | Description |
| :--- | :--- | :--- | :--- |
| `POST` | `/achievements` | `ADMIN`, `SUPER_ADMIN` | Create achievement or team project |
| `GET` | `/achievements` | `ADMIN`, `SUPER_ADMIN` | Get all achievements |
| `GET` | `/achievements/published` | Public | Get all published achievements |
| `GET` | `/achievements/published/:id` | Public | Get published achievement by ID |
| `GET` | `/achievements/pending` | Authenticated | Get user's pending achievements |
| `GET` | `/achievements/rejected` | Authenticated | Get user's rejected achievements |
| `GET` | `/achievements/:id` | `ADMIN`, `SUPER_ADMIN` | Get any achievement by ID |
| `PATCH` | `/achievements/:id/approve` | `ADMIN`, `SUPER_ADMIN` | Approve achievement |
| `PATCH` | `/achievements/:id/reject` | `ADMIN`, `SUPER_ADMIN` | Reject achievement |
| `PATCH` | `/achievements/:id` | Authenticated (Creator) | Edit own achievement |
| `DELETE` | `/achievements/:id` | Authenticated (Creator) | Delete own achievement |

### Request Body (`POST /achievements`)
```json
{
  "type": "ACHIEVEMENT",
  "title": "Hackathon Winner",
  "description": "Optional description",
  "eventName": "Optional event name",
  "date": "2026-11-15",
  "coverImage": "https://...",
  "participantIds": ["uuid-1"],
  "teamId": "optional-team-uuid",
  "status": "PENDING"
}
```

---

## 10. File Uploads (`/upload`)
All upload endpoints expect `multipart/form-data` with field name **`file`**.

| Method | Endpoint | Auth / Role | Description |
| :--- | :--- | :--- | :--- |
| `POST` | `/upload/user-image` | Authenticated | Upload user avatar/profile image |
| `POST` | `/upload/post-image` | `ADMIN`, `SUPER_ADMIN` | Upload post cover image |
| `POST` | `/upload/banner-image` | `ADMIN`, `SUPER_ADMIN` | Upload banner/cover image |
| `POST` | `/upload/achievement-image` | `ADMIN`, `SUPER_ADMIN` | Upload achievement image |
| `POST` | `/upload/project-image` | `ADMIN`, `SUPER_ADMIN` | Upload project image |
| `POST` | `/upload/team-showcase-image` | `SUPER_ADMIN` | Upload team showcase member image |
| `POST` | `/upload/cover-image` | Authenticated | Upload profile cover image |

