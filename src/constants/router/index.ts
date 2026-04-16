import { REGEX } from '../regex';

export const APP_ROUTERS = {
  HOME: '/',
  AUTH: '/auth',
  USER_FIRST_UPDATE: '/user-first-update',
  FIRST_VALIDATE_OTP: '/first-validate_otp',
  ADMIN_USERS: '/admin/users',
  INTRODUCE: '/introduce',
  WATCH_LESSON: '/watch',
  DASHBOARD_CHALLENGES: '/dashboard/challenges',
  DASHBOARD_CONTESTS: '/dashboard/contests',
  DAILY_CHALLENGES: '/daily-challenge',
  EXERCISE: '/exercise',
  POINT_DAILY_CHALLENGES: '/exercise/point',
  TEACHER_LIST_CONTEST: '/teacher-contest',
  TEACHER_EXAM: '/dashboard/teacher/exam',
  TEACHER_CREATE_CONTEST: '/teacher-contest/create',
  TEACHER_DAILY_CHALLENGES: '/dashboard/teacher/daily-challenges',
  GOOGLE_AUTH: '/auth/google/callback',
  FORGOt_PASSWORD: '/auth/forgot-password',
  HISTORY_QUESTION: '/exercise/history',
};

// Routers require authentication to access
export const APP_PRIVATE_ROUTERS = [
  APP_ROUTERS.INTRODUCE,
  APP_ROUTERS.TEACHER_LIST_CONTEST,
  APP_ROUTERS.TEACHER_CREATE_CONTEST,
  // APP_ROUTERS.WATCH_LESSON,
  APP_ROUTERS.DASHBOARD_CHALLENGES,
  REGEX.ROUTER_TEACHER_CONTEST_DETAIL,
];

// Routes not accessible after authentication
export const APP_ROUTERS_NOT_ACCESSIBLE_AFTER_AUTH = [APP_ROUTERS.AUTH];
