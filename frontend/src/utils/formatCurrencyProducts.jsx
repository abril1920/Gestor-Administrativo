export const formatNumber = (value) => {
  if (value === null || value === undefined || isNaN(value)) return "0";

  return new Intl.NumberFormat("es-CO").format(value);
};