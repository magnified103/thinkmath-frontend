import type { UserDto, UserProfileDto } from '@/types';
import type { ClassDto } from '@/types/classes';

const TEACHER_NAMES = [
  { familyName: 'Nguyen', middleName: 'Van', lastName: 'An' },
  { familyName: 'Tran', middleName: 'Thi', lastName: 'Binh' },
  { familyName: 'Le', middleName: 'Van', lastName: 'Cuong' },
  { familyName: 'Pham', middleName: 'Thi', lastName: 'Dao' },
];

const CLASS_NAMES = [
  'Math Class 5A',
  'Science Club 4B',
  'English Advanced 6C',
  'Computer Basics 3D',
  'Art Workshop 5C',
];

function getRandomItem<T>(arr: T[]): T {
  return arr[Math.floor(Math.random() * arr.length)];
}

export const mockUserProfile = (index: number): UserProfileDto => {
  const name = getRandomItem(TEACHER_NAMES);
  return {
    id: `profile_${index}`,
    dob: '1980-01-01',
    gender: 'MALE',
    familyName: name.familyName,
    middleName: name.middleName,
    lastName: name.lastName,
    school: 'Nguyen Trai Primary School',
    description: 'Experienced teacher with strong teaching skills.',
    favorites: ['math', 'teaching'],
    avatar: '/images/teacher.png',
    createdAtUTC: new Date().toISOString(),
    updatedAtUTC: new Date().toISOString(),
    createdatutc: new Date().toISOString(),
    updatedatutc: new Date().toISOString(),
    phoneNumber: '0912345678',
    grade: 0,
  };
};

export const mockUser = (index: number): UserDto => {
  const profile = mockUserProfile(index);
  return {
    id: `user_${index}`,
    username: `${profile.familyName.toLowerCase()}_${profile.lastName.toLowerCase()}`,
    email: `${profile.lastName.toLowerCase()}@school.edu.vn`,
    firstLogin: false,
    lastLogin: new Date().toISOString(),
    loginCount: 10,
    profile,
    createdAtUTC: new Date().toISOString(),
    updatedAtUTC: new Date().toISOString(),
    role: 'TEACHER',
    enabled: true,
    downloadCount: 12,
  };
};

export const mockClass = (index: number): ClassDto => {
  const className = getRandomItem(CLASS_NAMES);
  return {
    id: `class_${index}`,
    name: className,
    avatar: '/images/class-avatar.jpeg',
    description: `This is the description for ${className}.`,
    studentCount: Math.floor(Math.random() * 30 + 10),
    isPublic: Math.random() > 0.3,
    isArchived: false,
    startedAt: '2025-01-01T00:00:00Z',
    endedAt: '2025-06-30T00:00:00Z',
    currentWeek: Math.floor(Math.random() * 20),
    cost: Math.floor(Math.random() * 500000 + 100000),
    createdAtUTC: new Date().toISOString(),
    updatedAtUTC: new Date().toISOString(),
    owner: mockUser(index),
  };
};

export const mockClasses: ClassDto[] = Array.from({ length: 5 }, (_, index) => mockClass(index));
