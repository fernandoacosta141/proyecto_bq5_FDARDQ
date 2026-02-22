const express = require("express");
const router = express.Router();
const { getConnection } = require("../db");

/***********************************************************************
 * RUTA 1: GET /api/personajes - Obtener todos los personajes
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
                NIVEL_PODER AS "nivel_poder",
                DESCRIPCION AS "descripcion",
                AFILIACION AS "afiliacion"
            FROM PERSONAJES
            ORDER BY CATEGORIA, NOMBRE
        `);
        res.json(result.rows);
    } catch (e) {
        res.status(500).json({
            error: "Error listando personajes",
            details: e.message
        });
    } finally {
        if (conn) await conn.close();
    }
});

/***********************************************************************
 * RUTA 2: GET /api/personajes/categorias - Obtener categorías únicas
 ***********************************************************************/
router.get("/categorias", async (req, res) => {
    let conn;
    try {
        conn = await getConnection();
        const result = await conn.execute(`
            SELECT DISTINCT CATEGORIA AS "categoria"
            FROM PERSONAJES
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
 * RUTA 3: GET /api/personajes/categoria/:categoria - Filtrar por categoría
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
                NIVEL_PODER AS "nivel_poder",
                DESCRIPCION AS "descripcion",
                AFILIACION AS "afiliacion"
            FROM PERSONAJES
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
 * RUTA 4: GET /api/personajes/buscar/:nombre - Buscar por nombre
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
                NIVEL_PODER AS "nivel_poder",
                DESCRIPCION AS "descripcion",
                AFILIACION AS "afiliacion"
            FROM PERSONAJES
            WHERE UPPER(NOMBRE) LIKE UPPER(:nombre)
            ORDER BY NOMBRE
            `,
            { nombre: `%${nombre}%` }
        );
        res.json(result.rows);
    } catch (e) {
        res.status(500).json({
            error: "Error buscando personajes",
            details: e.message
        });
    } finally {
        if (conn) await conn.close();
    }
});

module.exports = router;