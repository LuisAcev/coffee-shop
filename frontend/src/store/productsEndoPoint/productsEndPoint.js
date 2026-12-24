import { createApi } from "@reduxjs/toolkit/query/react";
import { baseQuery } from "../baseQuery";

export const productsApi = createApi({
  reducerPath: "productsApi",
  baseQuery,
  tagTypes: ["Products"],
  endpoints: (builder) => ({
    // 1. Obtener lista de productos
    getProducts: builder.query({
      query: () => "/productos",
      providesTags: ["Products"],
    }),

    // 2. Buscar un producto por su ID
    getProductById: builder.query({
      query: (id) => `/productos/${id}`,
      providesTags: ["Products"],
    }),

    // 3. Crear un producto
    createProduct: builder.mutation({
      query: (product) => ({
        url: "/productos",
        method: "POST",
        body: product,
      }),
      invalidatesTags: ["Products"],
    }),

    // 4. Actualizar un producto
    updateProduct: builder.mutation({
      query: ({ id, ...product }) => ({
        url: `/productos/${id}`,
        method: "PUT",
        body: product,
      }),
      invalidatesTags: ["Products"],
    }),

    // 5. Borrar un producto
    deleteProduct: builder.mutation({
      query: (id) => ({
        url: `/productos/${id}`,
        method: "DELETE",
      }),
      invalidatesTags: ["Products"],
    }),
  }),
});

export const {
  useGetProductsQuery,
  useGetProductByIdQuery,
  useCreateProductMutation,
  useUpdateProductMutation,
  useDeleteProductMutation,
} = productsApi;
