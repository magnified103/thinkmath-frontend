import { transformAxiosResServerRes } from '@/utils';

export const LatexConvertKey = {
  ENVIRONMENTS_TO_REMOVE: "ENVIRONMENT_REMOVE",
  COMMANDS_TO_REMOVE: "COMMAND_REMOVE",
  MATH_COMMANDS: "MATH_COMMAND",
  COMMAND_REPLACEMENTS: "COMMAND_REPLACEMENT",
};

export const getLatexRulesByType = async (type: string) => {
  const res = await fetch(`/api/admin/latex-rule/by-type/${type}`, {
    method: 'GET',
    headers: { 'Content-Type': 'application/json' },
  });
  const result = await res.json();
  if (!res.ok) {
    throw new Error(result.message || 'Something went wrong');
  }
  return transformAxiosResServerRes<any>(result);
};

export const deleteLatexRuleById = async (id: string) => {
  const res = await fetch(`/api/admin/latex-rule/${id}`, {
    method: 'DELETE',
    headers: { 'Content-Type': 'application/json' },
  });
  const result = await res.json();
  if (!res.ok) {
    throw new Error(result.message || 'Something went wrong');
  }
  return transformAxiosResServerRes<any>(result);
};

export const addLatexRule = async (type: string, data: any) => {
  const res = await fetch(`/api/admin/latex-rule/by-type/${LatexConvertKey[type as keyof typeof LatexConvertKey]}`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data),
  });
  const result = await res.json();
  if (!res.ok) {
    throw new Error(result.message || 'Something went wrong');
  }
  return transformAxiosResServerRes<any>(result);
};
