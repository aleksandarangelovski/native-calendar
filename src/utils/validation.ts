export const isValidDate = (value: string) => {
  const v = value.trim();

  // Format: YYYY-MM-DD (ISO)
  if (!/^\d{4}-\d{2}-\d{2}$/.test(v)) return false;

  const [yearStr, monthStr, dayStr] = v.split('-');
  const year = Number(yearStr);
  const month = Number(monthStr);
  const day = Number(dayStr);

  if (
    !Number.isInteger(year) ||
    !Number.isInteger(month) ||
    !Number.isInteger(day)
  ) {
    return false;
  }

  if (month < 1 || month > 12) return false;

  const daysInMonth = new Date(year, month, 0).getDate();
  if (day < 1 || day > daysInMonth) return false;

  return true;
};
