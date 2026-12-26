import { initializeApp } from 'firebase/app';
import { getAuth, GoogleAuthProvider, signInWithPopup, signOut, type User } from 'firebase/auth';
import {
  getFirestore,
  doc,
  getDoc,
  getDocFromServer,
  setDoc,
  updateDoc,
  deleteDoc,
  collection,
  query,
  where,
  getDocs,
  serverTimestamp,
  orderBy,
  limit,
} from 'firebase/firestore';
import firebaseConfig from '../../firebase-applet-config.json';
import type {
  AiSessionRecord,
  BankQuestion,
  ClassroomAssignmentRecord,
  ClassroomMemberRecord,
  ClassroomRecord,
  ExamResultRecord,
  GradeLevel,
  LeaderboardEntry,
  TextbookId,
  UserProfile,
  UserRole,
} from '../types';

export const BOOTSTRAPPED_ADMIN_EMAIL = 'xuanhoa2710@gmail.com';

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app, firebaseConfig.firestoreDatabaseId);
export const auth = getAuth(app);
export const googleProvider = new GoogleAuthProvider();
googleProvider.setCustomParameters({ prompt: 'select_account' });

export enum OperationType {
  CREATE = 'create',
  UPDATE = 'update',
  DELETE = 'delete',
  LIST = 'list',
  GET = 'get',
  WRITE = 'write',
}

export interface FirestoreErrorInfo {
  error: string;
  operationType: OperationType;
  path: string | null;
  authInfo: {
    userId?: string | null;
    email?: string | null;
    emailVerified?: boolean | null;
    isAnonymous?: boolean | null;
    tenantId?: string | null;
    providerInfo?: {
      providerId?: string | null;
      email?: string | null;
    }[];
  };
}

export function handleFirestoreError(
  error: unknown,
  operationType: OperationType,
  path: string | null
): never {
  const errInfo: FirestoreErrorInfo = {
    error: error instanceof Error ? error.message : String(error),
    authInfo: {
      userId: auth.currentUser?.uid ?? null,
      email: auth.currentUser?.email ?? null,
      emailVerified: auth.currentUser?.emailVerified ?? null,
      isAnonymous: auth.currentUser?.isAnonymous ?? null,
      tenantId: auth.currentUser?.tenantId ?? null,
      providerInfo:
        auth.currentUser?.providerData?.map((provider) => ({
          providerId: provider.providerId,
          email: provider.email,
        })) || [],
    },
    operationType,
    path,
  };
  console.error('Firestore Error:', JSON.stringify(errInfo));
  throw new Error(JSON.stringify(errInfo));
}

// Mandatory connection validation check on startup
export async function testConnection(): Promise<boolean> {
  try {
    await getDocFromServer(doc(db, 'test', 'connection'));
    return true;
  } catch (error) {
    if (error instanceof Error && error.message.includes('the client is offline')) {
      console.error('Vui lòng kiểm tra cấu hình Firebase: client đang ngoại tuyến.');
      return false;
    }
    // Permission denied on /test/connection is expected because of default-deny rules; confirms online connectivity
    return true;
  }
}

void testConnection();

export function sanitizeId(raw: string): string {
  return raw.replace(/[^a-zA-Z0-9_-]/g, '').slice(0, 120) || `id_${Date.now()}`;
}

export function clampStr(val: string, max: number): string {
  return (val || '').trim().slice(0, max);
}

export function clampList(arr: string[], maxItems: number, maxItemLen = 120): string[] {
  return arr
    .filter((s) => typeof s === 'string' && s.trim().length > 0)
    .slice(0, maxItems)
    .map((s) => s.trim().slice(0, maxItemLen));
}

export async function signInWithGoogle(): Promise<User> {
  const result = await signInWithPopup(auth, googleProvider);
  return result.user;
}

export async function signOutUser(): Promise<void> {
  await signOut(auth);
}

export async function ensureUserProfile(user: User): Promise<UserProfile> {
  const path = `users/${user.uid}`;
  try {
    const ref = doc(db, 'users', user.uid);
    const snap = await getDoc(ref);
    if (snap.exists()) {
      return {
        ...(snap.data() as UserProfile),
        textbook: 'kntt',
      };
    }

    const isBootstrapAdmin =
      user.emailVerified && user.email?.toLowerCase() === BOOTSTRAPPED_ADMIN_EMAIL.toLowerCase();

    const newProfile: UserProfile = {
      uid: user.uid,
      displayName: clampStr(user.displayName || user.email?.split('@')[0] || 'Học sinh Hóa học', 100),
      email: clampStr(user.email || 'user@chemistry.ai', 160),
      role: isBootstrapAdmin ? 'admin' : 'student',
      requestedRole: 'none',
      grade: 10,
      textbook: 'kntt',
      school: 'THPT Chuyên Khoa học Tự nhiên',
      className: '10A1',
      xp: 0,
      completedLessonIds: [],
      weakTopics: [],
      badges: ['Người mở đầu'],
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    };

    await setDoc(ref, newProfile);

    // Sync public PII-free leaderboard entry
    await syncLeaderboardEntry({
      uid: user.uid,
      displayName: newProfile.displayName,
      grade: newProfile.grade,
      school: newProfile.school,
      xp: 0,
      avgScore: 0,
      examsCompleted: 0,
      badgesCount: 1,
      isPublic: true,
    });

    return {
      ...newProfile,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, path);
  }
}

export async function updateUserProfile(
  uid: string,
  updates: Partial<
    Pick<
      UserProfile,
      | 'displayName'
      | 'grade'
      | 'textbook'
      | 'school'
      | 'className'
      | 'requestedRole'
      | 'xp'
      | 'completedLessonIds'
      | 'weakTopics'
      | 'badges'
    >
  >
): Promise<void> {
  const path = `users/${uid}`;
  try {
    const payload: Record<string, unknown> = { updatedAt: serverTimestamp() };
    if (updates.displayName !== undefined) payload.displayName = clampStr(updates.displayName, 100) || 'Học sinh';
    if (updates.grade !== undefined) payload.grade = updates.grade;
    if (updates.textbook !== undefined) payload.textbook = updates.textbook;
    if (updates.school !== undefined) payload.school = clampStr(updates.school, 120);
    if (updates.className !== undefined) payload.className = clampStr(updates.className, 40);
    if (updates.requestedRole !== undefined) payload.requestedRole = updates.requestedRole;
    if (updates.xp !== undefined) payload.xp = Math.max(0, Math.min(10000000, Math.round(updates.xp)));
    if (updates.completedLessonIds !== undefined)
      payload.completedLessonIds = clampList(updates.completedLessonIds, 200, 80);
    if (updates.weakTopics !== undefined) payload.weakTopics = clampList(updates.weakTopics, 30, 120);
    if (updates.badges !== undefined) payload.badges = clampList(updates.badges, 30, 80);

    await updateDoc(doc(db, 'users', uid), payload);
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, path);
  }
}

export async function adminUpdateUserRole(targetUid: string, role: UserRole, email: string): Promise<void> {
  const path = `users/${targetUid}`;
  try {
    await updateDoc(doc(db, 'users', targetUid), {
      role,
      requestedRole: 'none',
      updatedAt: serverTimestamp(),
    });
    if (role === 'admin') {
      await setDoc(doc(db, 'admins', targetUid), {
        uid: targetUid,
        email: clampStr(email, 160),
        grantedBy: auth.currentUser?.uid ?? 'admin',
        createdAt: serverTimestamp(),
      });
    } else {
      try {
        await deleteDoc(doc(db, 'admins', targetUid));
      } catch {
        // Ignore if not previously in admins collection
      }
    }
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, path);
  }
}

export async function syncLeaderboardEntry(entry: Omit<LeaderboardEntry, 'updatedAt'>): Promise<void> {
  const path = `leaderboard/${entry.uid}`;
  try {
    await setDoc(doc(db, 'leaderboard', entry.uid), {
      uid: sanitizeId(entry.uid),
      displayName: clampStr(entry.displayName, 100) || 'Học sinh',
      grade: entry.grade,
      school: clampStr(entry.school, 120),
      xp: Math.max(0, Math.min(10000000, Math.round(entry.xp))),
      avgScore: Math.max(0, Math.min(10, Number(entry.avgScore.toFixed(2)))),
      examsCompleted: Math.max(0, Math.round(entry.examsCompleted)),
      badgesCount: Math.max(0, Math.round(entry.badgesCount)),
      isPublic: true,
      updatedAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, path);
  }
}

export async function fetchLeaderboard(): Promise<LeaderboardEntry[]> {
  const path = 'leaderboard';
  try {
    const q = query(collection(db, 'leaderboard'), where('isPublic', '==', true), limit(50));
    const snap = await getDocs(q);
    return snap.docs
      .map((d) => d.data() as LeaderboardEntry)
      .sort((a, b) => b.xp - a.xp || b.avgScore - a.avgScore);
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, path);
  }
}

export async function saveExamResult(
  record: Omit<ExamResultRecord, 'id' | 'createdAt'>
): Promise<string> {
  const id = `exam_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`;
  const path = `examResults/${id}`;
  try {
    await setDoc(doc(db, 'examResults', id), {
      studentId: sanitizeId(record.studentId),
      studentName: clampStr(record.studentName, 100) || 'Học sinh',
      grade: record.grade,
      mode: record.mode,
      title: clampStr(record.title, 200) || 'Bài luyện tập',
      topic: clampStr(record.topic, 140) || 'Hóa học THPT',
      score: Math.max(0, Math.min(10, Number(record.score.toFixed(2)))),
      correctCount: Math.max(0, Math.round(record.correctCount)),
      totalCount: Math.max(1, Math.round(record.totalCount)),
      durationSeconds: Math.max(0, Math.round(record.durationSeconds)),
      weakTopics: clampList(record.weakTopics, 20, 120),
      classroomId: clampStr(record.classroomId, 128),
      teacherId: clampStr(record.teacherId, 128),
      assignmentId: clampStr(record.assignmentId, 128),
      createdAt: serverTimestamp(),
    });
    return id;
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, path);
  }
}

export async function fetchStudentExamResults(studentId: string): Promise<ExamResultRecord[]> {
  const path = 'examResults';
  try {
    const q = query(collection(db, 'examResults'), where('studentId', '==', studentId), limit(50));
    const snap = await getDocs(q);
    return snap.docs.map((d) => ({ id: d.id, ...(d.data() as ExamResultRecord) }));
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, path);
  }
}

export async function fetchTeacherExamResults(teacherId: string): Promise<ExamResultRecord[]> {
  const path = 'examResults';
  try {
    const q = query(collection(db, 'examResults'), where('teacherId', '==', teacherId), limit(100));
    const snap = await getDocs(q);
    return snap.docs.map((d) => ({ id: d.id, ...(d.data() as ExamResultRecord) }));
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, path);
  }
}

// Classrooms (Doc ID = JoinCode for secure single-doc get)
export async function createClassroom(params: {
  teacherId: string;
  teacherName: string;
  name: string;
  grade: GradeLevel;
  school: string;
}): Promise<ClassroomRecord> {
  const randomPart = Math.random().toString(36).toUpperCase().replace(/[^A-Z0-9]/g, '').slice(0, 4);
  const joinCode = `H${params.grade}${randomPart}`.padEnd(6, 'X').slice(0, 8);
  const path = `classrooms/${joinCode}`;
  try {
    const payload = {
      teacherId: sanitizeId(params.teacherId),
      teacherName: clampStr(params.teacherName, 100) || 'Giáo viên',
      name: clampStr(params.name, 100),
      grade: params.grade,
      school: clampStr(params.school, 120),
      joinCode,
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    };
    await setDoc(doc(db, 'classrooms', joinCode), payload);
    return { id: joinCode, ...payload };
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, path);
  }
}

export async function fetchTeacherClassrooms(teacherId: string): Promise<ClassroomRecord[]> {
  const path = 'classrooms';
  try {
    const q = query(collection(db, 'classrooms'), where('teacherId', '==', teacherId), limit(30));
    const snap = await getDocs(q);
    return snap.docs.map((d) => ({ id: d.id, ...(d.data() as Omit<ClassroomRecord, 'id'>) }));
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, path);
  }
}

export async function joinClassroomByCode(
  rawCode: string,
  student: { uid: string; displayName: string; grade: GradeLevel; avgScore: number; completedCount: number }
): Promise<ClassroomRecord> {
  const code = rawCode.trim().toUpperCase().replace(/[^A-Z0-9]/g, '');
  if (code.length < 6 || code.length > 12) {
    throw new Error('Mã lớp không hợp lệ (gồm 6–12 ký tự chữ in hoa và số).');
  }
  const classroomPath = `classrooms/${code}`;
  let classroomSnap;
  try {
    classroomSnap = await getDoc(doc(db, 'classrooms', code));
  } catch (error) {
    handleFirestoreError(error, OperationType.GET, classroomPath);
  }
  if (!classroomSnap.exists()) {
    throw new Error(`Không tìm thấy lớp học với mã "${code}". Vui lòng kiểm tra lại với giáo viên.`);
  }
  const classroom = { id: classroomSnap.id, ...(classroomSnap.data() as Omit<ClassroomRecord, 'id'>) };
  const memberPath = `classrooms/${code}/members/${student.uid}`;
  try {
    await setDoc(doc(db, 'classrooms', code, 'members', student.uid), {
      classroomId: code,
      teacherId: classroom.teacherId,
      studentId: student.uid,
      studentName: clampStr(student.displayName, 100) || 'Học sinh',
      grade: student.grade,
      avgScore: Math.max(0, Math.min(10, Number(student.avgScore.toFixed(2)))),
      completedCount: Math.max(0, Math.round(student.completedCount)),
      teacherNote: '',
      joinedAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    });
    return classroom;
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, memberPath);
  }
}

export async function fetchClassroomMembers(
  classroomId: string,
  teacherId: string
): Promise<ClassroomMemberRecord[]> {
  const path = `classrooms/${classroomId}/members`;
  try {
    const q = query(collection(db, 'classrooms', classroomId, 'members'), where('teacherId', '==', teacherId));
    const snap = await getDocs(q);
    return snap.docs.map((d) => d.data() as ClassroomMemberRecord);
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, path);
  }
}

export async function updateMemberTeacherNote(
  classroomId: string,
  studentId: string,
  teacherNote: string
): Promise<void> {
  const path = `classrooms/${classroomId}/members/${studentId}`;
  try {
    await updateDoc(doc(db, 'classrooms', classroomId, 'members', studentId), {
      teacherNote: clampStr(teacherNote, 1000),
      updatedAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, path);
  }
}

export async function createClassroomAssignment(
  classroomId: string,
  params: Omit<ClassroomAssignmentRecord, 'id' | 'classroomId' | 'createdAt' | 'updatedAt'>
): Promise<ClassroomAssignmentRecord> {
  const id = `asg_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`;
  const path = `classrooms/${classroomId}/assignments/${id}`;
  try {
    const payload = {
      classroomId,
      teacherId: sanitizeId(params.teacherId),
      title: clampStr(params.title, 200),
      description: clampStr(params.description, 2000),
      grade: params.grade,
      chapterId: clampStr(params.chapterId, 80),
      mode: params.mode,
      dueDate: clampStr(params.dueDate, 40),
      status: params.status,
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    };
    await setDoc(doc(db, 'classrooms', classroomId, 'assignments', id), payload);
    return { id, ...payload };
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, path);
  }
}

export async function fetchClassroomAssignments(
  classroomId: string,
  onlyActive = false
): Promise<ClassroomAssignmentRecord[]> {
  const path = `classrooms/${classroomId}/assignments`;
  try {
    const q = onlyActive
      ? query(
          collection(db, 'classrooms', classroomId, 'assignments'),
          where('classroomId', '==', classroomId),
          where('status', '==', 'active')
        )
      : query(
          collection(db, 'classrooms', classroomId, 'assignments'),
          where('classroomId', '==', classroomId)
        );
    const snap = await getDocs(q);
    return snap.docs.map((d) => ({ id: d.id, ...(d.data() as Omit<ClassroomAssignmentRecord, 'id'>) }));
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, path);
  }
}

// Custom & AI-assisted lessons with editorial approval workflow
export interface FirestoreCustomLesson {
  id: string;
  grade: GradeLevel;
  chapterId: string;
  title: string;
  textbook: TextbookId | 'all';
  objectives: string[];
  keyPoints: string[];
  theory: string;
  examples: string;
  mindmapSummary: string;
  videoUrl: string;
  status: 'draft' | 'pending_review' | 'approved';
  isAiGenerated: boolean;
  authorId: string;
  authorName: string;
  createdAt?: unknown;
  updatedAt?: unknown;
}

export async function saveCustomLesson(
  lesson: Omit<FirestoreCustomLesson, 'id' | 'createdAt' | 'updatedAt'>,
  existingId?: string
): Promise<string> {
  const id = existingId ? sanitizeId(existingId) : `lsn_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`;
  const path = `lessons/${id}`;
  try {
    if (existingId) {
      await updateDoc(doc(db, 'lessons', id), {
        grade: lesson.grade,
        chapterId: clampStr(lesson.chapterId, 80),
        title: clampStr(lesson.title, 200),
        textbook: lesson.textbook,
        objectives: clampList(lesson.objectives, 20, 240),
        keyPoints: clampList(lesson.keyPoints, 30, 240),
        theory: clampStr(lesson.theory, 25000),
        examples: clampStr(lesson.examples, 10000),
        mindmapSummary: clampStr(lesson.mindmapSummary, 4000),
        videoUrl: clampStr(lesson.videoUrl, 500),
        status: lesson.status,
        isAiGenerated: Boolean(lesson.isAiGenerated),
        updatedAt: serverTimestamp(),
      });
    } else {
      await setDoc(doc(db, 'lessons', id), {
        id,
        grade: lesson.grade,
        chapterId: clampStr(lesson.chapterId, 80),
        title: clampStr(lesson.title, 200),
        textbook: lesson.textbook,
        objectives: clampList(lesson.objectives, 20, 240),
        keyPoints: clampList(lesson.keyPoints, 30, 240),
        theory: clampStr(lesson.theory, 25000),
        examples: clampStr(lesson.examples, 10000),
        mindmapSummary: clampStr(lesson.mindmapSummary, 4000),
        videoUrl: clampStr(lesson.videoUrl, 500),
        status: lesson.status,
        isAiGenerated: Boolean(lesson.isAiGenerated),
        authorId: sanitizeId(lesson.authorId),
        authorName: clampStr(lesson.authorName, 100) || 'Giáo viên',
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });
    }
    return id;
  } catch (error) {
    handleFirestoreError(error, existingId ? OperationType.UPDATE : OperationType.CREATE, path);
  }
}

export async function fetchApprovedCustomLessons(): Promise<FirestoreCustomLesson[]> {
  const path = 'lessons';
  try {
    const q = query(collection(db, 'lessons'), where('status', '==', 'approved'), limit(100));
    const snap = await getDocs(q);
    return snap.docs.map((d) => d.data() as FirestoreCustomLesson);
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, path);
  }
}

export async function fetchMyCustomLessons(authorId: string): Promise<FirestoreCustomLesson[]> {
  const path = 'lessons';
  try {
    const q = query(collection(db, 'lessons'), where('authorId', '==', authorId), limit(100));
    const snap = await getDocs(q);
    return snap.docs.map((d) => d.data() as FirestoreCustomLesson);
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, path);
  }
}

export async function saveCustomQuestion(
  qData: Omit<BankQuestion, 'id' | 'isCustom'> & { status: 'draft' | 'approved'; authorId: string }
): Promise<string> {
  const id = `q_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`;
  const path = `questions/${id}`;
  try {
    await setDoc(doc(db, 'questions', id), {
      id,
      grade: qData.grade,
      chapterId: clampStr(qData.chapterId, 80),
      topic: clampStr(qData.topic, 140),
      level: qData.level,
      type: qData.type,
      prompt: clampStr(qData.prompt, 3000),
      options: clampList(qData.options ?? [], 6, 400),
      correctAnswer: clampStr(qData.correctAnswer, 1000),
      explanation: clampStr(qData.explanation, 4000),
      status: qData.status,
      authorId: sanitizeId(qData.authorId),
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    });
    return id;
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, path);
  }
}

export async function fetchApprovedCustomQuestions(): Promise<BankQuestion[]> {
  const path = 'questions';
  try {
    const q = query(collection(db, 'questions'), where('status', '==', 'approved'), limit(150));
    const snap = await getDocs(q);
    return snap.docs.map((d) => ({ ...(d.data() as BankQuestion), isCustom: true }));
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, path);
  }
}

export async function saveAiSessionSummary(
  session: Omit<AiSessionRecord, 'id' | 'createdAt' | 'updatedAt'>
): Promise<string> {
  const id = `ai_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`;
  const path = `aiSessions/${id}`;
  try {
    await setDoc(doc(db, 'aiSessions', id), {
      userId: sanitizeId(session.userId),
      mode: session.mode,
      grade: session.grade,
      title: clampStr(session.title, 160) || 'Phiên hỏi đáp Chem AI',
      messagesCount: Math.max(1, Math.min(500, Math.round(session.messagesCount))),
      lastMessagePreview: clampStr(session.lastMessagePreview, 400),
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    });
    return id;
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, path);
  }
}

export async function fetchUserAiSessions(userId: string): Promise<AiSessionRecord[]> {
  const path = 'aiSessions';
  try {
    const q = query(collection(db, 'aiSessions'), where('userId', '==', userId), limit(20));
    const snap = await getDocs(q);
    return snap.docs.map((d) => ({ id: d.id, ...(d.data() as Omit<AiSessionRecord, 'id'>) }));
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, path);
  }
}

export async function fetchAllUsersForAdmin(): Promise<UserProfile[]> {
  const path = 'users';
  try {
    const q = query(collection(db, 'users'), orderBy('xp', 'desc'), limit(100));
    const snap = await getDocs(q);
    return snap.docs.map((d) => d.data() as UserProfile);
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, path);
  }
}
