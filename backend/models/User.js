const db = require("../config/db");

const USERS_COLUMNS = `
    user_id, username, email
`;

const AUTH_USERS_COLUMNS = `
    user_id, username, email, password
`;

/**
 * Create a new user.
 *
 * @param {Object} user - User information.
 * @param {Object} connection - Optional database connection for transactions.
 * @returns {Promise<Object>} The database insert result.
 */
const createUser = async (user, connection = db) => {
    const sql = `
        INSERT INTO users (username, email, password)
        VALUES (?, ?, ?)
    `;

    const [result] = await connection.query(sql, [
        user.username,
        user.email,
        user.password,
    ]);

    return result;
};

/**
 * Find a user by username or email.
 *
 * @param {string} identifier - Username or email.
 * @param {boolean} includePassword - Whether to include the password hash.
 * @returns {Promise<Array>} Matching user records.
 */
const findByEmailOrUsername = async (
    identifier,
    includePassword = false
) => {
    const columns = includePassword
        ? AUTH_USERS_COLUMNS
        : USERS_COLUMNS;

    const sql = `
        SELECT ${columns}
        FROM users
        WHERE username = ? OR email = ?
    `;

    const [rows] = await db.query(sql, [
        identifier,
        identifier,
    ]);

    return rows;
};

/**
 * Find a user by user ID.
 *
 * @param {number} id - User ID.
 * @param {boolean} includePassword - Whether to include the password hash.
 * @returns {Promise<Array>} Matching user records.
 */
const findUserById = async (id, includePassword = false) => {
    const columns = includePassword
        ? AUTH_USERS_COLUMNS
        : USERS_COLUMNS;

    const sql = `
        SELECT ${columns}
        FROM users
        WHERE user_id = ?
    `;

    const [rows] = await db.query(sql, [id]);

    return rows;
};

/**
 * Update user information.
 *
 * @param {number} id - User ID.
 * @param {Object} updates - Fields to update.
 * @returns {Promise<Object>} The database update result.
 */
const updateUser = async (id, updates) => {
    const ALLOWED_UPDATE_FIELDS = {
        username: "username",
        email: "email",
        password: "password",
    };

    const entries = Object.entries(updates).filter(
        ([key, value]) =>
            ALLOWED_UPDATE_FIELDS[key] && value !== undefined
    );

    if (entries.length === 0) {
        throw new Error("No valid fields provided for update");
    }

    const setClause = entries
        .map(([key]) => `${ALLOWED_UPDATE_FIELDS[key]} = ?`)
        .join(", ");

    const values = entries.map(([, value]) => value);

    const sql = `
        UPDATE users
        SET ${setClause}
        WHERE user_id = ?
    `;

    const [result] = await db.query(sql, [
        ...values,
        id,
    ]);

    return result;
};

/**
 * Delete a user and all associated data.
 *
 * Deletes tasks first, then categories, then the user.
 * All operations run inside one transaction.
 *
 * @param {number} id - User ID.
 * @returns {Promise<Object>} The user deletion result.
 */
const deleteUser = async (id) => {
    const connection = await db.getConnection();

    try {
        await connection.beginTransaction();

        // Delete all tasks owned by this user.
        await connection.query(
            `
                DELETE FROM tasks
                WHERE user_id = ?
            `,
            [id]
        );

        // Delete all categories owned by this user.
        await connection.query(
            `
                DELETE FROM categories
                WHERE user_id = ?
            `,
            [id]
        );

        // Finally, delete the user.
        const [result] = await connection.query(
            `
                DELETE FROM users
                WHERE user_id = ?
            `,
            [id]
        );

        if (result.affectedRows === 0) {
            throw new Error("User not found");
        }

        await connection.commit();

        return result;
    } catch (error) {
        await connection.rollback();
        throw error;
    } finally {
        connection.release();
    }
};

module.exports = {
    createUser,
    findByEmailOrUsername,
    findUserById,
    updateUser,
    deleteUser,
};