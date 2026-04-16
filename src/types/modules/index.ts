export type ModuleCreation = {
  id?: string;
  name: string;
  classId: string;
  startedAt: Date | string;
  endedAt: Date | string;
};

export type ModuleDetail = {
  id: string;
  name: string;
  classroom: any;
  startedAt: Date | string;
  endedAt: Date | string;
  isHidden: boolean;
};
