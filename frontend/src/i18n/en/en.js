export default {
  common: {
    loading: "Loading...",
    cancel: "Cancel",
    save: "Save changes",
  },

  // Side menu options
  options: {
    changeLanguage: "Switch to Spanish",
    repository: "View the code on GitHub",
  },

  // Login
  login: {
    username: "Username",
    password: "Password",
    showPassword: "Show password",
    hidePassword: "Hide password",
    submit: "Sign in",
    invalid: "Incorrect username or password",
    error: "Could not sign in. Please try again",
    logout: "Sign out",
  },

  // Side menu
  navigation: {
    products: "Products",
    sales: "Sales",
    openMenu: "Open menu",
    closeMenu: "Close menu",
  },

  // Top bar title for each section
  titles: {
    products: "Inventory",
    sales: "Sales",
  },

  // Products table
  products: {
    id: "ID",
    name: "Name",
    reference: "Reference",
    price: "Price",
    weight: "Weight (g)",
    category: "Category",
    stock: "Stock",
    createdAt: "Creation date",
    loadError: "Error loading products",
    actions: "Actions",
    add: "Add product",
    added: "Product added successfully",
    addError: "Could not add the product",
    edit: "Edit product",
    editConfirm: "Do you really want to edit the product {{name}}?",
    editError: "Could not edit the product",
    duplicateReference: "Another product already has that reference",
    delete: "Delete product",
    deleteConfirm: "Do you want to delete the product {{name}}?",
    deleteError: "Could not delete the product",
    deleteHasSales: "Cannot delete: the product has registered sales",
  },

  // Sales
  sales: {
    price: "Price",
    quantity: "Quantity",
    accept: "Accept",
    added: "Sale registered successfully",
    outOfStock: "The sale is not possible: the product is out of stock",
    notEnoughStock: "The sale is not possible: only {{stock}} in stock",
    addError: "Could not register the sale",
  },
};
