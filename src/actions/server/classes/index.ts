import type { PageResponse } from '@/types';
import type { ClassDto, ClassUpdateDto, ClassWithMemberCreateDto } from '@/types/classes';
import type { ClassMemberCreateDto, ClassMemberDto } from '@/types/classes/member';
import { transformAxiosResServerRes } from '@/utils';

export const getOwnedClasses = async () => {
  const res = await fetch('/api/classes/owned', {
    method: 'GET',
    headers: { 'Content-Type': 'application/json' },
  });
  const data = await res.json();
  console.log('getOwnedClasses data:', data);
  return transformAxiosResServerRes<PageResponse<ClassDto>>(data);
};

export const getMyClasses = async () => {
  const res = await fetch('/api/classes/me', {
    method: 'GET',
    headers: { 'Content-Type': 'application/json' },
  });
  const data = await res.json();
  return transformAxiosResServerRes<PageResponse<ClassDto>>(data);
};

export const createClasses = async (req: ClassWithMemberCreateDto) => {
  const res = await fetch('/api/classes/create-class', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(req),
  });

  const result = await res.json();
  return transformAxiosResServerRes<ClassDto>(result);
};

export const editClasses = async (id: string, req: {
  classUpdateDto: ClassUpdateDto;
  members: ClassMemberCreateDto[];
}) => {
  const res = await fetch(`/api/classes/${id}`, {
    method: 'PATCH',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(req),
  });

  const result = await res.json();
  return transformAxiosResServerRes<ClassDto>(result);
};

export const getClassById = async (id: string) => {
  const res = await fetch(`/api/classes/${id}`, {
    method: 'GET',
    headers: { 'Content-Type': 'application/json' },
  });

  const data = await res.json();
  return transformAxiosResServerRes<ClassDto>(data);
};

export const getClassDeadline = async (id: string) => {
  const res = await fetch(`/api/assignments/classes/${id}/deadline`, {
    method: 'GET',
    headers: { 'Content-Type': 'application/json' },
  });
  const data = await res.json();
  return transformAxiosResServerRes(data);
};

export const getMembers = async (classId: string) => {
  const res = await fetch(`/api/classes/members/filter?classId=${classId}`, {
    method: 'GET',
    headers: { 'Content-Type': 'application/json' },
  });

  const data = await res.json();
  return transformAxiosResServerRes<PageResponse<ClassMemberDto>>(data);
};

export const getClassRankByYourself = async (classId: string) => {
  const res = await fetch(`/api/classes/${classId}/me/rank`, {
    method: 'GET',
    headers: { 'Content-Type': 'application/json' },
  });
  const data = await res.json();
  return transformAxiosResServerRes(data);
};

export const searchClassByName = async (name: string) => {
  const res = await fetch(`/api/classes/search?name=${name}`, {
    method: 'GET',
    headers: { 'Content-Type': 'application/json' },
  });
  if (!res.ok) {
    throw new Error(`Error searching classes: ${res.statusText}`);
  }
  const result = await res.json();
  return transformAxiosResServerRes<ClassDto[]>(result);
};

export const addMember = async (data: ClassMemberCreateDto) => {
  const res = await fetch(`/api/classes/${data.classId}/members`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data),
  });

  const result = await res.json();
  return transformAxiosResServerRes<PageResponse<ClassMemberCreateDto>>(result);
};

export const deleteClassById = async (classId: string) => {
  const res = await fetch(`/api/classes/${classId}/cascade`, {
    method: 'DELETE',
    headers: { 'Content-Type': 'application/json' },
  });
  const result = await res.json();
  return transformAxiosResServerRes<ClassDto>(result);
};
