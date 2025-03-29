export const formatTitleProduct = (title) => {
  const splitTitle = title.split(" ");
  const wordFormated = splitTitle.map((word) => {
    return word.charAt(0).toUpperCase() + word.slice(1);
  });

  return wordFormated.join(" ");
};
