import { Alert, Box } from "@mui/material";
import { DataGrid } from "@mui/x-data-grid";
import { esES } from "@mui/x-data-grid/locales";
import { useGetProductsQuery } from "../store/productsEndoPoint/productsEndPoint";

const formatNumber = (value) => Number(value).toLocaleString("es-CO");

// "field" debe coincidir con el nombre que devuelve la API
const columns = [
  { field: "Id", headerName: "ID", width: 70 },
  { field: "Name", headerName: "Nombre", flex: 1, minWidth: 140 },
  { field: "Reference", headerName: "Referencia", width: 130 },
  {
    field: "Price",
    headerName: "Precio",
    type: "number",
    width: 120,
    valueFormatter: (value) => `$ ${formatNumber(value)}`,
  },
  {
    field: "Weight",
    headerName: "Peso (g)",
    type: "number",
    width: 110,
    valueFormatter: formatNumber,
  },
  { field: "Category", headerName: "Categoría", flex: 1, minWidth: 130 },
  { field: "Stock", headerName: "Stock", type: "number", width: 100 },
  {
    field: "CreatedAt",
    headerName: "Fecha de creación",
    width: 160,
    // Se corta el texto para no perder un día por la zona horaria
    valueFormatter: (value) => value?.slice(0, 10),
  },
];

export const ProductTable = () => {
  const { data = [], isLoading, error } = useGetProductsQuery();

  if (error) {
    return <Alert severity="error">Error al cargar los productos</Alert>;
  }

  return (
    <Box sx={{ width: "100%" }}>
      <DataGrid
        rows={data}
        columns={columns}
        getRowId={(row) => row.Id}
        loading={isLoading}
        initialState={{ pagination: { paginationModel: { pageSize: 10 } } }}
        pageSizeOptions={[10, 25, 50]}
        disableRowSelectionOnClick
        localeText={esES.components.MuiDataGrid.defaultProps.localeText}
      />
    </Box>
  );
};
