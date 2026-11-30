const Category = require('../models/Category');

function isNoneCategory(category) {
    return category?.category_name?.trim().toUpperCase() === 'NONE';
}

/**
 * Create category.
 */
exports.createCategory = async (req, res, next) => {
    try {
        const userId = req.user.user_id;
        const { categoryName } = req.body;

        if (typeof categoryName !== 'string' || !categoryName.trim()) {
            const error = new Error('Category name is required.');
            error.status = 400;
            return next(error);
        }

        const normalizedName = categoryName.trim();

        if (normalizedName.toUpperCase() === 'NONE') {
            const error = new Error('"NONE" is a reserved category name.');
            error.status = 400;
            return next(error);
        }

        const existingCategoryName = await Category.getCategoryByName(
            normalizedName,
            userId
        );

        if (existingCategoryName.length > 0) {
            const error = new Error('Category with name already exists.');
            error.status = 409;
            return next(error);
        }

        const result = await Category.createCategory(normalizedName, userId);

        res.json({
            success: true,
            message: 'Category created',
            categoryId: result.insertId
        });
    } catch (err) {
        next(err);
    }
};

/**
 * Delete category.
 */
exports.deleteCategory = async (req, res, next) => {
    try {
        const userId = req.user.user_id;
        const categoryId = req.category.category_id;

        if (isNoneCategory(req.category)) {
            const error = new Error('The NONE category is permanent and cannot be deleted.');
            error.status = 403;
            return next(error);
        }

        const result = await Category.deleteCategory(categoryId, userId);

        res.json({
            success: true,
            message: 'Category deleted'
        });
    } catch (err) {
        next(err);
    }
};

/**
 * Update category.
 */
exports.updateCategory = async (req, res, next) => {
    try {
        const userId = req.user.user_id;
        const categoryId = req.category.category_id;
        const { categoryName } = req.body;

        if (isNoneCategory(req.category)) {
            const error = new Error('The NONE category is permanent and cannot be edited.');
            error.status = 403;
            return next(error);
        }

        if (typeof categoryName !== 'string' || !categoryName.trim()) {
            const error = new Error('Category name is required.');
            error.status = 400;
            return next(error);
        }

        const normalizedName = categoryName.trim();

        if (normalizedName.toUpperCase() === 'NONE') {
            const error = new Error('"NONE" is a reserved category name.');
            error.status = 400;
            return next(error);
        }

        const existingCategoryName = await Category.getCategoryByName(
            normalizedName,
            userId
        );

        if (
            existingCategoryName.length > 0 &&
            existingCategoryName[0].category_id !== categoryId
        ) {
            const error = new Error('Category with name already exists.');
            error.status = 409;
            return next(error);
        }

        const result = await Category.updateCategory(
            categoryId,
            userId,
            normalizedName
        );

        if (result.affectedRows === 0) {
            const error = new Error('Category could not be updated.');
            error.status = 404;
            return next(error);
        }

        res.json({
            success: true,
            message: 'Category updated'
        });
    } catch (err) {
        next(err);
    }
};

/**
 * Get all categories.
 */
exports.getAllCategories = async (req, res, next) => {
    try {
        const userId = req.user.user_id;
        const categories = await Category.getAllCategories(userId);

        res.json({
            success: true,
            categories
        });
    } catch (err) {
        next(err);
    }
};

/**
 * Get category by ID.
 */
exports.getCategoryById = async (req, res, next) => {
    try {
        res.json({
            success: true,
            category: req.category
        });
    } catch (err) {
        next(err);
    }
};