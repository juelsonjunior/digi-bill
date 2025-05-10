export const formatTitleProduct = (title) => {
  const splitTitle = title.split(" ");
  const wordFormated = splitTitle.map((word) => {
    return word.charAt(0).toUpperCase() + word.slice(1);
  });

  return wordFormated.join(" ");
};

export const formatPrice = (price) => {
  if (!price) return "0,00 Kz";
  return new Intl.NumberFormat('pt-AO', { 
    style: 'currency', 
    currency: 'AOA' 
  }).format(price);
};
