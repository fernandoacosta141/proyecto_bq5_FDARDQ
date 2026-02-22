const express = require("express");
const router = express.Router();
const { getConnection } = require("../db");

/***********************************************************************
 * RUTA 1: GET /api/lugares - Obtener todos los lugares
 ***********************************************************************/
router.get("/", async (req, res) => {
    let conn;
    try {
        conn = await getConnection();
        const result = await conn.execute(`
            SELECT
                ID AS "id",
                NOMBRE AS "nombre",
                IMAGEN AS "imagen",
                CATEGORIA AS "categoria",
                DESCRIPCION AS "descripcion",
                UBICACION AS "ubicacion"
            FROM LUGARES
            ORDER BY CATEGORIA, NOMBRE
        `);
        res.json(result.rows);
    } catch (e) {
        res.status(500).json({
            error: "Error listando lugares",
            details: e.message
        });
    } finally {
        if (conn) await conn.close();
    }
});

/***********************************************************************
 * RUTA 2: GET /api/lugares/categorias - Obtener categorías únicas
 ***********************************************************************/
router.get("/categorias", async (req, res) => {
    let conn;
    try {
        conn = await getConnection();
        const result = await conn.execute(`
            SELECT DISTINCT CATEGORIA AS "categoria"
            FROM LUGARES
            ORDER BY CATEGORIA
        `);
        res.json(result.rows.map(r => r.categoria));
    } catch (e) {
        res.status(500).json({
            error: "Error listando categorías",
            details: e.message
        });
    } finally {
        if (conn) await conn.close();
    }
});

/***********************************************************************
 * RUTA 3: GET /api/lugares/categoria/:categoria - Filtrar por categoría
 ***********************************************************************/
router.get("/categoria/:categoria", async (req, res) => {
    let conn;
    try {
        conn = await getConnection();
        const categoria = req.params.categoria;
        const result = await conn.execute(
            `
            SELECT
                ID AS "id",
                NOMBRE AS "nombre",
                IMAGEN AS "imagen",
                CATEGORIA AS "categoria",
                DESCRIPCION AS "descripcion",
                UBICACION AS "ubicacion"
            FROM LUGARES
            WHERE CATEGORIA = :categoria
            ORDER BY NOMBRE
            `,
            { categoria }
        );
        res.json(result.rows);
    } catch (e) {
        res.status(500).json({
            error: "Error filtrando por categoría",
            details: e.message
        });
    } finally {
        if (conn) await conn.close();
    }
});

/***********************************************************************
 * RUTA 4: GET /api/lugares/buscar/:nombre - Buscar por nombre
 ***********************************************************************/
router.get("/buscar/:nombre", async (req, res) => {
    let conn;
    try {
        conn = await getConnection();
        const nombre = req.params.nombre;
        const result = await conn.execute(
            `
            SELECT
                ID AS "id",
                NOMBRE AS "nombre",
                IMAGEN AS "imagen",
                CATEGORIA AS "categoria",
                DESCRIPCION AS "descripcion",
                UBICACION AS "ubicacion"
            FROM LUGARES
            WHERE UPPER(NOMBRE) LIKE UPPER(:nombre)
            ORDER BY NOMBRE
            `,
            { nombre: `%${nombre}%` }
        );
        res.json(result.rows);
    } catch (e) {
        res.status(500).json({
            error: "Error buscando lugares",
            details: e.message
        });
    } finally {
        if (conn) await conn.close();
    }
});

module.exports = router;