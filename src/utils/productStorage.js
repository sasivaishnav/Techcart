export const getLocalProducts = () => {
  return JSON.parse(
    localStorage.getItem("products")
  ) || [];
};

export const saveProduct = (
  product
) => {
  const products =
    getLocalProducts();

  products.push(product);

  localStorage.setItem(
    "products",
    JSON.stringify(products)
  );
};