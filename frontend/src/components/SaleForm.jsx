import { useState } from "react";
import {
  Alert,
  Box,
  Button,
  MenuItem,
  Paper,
  Snackbar,
  Table,
  TableBody,
  TableCell,
  TableRow,
  TextField,
} from "@mui/material";
import { useTranslation } from "react-i18next";
import { useGetProductsQuery } from "../store/productsEndoPoint/productsEndPoint";
import { useCreateSaleMutation } from "../store/salesEndPoint/salesEndPoint";
import { Loading } from "./Loading";

const emptySale = { productId: "", quantity: "" };

const getErrorKey = ({ status, data }) => {
  if (status !== 409) return "sales.addError";
  return data.stock > 0 ? "sales.notEnoughStock" : "sales.outOfStock";
};

export const SaleForm = () => {
  const { t } = useTranslation();
  const { data: products = [], isLoading, error: loadError } = useGetProductsQuery();
  const [createSale, { isLoading: isSaving, error, reset }] = useCreateSaleMutation();
  const [form, setForm] = useState(emptySale);
  const [created, setCreated] = useState(false);

  const product = products.find(({ Id }) => Id === form.productId);

  const handleChange = ({ target }) => {
    reset(); // Quita el error de un intento anterior
    setForm({ ...form, [target.name]: target.value });
  };

  const handleCancel = () => {
    reset();
    setForm(emptySale);
  };

  // El navegador valida los campos; el backend comprueba el stock
  const handleSubmit = async (event) => {
    event.preventDefault();
    const result = await createSale({
      productId: form.productId,
      quantity: Number(form.quantity),
    });

    if (!result.error) {
      setForm(emptySale);
      setCreated(true);
    }
  };

  if (isLoading) return <Loading />;

  if (loadError) {
    return <Alert severity="error">{t("products.loadError")}</Alert>;
  }

  const rows = [
    {
      name: "productId",
      label: t("products.name"),
      props: {
        select: true,
        required: true,
        value: form.productId,
        onChange: handleChange,
        children: products.map(({ Id, Name }) => (
          <MenuItem key={Id} value={Id}>
            {Name}
          </MenuItem>
        )),
      },
    },
    {
      name: "reference",
      label: t("products.reference"),
      props: { value: product?.Reference ?? "" },
      input: { readOnly: true },
    },
    {
      name: "price",
      label: t("sales.price"),
      props: { value: product ? `$ ${product.Price.toLocaleString("es-CO")}` : "" },
      input: { readOnly: true },
    },
    {
      name: "quantity",
      label: t("sales.quantity"),
      props: {
        type: "number",
        required: true,
        value: form.quantity,
        onChange: handleChange,
      },
      input: { min: 1, max: 2147483647, step: 1 },
    },
  ];

  return (
    <>
      <Paper
        component="form"
        onSubmit={handleSubmit}
        sx={{ maxWidth: 600, mx: "auto", p: 3 }}
      >
        <Table size="small">
          <TableBody>
            {rows.map(({ name, label, props, input }) => (
              <TableRow key={name}>
                <TableCell component="th">{label}</TableCell>
                <TableCell sx={{ width: "65%" }}>
                  <TextField
                    name={name}
                    size="small"
                    fullWidth
                    slotProps={{
                      htmlInput: { ...input, "aria-label": label },
                    }}
                    {...props}
                  />
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>

        {error && (
          <Alert severity="error" sx={{ mt: 2 }}>
            {t(getErrorKey(error), { stock: error.data?.stock })}
          </Alert>
        )}

        <Box sx={{ display: "flex", justifyContent: "flex-end", gap: 1, mt: 3 }}>
          <Button color="inherit" onClick={handleCancel}>
            {t("common.cancel")}
          </Button>
          <Button type="submit" variant="contained" disabled={isSaving}>
            {t("sales.accept")}
          </Button>
        </Box>
      </Paper>

      <Snackbar open={created} autoHideDuration={4000} onClose={() => setCreated(false)}>
        <Alert severity="success" variant="filled" onClose={() => setCreated(false)}>
          {t("sales.added")}
        </Alert>
      </Snackbar>
    </>
  );
};
