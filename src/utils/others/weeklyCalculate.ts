export function weeklyCalculate(startTime: string, currentWeek: number): string[] {
  const start = new Date(startTime);

  const weeklyStartTimes: string[] = [];
  for (let i = 0; i < currentWeek; i++) {
    const weeklyStart = new Date(start);
    weeklyStart.setDate(start.getDate() + i * 7);
    weeklyStartTimes.push(weeklyStart.toISOString());
  }

  return weeklyStartTimes;
}

export function getCurrentWeekIndex(weeklyStartTimes: string[]): number {
  const now = new Date();

  return weeklyStartTimes.findIndex((weekStart) => {
    const weekDate = new Date(weekStart);
    return now >= weekDate && now < new Date(weekDate.getTime() + 7 * 24 * 60 * 60 * 1000);
  });
}
