import { z } from "zod";

export * from './login';
export * from './user';

export type UserDto = {
  id: string;
  username: string;
  email: string;
  firstLogin: boolean;
  lastLogin: string;
  loginCount: number;
  profile: UserProfileDto;
  createdAtUTC: string;
  updatedAtUTC: string;
  role: UserRole;
  enabled: boolean;
  downloadCount: number;
};

export type UserProfileDto = {
  id: string;
  dob: string;
  gender: Gender;
  familyName: string;
  middleName: string;
  lastName: string;
  school: string;
  description: string;
  favorites: string[];
  avatar: string;
  createdAtUTC: string;
  updatedAtUTC: string;
  phoneNumber: string;
  grade: number;

  // Additional Field
  createdatutc: string;
  updatedatutc: string;
};

// Use const object for easy and safe comparisons like gender === GENDER.MALE
export const GENDER = {
  MALE: 'MALE',
  FEMALE: 'FEMALE',
} as const;

export type Gender = ValueOf<typeof GENDER>;

export const ROLE = {
  STUDENT: 'STUDENT',
  TEACHER: 'TEACHER',
  ADMIN: 'ADMIN',
  USER: 'USER',
};

export type UserRole = ValueOf<typeof ROLE>;

export const UpdatePasswordSchema = z.object({
  oldPassword: z.string(),
  newPassword: z.string()
    .min(1, "Please do not leave this field empty.")
    .max(
      32,
      "Please enter a password less than 32 characters."
    )
    .refine(value => /[A-Z]/.test(value), {
      message: 'Please enter at least one uppercase letter.'
    })
    .refine(value => /\d/.test(value), {
      message: "Please enter at least one number.",
    })
    .refine(value => /[a-z]/.test(value), {
      message: "Please enter at least one lowercase letter.",
    })
    .refine(value => !/\s/.test(value), {
      message: "Please do not use spaces.",
    })
    .refine(value => /[!@#$%^&*(),.?":{}|<>]/.test(value), {
      message: "Please enter at least one special character (e.g., @, #, $, %, ...).",
    }),
  confirmPassword: z
    .string()
    .min(1, "Please do not leave this field empty."),
})
  .refine(data => data.newPassword === data.confirmPassword, {
    message: 'The confirmation password does not match. Please check and try again.',
    path: ['confirmPassword'],
  })
  .refine(data => data.oldPassword !== data.newPassword, {
    message: 'The new password must be different from the old password.',
    path: ['newPassword'],
  });

export type UpdatePasswordDto = z.infer<typeof UpdatePasswordSchema>;
