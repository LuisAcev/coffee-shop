import { Alert, Box } from "@mui/material";
import { DataGrid } from "@mui/x-data-grid";
import { enUS, esES } from "@mui/x-data-grid/locales";
import { useTranslation } from "react-i18next";
import { useGetProductsQuery } from "../store/productsEndoPoint/productsEndPoint";

const formatNumber = (value) => Number(value).toLocaleString("es-CO");

// "field" debe coincidir con el nombre que devuelve la API
const getColumns = (t) => [
  { field: "Id", headerName: t("products.id"), width: 60 },
  { field: "Name", headerName: t("products.name"), flex: 1, minWidth: 140 },
  { field: "Reference", headerName: t("products.reference"), width: 130 },
  {
    field: "Price",
    headerName: t("products.price"),
    type: "number",
    width: 105,
    valueFormatter: (value) => `$ ${formatNumber(value)}`,
  },
  {
    field: "Weight",
    headerName: t("products.weight"),
    type: "number",
    width: 115,
    valueFormatter: formatNumber,
  },
  {
    field: "Category",
    headerName: t("products.category"),
    flex: 1,
    minWidth: 120,
  },
  {
    field: "Stock",
    headerName: t("products.stock"),
    type: "number",
    width: 90,
  },
  {
    field: "CreatedAt",
    headerName: t("products.createdAt"),
    width: 180,
    // Se corta el texto para no perder un día por la zona horaria
    valueFormatter: (value) => value?.slice(0, 10),
  },
];

const headerStyles = {
  "& .MuiDataGrid-columnHeaderTitle": { fontSize: 16, fontWeight: 600 },
};

export const ProductTable = () => {
  const { t, i18n } = useTranslation();
  const { data = [], isLoading, error } = useGetProductsQuery();
  const columns = getColumns(t).map((column) => ({
    ...column,
    headerAlign: "center",
  }));
  const gridLocale = i18n.language === "es" ? esES : enUS;

  if (error) {
    return <Alert severity="error">{t("products.loadError")}</Alert>;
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
        sx={{ bgcolor: "background.paper", ...headerStyles }}
        localeText={gridLocale.components.MuiDataGrid.defaultProps.localeText}
      />
    </Box>
  );
};
