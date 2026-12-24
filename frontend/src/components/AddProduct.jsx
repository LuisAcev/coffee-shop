import { useState } from "react";
import {
  Alert,
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  Snackbar,
} from "@mui/material";
import AddIcon from "@mui/icons-material/Add";
import { useTranslation } from "react-i18next";
import { useCreateProductMutation } from "../store/productsEndoPoint/productsEndPoint";
import { ProductFields } from "./ProductFields";
import { emptyForm, toProduct } from "./productForm";

export const AddProduct = () => {
  const { t } = useTranslation();
  const [open, setOpen] = useState(false);
  const [created, setCreated] = useState(false);
  const [form, setForm] = useState(emptyForm);
  const [createProduct, { isLoading, error, reset }] = useCreateProductMutation();

  const handleOpen = () => {
    reset(); // Limpia el error de un intento anterior
    setForm(emptyForm());
    setOpen(true);
  };

  const handleChange = ({ target }) =>
    setForm({ ...form, [target.name]: target.value });

  // El navegador valida los campos antes de llegar aquí
  const handleSubmit = async (event) => {
    event.preventDefault();
    const result = await createProduct(toProduct(form));

    if (!result.error) {
      setOpen(false);
      setCreated(true);
    }
  };

  return (
    <>
      <Button variant="contained" startIcon={<AddIcon />} onClick={handleOpen}>
        {t("products.add")}
      </Button>

      <Dialog open={open} onClose={() => setOpen(false)} maxWidth="sm" fullWidth>
        <form onSubmit={handleSubmit}>
          <DialogTitle>{t("products.add")}</DialogTitle>
          <DialogContent>
            <ProductFields form={form} onChange={handleChange} />
            {error && (
              <Alert severity="error" sx={{ mt: 2 }}>
                {t(
                  error.status === 409
                    ? "products.duplicateReference"
                    : "products.addError",
                )}
              </Alert>
            )}
          </DialogContent>
          <DialogActions>
            <Button color="inherit" onClick={() => setOpen(false)}>
              {t("common.cancel")}
            </Button>
            <Button type="submit" variant="contained" disabled={isLoading}>
              {t("products.add")}
            </Button>
          </DialogActions>
        </form>
      </Dialog>

      <Snackbar open={created} autoHideDuration={4000} onClose={() => setCreated(false)}>
        <Alert severity="success" variant="filled" onClose={() => setCreated(false)}>
          {t("products.added")}
        </Alert>
      </Snackbar>
    </>
  );
};
