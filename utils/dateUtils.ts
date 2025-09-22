export const getNextBirthdayDate = (dob: string): Date => {
  const today = new Date();
  const birthDate = new Date(dob);
  
  // Set time to 0 to compare dates only
  today.setHours(0, 0, 0, 0);

  // FIX: Use UTC methods to avoid timezone-related issues when parsing a 'YYYY-MM-DD' string,
  // which is interpreted as UTC midnight and can result in the previous day in some timezones.
  let nextBirthday = new Date(today.getFullYear(), birthDate.getUTCMonth(), birthDate.getUTCDate());
  
  if (nextBirthday < today) {
    nextBirthday.setFullYear(today.getFullYear() + 1);
  }

  return nextBirthday;
};

export const getDaysUntil = (dob: string): number => {
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  
  const nextBirthday = getNextBirthdayDate(dob);
  
  const diffTime = nextBirthday.getTime() - today.getTime();
  const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
  
  return diffDays;
};

export const getNextBirthdayInfo = (dob: string): { formattedDate: string; age: number | null } => {
  if (!dob) return { formattedDate: 'Invalid Date', age: null };

  const birthDate = new Date(dob);
  const nextBirthdayDate = getNextBirthdayDate(dob);
  
  // FIX: Use getUTCFullYear() to correctly calculate age from a date string parsed as UTC.
  const age = nextBirthdayDate.getFullYear() - birthDate.getUTCFullYear();

  const formattedDate = nextBirthdayDate.toLocaleDateString(undefined, {
    month: 'long',
    day: 'numeric',
  });

  return { formattedDate, age };
};
