import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

const URL_BASE = import.meta.env.VITE_API_URL_BASE;

export const productsApi = createApi({
  reducerPath: "productsApi",
  baseQuery: fetchBaseQuery({ baseUrl: URL_BASE }),
  endpoints: (builder) => ({
    // ✅ 1. Obtener lista de productos
    getProducts: builder.query({
      query: () => "/productos",
    }),

    // ✅ 2. Buscar un producto por su ID
    getProductsById: builder.query({
      query: (folder) => `/stats/${folder}`,
      transformResponse: (data, meta, folder) => ({
        folder,
        folderDisplay: slugToTitle(folder),
        hasAccess: true,
        ...data.stats,
      }),
    }),

    // // ✅ 3.Actualizar un producto
    uploadProducts: builder.mutation({
      query: ({ clientFolder, formData }) => ({
        url: `/upload/${clientFolder}`,
        method: "POST",
        body: formData,
      }),
      invalidatesTags: ["Invoices"],
    }),

    // // ✅ 4. Borrar un producto
    deleteProducts: builder.mutation({
      query: (id) => ({
        url: `/delete/${id}`,
        method: "DELETE",
      }),
      invalidatesTags: ["Invoices"],
    }),
  }),
  tagTypes: ["Invoices"],
});

export const { useGetProductsQuery } = productsApi;
