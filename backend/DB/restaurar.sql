-- Restaura la copia de seguridad.
-- ATENCIÓN: si bocatos_db ya existe, reemplaza todos sus datos
IF DB_ID('bocatos_db') IS NOT NULL
    ALTER DATABASE bocatos_db SET SINGLE_USER WITH ROLLBACK IMMEDIATE;
GO

RESTORE DATABASE bocatos_db
FROM DISK = '/var/opt/mssql/data/bocatos_db.bak'
WITH REPLACE;
GO

ALTER DATABASE bocatos_db SET MULTI_USER;
GO
