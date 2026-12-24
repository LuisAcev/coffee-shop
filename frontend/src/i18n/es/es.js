export default {
  common: {
    loading: "Cargando...",
    cancel: "Cancelar",
    save: "Guardar cambios",
  },

  // Opciones del menú lateral
  options: {
    changeLanguage: "Cambiar a inglés",
    repository: "Ver el código en GitHub",
  },

  // Login
  login: {
    username: "Usuario",
    password: "Contraseña",
    showPassword: "Mostrar contraseña",
    hidePassword: "Ocultar contraseña",
    submit: "Entrar",
    invalid: "Usuario o contraseña incorrectos",
    error: "No se pudo iniciar sesión. Intenta de nuevo",
    logout: "Salir",
  },

  // Menú lateral
  navigation: {
    products: "Productos",
    sales: "Ventas",
    openMenu: "Abrir menú",
    closeMenu: "Cerrar menú",
  },

  // Título de la barra superior según la sección
  titles: {
    products: "Inventario",
    sales: "Ventas",
  },

  // Tabla de productos
  products: {
    id: "ID",
    name: "Nombre",
    reference: "Referencia",
    price: "Precio",
    weight: "Peso (g)",
    category: "Categoría",
    stock: "Stock",
    createdAt: "Fecha de creación",
    loadError: "Error al cargar los productos",
    actions: "Acciones",
    add: "Agregar producto",
    added: "Producto agregado correctamente",
    addError: "No se pudo agregar el producto",
    edit: "Editar producto",
    editConfirm: "¿En verdad deseas editar el producto {{name}}?",
    editError: "No se pudo editar el producto",
    duplicateReference: "Ya existe otro producto con esa referencia",
    delete: "Borrar producto",
    deleteConfirm: "¿Quieres borrar el producto {{name}}?",
    deleteError: "No se pudo borrar el producto",
    deleteHasSales: "No se puede borrar: el producto tiene ventas registradas",
  },

  // Ventas
  sales: {
    price: "Valor",
    quantity: "Cantidad",
    accept: "Aceptar",
    added: "Venta registrada correctamente",
    outOfStock: "No es posible realizar la venta: el producto no tiene stock",
    notEnoughStock: "No es posible realizar la venta: solo hay {{stock}} en stock",
    addError: "No se pudo registrar la venta",
  },
};
