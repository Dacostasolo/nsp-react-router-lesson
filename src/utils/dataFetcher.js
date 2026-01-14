export const loadProducts = () => {
  return fetch("https://fakestoreapi.com/products").then((response) =>
    response.json()
  );
};

export const loadProduct = (id) => {
   return fetch(`https://fakestoreapi.com/products/${id}`).then((response) =>
    response.json()
  );
}