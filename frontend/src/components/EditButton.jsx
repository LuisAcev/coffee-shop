import { useState } from "react";
import {
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  IconButton,
  Tooltip,
} from "@mui/material";
import EditSquareIcon from "@mui/icons-material/EditSquare";
import { useTranslation } from "react-i18next";
import { useUpdateProductMutation } from "../store/productsEndoPoint/productsEndPoint";
import { ConfirmDialog } from "./ConfirmDialog";
import { ProductFields } from "./ProductFields";
import { fields, toForm, toProduct } from "./productForm";

export const EditButton = ({ product }) => {
  const { t } = useTranslation();
  const [open, setOpen] = useState(false);
  const [confirmOpen, setConfirmOpen] = useState(false);
  const [initial, setInitial] = useState(() => toForm(product));
  const [form, setForm] = useState(initial);
  const [updateProduct, { isLoading, error, reset }] = useUpdateProductMutation();

  const hasChanges = fields.some(({ name }) => form[name] !== initial[name]);

  const handleOpen = () => {
    const values = toForm(product);
    setInitial(values);
    setForm(values);
    setOpen(true);
  };

  const handleChange = ({ target }) =>
    setForm({ ...form, [target.name]: target.value });

  // El navegador valida los campos antes de llegar aquí
  const handleSubmit = (event) => {
    event.preventDefault();
    reset(); // Limpia el error de un intento anterior
    setConfirmOpen(true);
  };

  const handleConfirm = async () => {
    const result = await updateProduct({ id: product.Id, ...toProduct(form) });

    if (!result.error) {
      setConfirmOpen(false);
      setOpen(false);
    }
  };

  return (
    <>
      <Tooltip title={t("products.edit")}>
        <IconButton
          size="small"
          color="primary"
          aria-label={t("products.edit")}
          onClick={handleOpen}
        >
          <EditSquareIcon />
        </IconButton>
      </Tooltip>
      {/* Evita que la tabla reciba las teclas que se pulsan en el modal */}
      <span onKeyDown={(event) => event.stopPropagation()}>
        <Dialog open={open} onClose={() => setOpen(false)} maxWidth="sm" fullWidth>
          <form onSubmit={handleSubmit}>
            <DialogTitle>{t("products.edit")}</DialogTitle>
            <DialogContent>
              <ProductFields id={product.Id} form={form} onChange={handleChange} />
            </DialogContent>
            <DialogActions>
              <Button color="inherit" onClick={() => setOpen(false)}>
                {t("common.cancel")}
              </Button>
              <Button type="submit" variant="contained" disabled={!hasChanges}>
                {t("common.save")}
              </Button>
            </DialogActions>
          </form>
        </Dialog>
        <ConfirmDialog
          open={confirmOpen}
          title={t("products.edit")}
          message={t("products.editConfirm", { name: initial.name })}
          confirmLabel={t("products.edit")}
          loading={isLoading}
          error={
            error &&
            t(error.status === 409 ? "products.duplicateReference" : "products.editError")
          }
          onConfirm={handleConfirm}
          onClose={() => setConfirmOpen(false)}
        />
      </span>
    </>
  );
};
