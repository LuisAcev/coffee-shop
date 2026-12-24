-- Restaura la copia de seguridad en un servidor donde aún no existe bocatos_db
RESTORE DATABASE bocatos_db
FROM DISK = '/var/opt/mssql/data/bocatos_db.bak';
GO
