const db = require("../config/db");

/**
 * Finds all categories belonging to a user.
 *
 * @param {number} userId - User ID.
 * @returns {Promise<Array>} An array of categories.
 */
const getAllCategories = async (userId) => {
    const sql = `
        SELECT category_id, category_name
        FROM categories
        WHERE user_id = ?
    `;

    const [rows] = await db.query(sql, [userId]);
    return rows;
};

/**
 * Finds a category by ID.
 *
 * @param {number} id - Category ID.
 * @param {number} userId - User ID.
 * @returns {Promise<Array>} Matching category records.
 */
const getCategoryById = async (id, userId) => {
    const sql = `
        SELECT category_id, category_name
        FROM categories
        WHERE category_id = ? AND user_id = ?
    `;

    const [rows] = await db.query(sql, [id, userId]);
    return rows;
};

/**
 * Finds a category by name.
 *
 * @param {string} categoryName - Category name.
 * @param {number} userId - User ID.
 * @returns {Promise<Array>} Matching category records.
 */
const getCategoryByName = async (categoryName, userId) => {
    const sql = `
        SELECT category_id, category_name
        FROM categories
        WHERE category_name = ? AND user_id = ?
    `;

    const [rows] = await db.query(sql, [categoryName, userId]);
    return rows;
};

/**
 * Creates a new category.
 *
 * @param {string} categoryName - New category name.
 * @param {number} userId - User ID.
 * @returns {Promise<Object>} The creation result.
 */
const createCategory = async (categoryName, userId) => {
    const sql = `
        INSERT INTO categories (category_name, user_id)
        VALUES (?, ?)
    `;

    const [result] = await db.query(sql, [categoryName, userId]);
    return result;
};

/**
 * Create the default "NONE" category.
 *
 * @param {number} userId - User ID.
 * @param {Object} connection - Optional database connection for transactions.
 * @returns {Promise<Object>} The creation result.
 */
const createNoneCategory = async (userId, connection = db) => {
    const sql = `
        INSERT INTO categories (category_name, user_id)
        VALUES ('NONE', ?)
    `;

    const [result] = await connection.query(sql, [userId]);
    return result;
};

/**
 * Deletes a category, excluding the permanent NONE category.
 *
 * @param {number} id - Category ID.
 * @param {number} userId - User ID.
 * @returns {Promise<Object>} The delete result.
 */
const deleteCategory = async (id, userId) => {
    const sql = `
        DELETE FROM categories
        WHERE category_id = ?
            AND user_id = ?
            AND UPPER(TRIM(category_name)) <> 'NONE'
    `;

    const [result] = await db.query(sql, [id, userId]);
    return result;
};

/**
 * Updates a category, excluding the permanent NONE category.
 *
 * @param {number} id - Category ID.
 * @param {number} userId - User ID.
 * @param {string} categoryName - New category name.
 * @returns {Promise<Object>} The update result.
 */
const updateCategory = async (id, userId, categoryName) => {
    const sql = `
        UPDATE categories
        SET category_name = ?
        WHERE category_id = ?
            AND user_id = ?
            AND UPPER(TRIM(category_name)) <> 'NONE'
    `;

    const [result] = await db.query(sql, [categoryName, id, userId]);
    return result;
};

module.exports = {
    getAllCategories,
    getCategoryById,
    getCategoryByName,
    createCategory,
    createNoneCategory,
    deleteCategory,
    updateCategory
};