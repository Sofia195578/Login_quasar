// /services/productService.js
import { getData, postData, putData } from "./apiClient.js";

// Listar todos los productos
export function getProducts() {
  return getData("/products/listProduct");
}

// Buscar un producto por ID
export function findProduct(id) {
  return getData(`/products/findProduct/${id}`);
}

// Crear producto
export function addProduct(product) {
  return postData("/products/addProduct", product);
}

// Actualizar producto
export function updateProduct(id, product) {
  return putData(`/products/updateProduct/${id}`, product);
}

// Activar/Inactivar producto
export function updateActive(id, data) {
  return putData(`/products/updateActive/${id}`, data);
}
