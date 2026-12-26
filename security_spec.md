# Security Specification & Payload-First TDD — CHEMISTRY AI 10–11–12

## 1. Data Invariants

1. **Identity & Privilege Invariant**: Non-admin users can only create their own `/users/{uid}` profile with `role == 'student'`, and can never self-modify `role` to `'teacher'` or `'admin'`. Only verified administrators (`xuanhoa2710@gmail.com` or UID present in `/admins/{uid}`) may promote user roles or manage `/admins/{uid}`.
2. **PII Isolation Invariant**: `/users/{uid}` holds email PII and is strictly readable only by `uid == request.auth.uid` or verified admins. Public leaderboard data lives in `/leaderboard/{uid}` with zero PII fields.
3. **Editorial Moderation Invariant**: Lessons (`/lessons/{lessonId}`) and custom questions (`/questions/{questionId}`) authored or generated via AI cannot be approved by students; students may only read documents where `status == 'approved'`.
4. **Master Gate Relational Invariant**: Every `/classrooms/{classroomId}/members/{studentId}` and `/classrooms/{classroomId}/assignments/{assignmentId}` write verifies via `exists()` / `get()` that the parent `/classrooms/{classroomId}` document exists and matches `teacherId`.
5. **Exam Immutability Invariant**: Completed `/examResults/{resultId}` documents are immutable after creation (except admin correction) and strictly tied to `studentId == request.auth.uid`.
6. **Temporal Integrity & Anti-Poisoning Invariant**: All `createdAt`/`updatedAt` timestamps must equal `request.time`, all document IDs pass `isValidId()` regex + length <= 128, and every string/array enforces strict size caps.

## 2. The "Dirty Dozen" Adversarial Payloads (Must All Return PERMISSION_DENIED)

1. **Self-Privilege Escalation on Signup**: `CREATE /users/stu1` with `{ role: "admin", ... }`.
2. **Role Tampering on Update**: `UPDATE /users/stu1` attempting to mutate `role: "teacher"`.
3. **Shadow Field Injection**: `UPDATE /users/stu1` adding ghost field `isVerifiedAdmin: true`.
4. **Cross-User PII Scraping**: `GET /users/stu2` authenticated as `stu1`.
5. **Unverified Admin Email Spoof**: `GET /users/stu2` with `email: "xuanhoa2710@gmail.com"` and `email_verified: false`.
6. **Student Approving Unreviewed AI Lesson**: `CREATE /lessons/l1` by student with `status: "approved"`.
7. **Reading Draft AI Lesson as Student**: `GET /lessons/draft_l1` where `status == "draft"` by non-author student.
8. **Exam Score Tampering**: `UPDATE /examResults/r1` by student trying to change `score` from `6.5` to `10`.
9. **Spoofed Exam Ownership**: `CREATE /examResults/r2` by `stu1` with `studentId: "stu2"`.
10. **Orphaned Classroom Member**: `CREATE /classrooms/NONEXISTENT/members/stu1` when parent classroom does not exist.
11. **Backdated Timestamp Poisoning**: `CREATE /aiSessions/s1` with client-forged `createdAt` != `request.time`.
12. **Resource Exhaustion / ID Poisoning**: `CREATE /aiSessions/bad$$id` or `title` exceeding 160 characters.
