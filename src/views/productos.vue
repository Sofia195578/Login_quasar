<template>
  <div class="q-pa-md">

    <!-- Botones-->
    <div class="q-mb-md flex justify-end">
      <q-btn color="primary" icon="list" label="Agregar Producto" @click="crearProductos" />
    </div>

    <!-- Tabla de productos -->
    <q-table title="📦 Productos" :rows="rows" :columns="columns" row-key="_id" flat bordered>
      <!-- Acciones -->
      <template v-slot:body-cell-actions="props">
        <q-td :props="props">
          <!-- Botón Editar -->
          <q-btn color="primary" icon="edit" size="sm" round dense @click="abrirModal(props.row)" />

          <!-- Estado Activo/Inactivo -->
          <q-icon :name="props.row.active ? 'check_circle' : 'cancel'" :color="props.row.active ? 'green' : 'red'"
            size="sm" class="q-ml-md cursor-pointer" @click="toggleActivo(props.row)" />
        </q-td>
      </template>
    </q-table>

    <!-- Modal Editar Producto -->
    <q-dialog v-model="modalEditar">
      <q-card style="min-width: 400px">
        <q-card-section class="row items-center q-pb-none">
          <div class="text-h6">✏️ Editar Producto</div>
          <q-space />
          <q-btn icon="close" flat round dense v-close-popup />
        </q-card-section>

        <q-card-section>
          <q-input v-model="productoEditar.name" label="Nombre" outlined :rules="[val => !!val || 'El nombre es requerido',
          val => val.length >= 2 || 'El nombre debe tener al menos 2 caracteres']" />

          <q-input v-model="productoEditar.price" type="number" label="Precio" outlined class="q-mt-md" :rules="[val => val !== null && val !== '' || 'El precio es requerido',
          val => val > 0 || 'El precio debe ser mayor a 0']" />

          <q-input v-model="productoEditar.quantity" type="number" label="Cantidad" outlined class="q-mt-md" :rules="[val => val !== null && val !== '' || 'El stock es requerido',
          val => val >= 0 || 'El stock no puede ser negativo']" />

          <q-select v-model="productoEditar.category" :options="categories" label="Categoría" outlined class="q-mt-md" 
            :rules="[val => !!val || 'La categoría es requerida']" />

          <q-input v-model="productoEditar.description" label="Descripción" outlined class="q-mt-md" 
          :rules="[val => !!val || 'La descripción es requerida']" />
        </q-card-section>

        <q-card-actions align="right">
          <q-btn flat label="Cancelar" color="negative" v-close-popup />
          <q-btn flat label="Guardar" color="positive" @click="guardarEdicion" />
        </q-card-actions>
      </q-card>
    </q-dialog>

    <!-- Modal Agregar Producto -->
<q-dialog v-model="modalAgregar">
  <q-card style="min-width: 400px">
    <q-card-section class="row items-center q-pb-none">
      <div class="text-h6">➕ Agregar Producto</div>
      <q-space />
      <q-btn icon="close" flat round dense v-close-popup />
    </q-card-section>

    <q-card-section>
      <q-input v-model="nuevoProducto.name" label="Nombre" outlined />
      <q-input v-model="nuevoProducto.price" type="number" label="Precio" outlined class="q-mt-md" />
      <q-input v-model="nuevoProducto.quantity" type="number" label="Cantidad" outlined class="q-mt-md" />
      <q-select v-model="nuevoProducto.category" :options="categories" label="Categoría" outlined class="q-mt-md" />
      <q-input v-model="nuevoProducto.description" label="Descripción" outlined class="q-mt-md" />
    </q-card-section>

    <q-card-actions align="right">
      <q-btn flat label="Cancelar" color="negative" v-close-popup />
      <q-btn flat label="Agregar" color="positive" @click="guardarNuevoProducto" />
    </q-card-actions>
  </q-card>
</q-dialog>
  </div>
</template>

<script setup>
import { ref,onMounted } from "vue";
import { getProducts, updateActive, updateProduct, addProduct } from "../services/productosService.js";
import { useQuasar } from "quasar";

const $q = useQuasar();
const rows = ref([]);
const modalEditar = ref(false);
const productoEditar = ref({});
const modalAgregar = ref(false);
const nuevoProducto = ref({
  name: "",
  price: null,
  quantity: null,
  category: "",
  description: ""
});

const categories=[
    'Electronics',
    'Clothing',
    'Home & Kitchen',
    'Sports & Outdoors',
    'Health & Personal Care',
    'Books',
    'Toys & Games',
    'Technology',
    'Cosmetics',
    'Services'
]

const columns = [
  { name: "name", label: "Nombre", field: "name", align: "left" },
  { name: "price", label: "Precio", field: "price", align: "center" },
  { name: "quantity", label: "Cantidad", field: "quantity", align: "center" },
  { name: "category", label: "Categoría", field: "category", align: "center" },
  { name: "description", label: "Descripción", field: "description", align: "left" },
  { name: "actions", label: "Acciones", align: "center" }
];

// Cargar productos

onMounted(async () => {
  await cargarProductos();
});

async function cargarProductos() {
  try {
    const data = await getProducts();
    rows.value = Array.isArray(data) ? data : data.products || [];
  } catch (err) {
    console.error("Error cargando productos:", err);
    $q.notify({ color: "red-5", message: "Error al cargar productos" });
  }
}

// Abrir modal con datos del producto
function abrirModal(producto) {
  productoEditar.value = { ...producto }; // copiar datos
  modalEditar.value = true;
}

// Guardar cambios en el producto
async function guardarEdicion() {
  try {
    await updateProduct(productoEditar.value._id, productoEditar.value);

    // actualizar tabla
    const index = rows.value.findIndex(p => p._id === productoEditar.value._id);
    if (index !== -1) {
      rows.value[index] = { ...productoEditar.value };
    }

    $q.notify({ type: "positive", message: "Producto actualizado correctamente" });
    modalEditar.value = false;
  } catch (err) {
    console.error("Error al actualizar producto:", err);
    $q.notify({ type: "negative", message: "Error al actualizar producto" });
  }
}

// Activar/Inactivar producto
async function toggleActivo(producto) {
  try {
    const nuevoEstado = !producto.active;
    await updateActive(producto._id, { active: nuevoEstado });

    producto.active = nuevoEstado; // solo cambiamos el estado en la tabla
    $q.notify({
      type: nuevoEstado ? "positive" : "warning",
      message: `Producto ${nuevoEstado ? "activado" : "inactivado"}`
    });
  } catch (error) {
    console.error("Error cambiando estado:", error);
    $q.notify({ type: "negative", message: "Error al cambiar estado del producto" });
  }
}

function crearProductos() {
  modalAgregar.value = true;
}

async function guardarNuevoProducto() {

  const productoNuevo={
    name: nuevoProducto.value.name,
    price: nuevoProducto.value.price,
    quantity: nuevoProducto.value.quantity,
    category: nuevoProducto.value.category,
    description: nuevoProducto.value.description
  }
  const datos=[productoNuevo]
  try {
    await addProduct(datos);
    $q.notify({ type: "positive", message: "Producto agregado correctamente" });
    modalAgregar.value = false;
    cargarProductos(); // Actualiza la tabla
    
    // Limpia el formulario
    nuevoProducto.value = {
      name: "",
      price: null,
      quantity: null,
      category: "",
      description: ""
    };
  } catch (err) {
    console.error("Error al agregar producto:", err);
    $q.notify({ type: "negative", message: "Error al agregar producto" });
  }
}
</script>
