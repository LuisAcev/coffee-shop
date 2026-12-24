import { useState } from "react";
import { IconButton, Tooltip } from "@mui/material";
import DeleteIcon from "@mui/icons-material/Delete";
import { useTranslation } from "react-i18next";
import { useDeleteProductMutation } from "../store/productsEndoPoint/productsEndPoint";
import { ConfirmDialog } from "./ConfirmDialog";

export const DeleteButton = ({ product }) => {
  const { t } = useTranslation();
  const [open, setOpen] = useState(false);
  const [deleteProduct, { isLoading, error, reset }] = useDeleteProductMutation();

  const handleOpen = () => {
    reset(); // Limpia el error de un intento anterior
    setOpen(true);
  };

  const handleConfirm = async () => {
    const result = await deleteProduct(product.Id);
    if (!result.error) setOpen(false);
  };

  return (
    <>
      <Tooltip title={t("products.delete")}>
        <IconButton size="small" aria-label={t("products.delete")} onClick={handleOpen}>
          <DeleteIcon />
        </IconButton>
      </Tooltip>
      {/* Evita que la tabla reciba las teclas que se pulsan en el modal */}
      <span onKeyDown={(event) => event.stopPropagation()}>
        <ConfirmDialog
          open={open}
          title={t("products.delete")}
          message={t("products.deleteConfirm", { name: product.Name })}
          confirmLabel={t("products.delete")}
          color="error"
          loading={isLoading}
          error={
            error &&
            t(error.status === 409 ? "products.deleteHasSales" : "products.deleteError")
          }
          onConfirm={handleConfirm}
          onClose={() => setOpen(false)}
        />
      </span>
    </>
  );
};
