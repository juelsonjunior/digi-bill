export const shortDescription = (description, maxLength = 35) => {
  if (description.length <= maxLength) return description;
  return description.substring(0, maxLength).trim() + "...";
};
