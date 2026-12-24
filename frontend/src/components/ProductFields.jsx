import { Table, TableBody, TableCell, TableRow, TextField } from "@mui/material";
import { useTranslation } from "react-i18next";
import { fields } from "./productForm";

// Tabla con los campos del producto. El ID solo se muestra al editar
export const ProductFields = ({ id, form, onChange }) => {
  const { t } = useTranslation();

  return (
    <Table size="small">
      <TableBody>
        {id && (
          <TableRow>
            <TableCell component="th">{t("products.id")}</TableCell>
            <TableCell>{id}</TableCell>
          </TableRow>
        )}
        {fields.map(({ name, type, rules }) => (
          <TableRow key={name}>
            <TableCell component="th">{t(`products.${name}`)}</TableCell>
            <TableCell>
              <TextField
                name={name}
                type={type}
                value={form[name]}
                onChange={onChange}
                size="small"
                fullWidth
                required
                slotProps={{
                  htmlInput: { ...rules, "aria-label": t(`products.${name}`) },
                }}
              />
            </TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  );
};
