export const getDaysInBirthMonth = (monthIndex: number, year: number) => {
  return new Date(year, monthIndex + 1, 0).getDate();
};

export const clampBirthDay = (day: number, monthIndex: number, year: number) => {
  return Math.min(day, getDaysInBirthMonth(monthIndex, year));
};
