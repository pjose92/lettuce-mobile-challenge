const parseBlogDate = (dateString: string): Date | null => {
  if (!dateString) return null;

  const parts = dateString.replace(",", "").split(" ");

  if (parts.length !== 3) return null;

  const [monthName, dayString, yearString] = parts;

  const monthMap: Record<string, number> = {
    January: 0,
    February: 1,
    March: 2,
    April: 3,
    May: 4,
    June: 5,
    July: 6,
    August: 7,
    September: 8,
    October: 9,
    November: 10,
    December: 11,
  };

  const month = monthMap[monthName];
  const day = Number(dayString);
  const year = Number(yearString);

  if (month === undefined || Number.isNaN(day) || Number.isNaN(year)) {
    return null;
  }

  return new Date(year, month, day);
};

export const isNewBlog = (dateString: string): boolean => {
  const blogDate = parseBlogDate(dateString);

  if (!blogDate) return false;

  const now = new Date();

  const diffInMs = now.getTime() - blogDate.getTime();
  const diffInDays = diffInMs / (1000 * 60 * 60 * 24);

  return diffInDays <= 7;
};

export const formatBlogDate = (dateString: string): string => {
  const date = parseBlogDate(dateString);

  if (!date) return dateString;

  return date.toLocaleDateString("en-US", {
    month: "long",
    day: "numeric",
    year: "numeric",
  });
};
