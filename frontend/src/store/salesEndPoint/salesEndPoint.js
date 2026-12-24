import { productsApi } from "../productsEndoPoint/productsEndPoint";

// Se agregan a productsApi para que una venta actualice también el stock
const salesApi = productsApi
  .enhanceEndpoints({ addTagTypes: ["Sales"] })
  .injectEndpoints({
    endpoints: (builder) => ({
      // 1. Obtener lista de ventas
      getSales: builder.query({
        query: () => "/ventas",
        providesTags: ["Sales", "Products"],
      }),

      // 2. Registrar una venta: { productId, quantity }
      createSale: builder.mutation({
        query: (sale) => ({
          url: "/ventas",
          method: "POST",
          body: sale,
        }),
        invalidatesTags: ["Sales", "Products"],
      }),
    }),
  });

export const { useGetSalesQuery, useCreateSaleMutation } = salesApi;
