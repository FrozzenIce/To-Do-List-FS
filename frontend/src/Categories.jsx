import { useState } from 'react';

import { useTasks } from './context/TaskContext';
import ConfirmDialog from './components/ConfirmDialog';

import './styles/Categories.css';

function Categories() {
    const {
        categories,
        loading,
        error,
        addCategory,
        editCategory,
        removeCategory,
    } = useTasks();

    const [newCategoryName, setNewCategoryName] = useState('');

    const [editingCategoryId, setEditingCategoryId] = useState(null);
    const [editingCategoryName, setEditingCategoryName] = useState('');

    const [submitting, setSubmitting] = useState(false);
    const [errorMessage, setErrorMessage] = useState('');
    const [successMessage, setSuccessMessage] = useState('');

    const [categoryToDelete, setCategoryToDelete] = useState(null);

    function isPermanentCategory(category) {
        return category.category_name.trim().toUpperCase() === 'NONE';
    }

    function clearMessages() {
        setErrorMessage('');
        setSuccessMessage('');
    }

    async function handleAddCategory(event) {
        event.preventDefault();

        const categoryName = newCategoryName.trim();

        if (!categoryName) {
            setErrorMessage('Please enter a category name.');
            return;
        }

        if (categoryName.toUpperCase() === 'NONE') {
            setErrorMessage('"NONE" is a reserved category name.');
            return;
        }

        clearMessages();
        setSubmitting(true);

        try {
            await addCategory(categoryName);

            setNewCategoryName('');
            setSuccessMessage('Category created successfully.');
        } catch (err) {
            setErrorMessage(
                err.message || 'Unable to create category.'
            );
        } finally {
            setSubmitting(false);
        }
    }

    function startEditing(category) {
        if (isPermanentCategory(category)) {
            return;
        }

        clearMessages();

        setEditingCategoryId(category.category_id);
        setEditingCategoryName(category.category_name);
    }

    function cancelEditing() {
        setEditingCategoryId(null);
        setEditingCategoryName('');
    }

    async function handleUpdateCategory(categoryId) {
        const categoryName = editingCategoryName.trim();

        if (!categoryName) {
            setErrorMessage('Category name cannot be empty.');
            return;
        }

        if (categoryName.toUpperCase() === 'NONE') {
            setErrorMessage('"NONE" is a reserved category name.');
            return;
        }

        clearMessages();
        setSubmitting(true);

        try {
            await editCategory(categoryId, categoryName);

            cancelEditing();
            setSuccessMessage('Category updated successfully.');
        } catch (err) {
            setErrorMessage(
                err.message || 'Unable to update category.'
            );
        } finally {
            setSubmitting(false);
        }
    }

    function openDeleteDialog(category) {
        if (isPermanentCategory(category)) {
            return;
        }

        clearMessages();
        setCategoryToDelete(category);
    }

    async function handleDeleteCategory() {
        if (!categoryToDelete || isPermanentCategory(categoryToDelete)) {
            return;
        }

        clearMessages();
        setSubmitting(true);

        try {
            await removeCategory(categoryToDelete.category_id);

            if (editingCategoryId === categoryToDelete.category_id) {
                cancelEditing();
            }

            setSuccessMessage('Category deleted successfully.');
            setCategoryToDelete(null);
        } catch (err) {
            setErrorMessage(
                err.message || 'Unable to delete category.'
            );
        } finally {
            setSubmitting(false);
        }
    }

    if (loading) {
        return (
            <div className="categories-loading">
                Loading categories...
            </div>
        );
    }

    if (error) {
        return (
            <div className="categories-error">
                <h2>Unable to load categories</h2>
                <p>{error}</p>
            </div>
        );
    }

    return (
        <div className="categories-page">
            <header className="categories-header">
                <div>
                    <h1>Categories</h1>
                    <p>Organize your tasks into categories.</p>
                </div>
            </header>

            <section className="category-create-section">
                <h2>Create Category</h2>

                <form
                    className="category-create-form"
                    onSubmit={handleAddCategory}
                >
                    <input
                        type="text"
                        value={newCategoryName}
                        onChange={(event) =>
                            setNewCategoryName(event.target.value)
                        }
                        placeholder="Enter category name..."
                        maxLength={100}
                        disabled={submitting}
                        required
                    />

                    <button
                        type="submit"
                        disabled={submitting || !newCategoryName.trim()}
                    >
                        {submitting ? 'Saving...' : 'Add Category'}
                    </button>
                </form>
            </section>

            {errorMessage && (
                <p className="categories-message error" role="alert">
                    {errorMessage}
                </p>
            )}

            {successMessage && (
                <p className="categories-message success" role="status">
                    {successMessage}
                </p>
            )}

            <section className="category-list-section">
                <div className="category-list-header">
                    <h2>Your Categories</h2>

                    <span>{categories.length} categories</span>
                </div>

                {categories.length === 0 ? (
                    <div className="categories-empty">
                        <h3>No categories found</h3>
                        <p>Create a category to organize your tasks.</p>
                    </div>
                ) : (
                    <div className="category-list">
                        {categories.map((category) => {
                            const isEditing =
                                editingCategoryId === category.category_id;

                            const isPermanent = isPermanentCategory(category);

                            return (
                                <article
                                    className="category-item"
                                    key={category.category_id}
                                >
                                    {isEditing ? (
                                        <div className="category-edit-form">
                                            <input
                                                type="text"
                                                value={editingCategoryName}
                                                onChange={(event) =>
                                                    setEditingCategoryName(
                                                        event.target.value
                                                    )
                                                }
                                                maxLength={100}
                                                disabled={submitting}
                                                autoFocus
                                            />

                                            <div className="category-actions">
                                                <button
                                                    type="button"
                                                    className="category-save-button"
                                                    onClick={() =>
                                                        handleUpdateCategory(
                                                            category.category_id
                                                        )
                                                    }
                                                    disabled={
                                                        submitting ||
                                                        !editingCategoryName.trim()
                                                    }
                                                >
                                                    Save
                                                </button>

                                                <button
                                                    type="button"
                                                    className="category-cancel-button"
                                                    onClick={cancelEditing}
                                                    disabled={submitting}
                                                >
                                                    Cancel
                                                </button>
                                            </div>
                                        </div>
                                    ) : (
                                        <>
                                            <div className="category-item-info">
                                                <h3>
                                                    {category.category_name}
                                                </h3>

                                                <span>
                                                    ID: {category.category_id}
                                                </span>
                                            </div>

                                            {!isPermanent && (
                                                <div className="category-actions">
                                                    <button
                                                        type="button"
                                                        className="category-edit-button"
                                                        onClick={() =>
                                                            startEditing(category)
                                                        }
                                                        disabled={submitting}
                                                    >
                                                        Edit
                                                    </button>

                                                    <button
                                                        type="button"
                                                        className="category-delete-button"
                                                        onClick={() =>
                                                            openDeleteDialog(category)
                                                        }
                                                        disabled={submitting}
                                                    >
                                                        Delete
                                                    </button>
                                                </div>
                                            )}
                                        </>
                                    )}
                                </article>
                            );
                        })}
                    </div>
                )}
            </section>

            <ConfirmDialog
                isOpen={Boolean(categoryToDelete)}
                title="Delete Category"
                message={
                    categoryToDelete
                        ? `Are you sure you want to delete "${categoryToDelete.category_name}"?`
                        : ''
                }
                confirmLabel="Delete Category"
                onConfirm={handleDeleteCategory}
                onCancel={() => setCategoryToDelete(null)}
                isLoading={submitting}
            />
        </div>
    );
}

export default Categories;