import React, { useState } from "react";
import DashboardLayout from "../Components/layout/DashboardLayout";
import {
  FaUtensils,
  FaCar,
  FaShoppingBag,
  FaHome,
  FaFilm,
  FaMoneyBillWave,
  FaEdit,
  FaTrash,
  FaTag,
} from "react-icons/fa";

const INITIAL_CATEGORIES = [
  {
    id: 1,
    name: "Food & Dining",
    type: "Expense",
    limit: 10000,
    iconKey: "food",
  },
  {
    id: 2,
    name: "Transport",
    type: "Expense",
    limit: 5000,
    iconKey: "transport",
  },
  {
    id: 3,
    name: "Shopping",
    type: "Expense",
    limit: 8000,
    iconKey: "shopping",
  },
  {
    id: 4,
    name: "Housing",
    type: "Expense",
    limit: 20000,
    iconKey: "housing",
  },
  {
    id: 5,
    name: "Entertainment",
    type: "Expense",
    limit: 3000,
    iconKey: "entertainment",
  },
  {
    id: 6,
    name: "Salary",
    type: "Income",
    limit: 50000,
    iconKey: "salary",
  },
];

const ICON_MAP = {
  food: FaUtensils,
  transport: FaCar,
  shopping: FaShoppingBag,
  housing: FaHome,
  entertainment: FaFilm,
  salary: FaMoneyBillWave,
  default: FaTag,
};

const Category = () => {
  const [categories, setCategories] = useState(INITIAL_CATEGORIES);
  const [name, setName] = useState("");
  const [type, setType] = useState("Expense Category");
  const [limit, setLimit] = useState("");
  const [editingId, setEditingId] = useState(null);

  const resetForm = () => {
    setName("");
    setType("Expense Category");
    setLimit("");
    setEditingId(null);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const trimmedName = name.trim();
    if (!trimmedName) return;

    const parsedType = type === "Income Category" ? "Income" : "Expense";
    const parsedLimit = limit !== "" ? Number(limit) : null;

    if (editingId !== null) {
      setCategories((prev) =>
        prev.map((cat) =>
          cat.id === editingId
            ? {
                ...cat,
                name: trimmedName,
                type: parsedType,
                limit: parsedLimit,
              }
            : cat
        )
      );
    } else {
      const newCategory = {
        id: Date.now(),
        name: trimmedName,
        type: parsedType,
        limit: parsedLimit,
        iconKey: parsedType === "Income" ? "salary" : "default",
      };
      setCategories((prev) => [...prev, newCategory]);
    }

    resetForm();
  };

  const handleEdit = (category) => {
    setEditingId(category.id);
    setName(category.name);
    setType(
      category.type === "Income" ? "Income Category" : "Expense Category"
    );
    setLimit(category.limit !== null && category.limit !== undefined ? String(category.limit) : "");
  };

  const handleDelete = (id) => {
    setCategories((prev) => prev.filter((cat) => cat.id !== id));
    if (editingId === id) {
      resetForm();
    }
  };

  return (
    <DashboardLayout title="Categories">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left Column — Add New Category */}
        <div className="lg:col-span-4">
          <div className="bg-white rounded-2xl border border-gray-100 p-6 shadow-sm">
            <h2 className="text-base font-bold text-gray-900 mb-5">
              {editingId !== null ? "Edit Category" : "Add New Category"}
            </h2>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label
                  htmlFor="category-name"
                  className="text-xs font-medium text-gray-600 mb-2 block"
                >
                  Category Name
                </label>
                <input
                  id="category-name"
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Food / Transport / Bills"
                  required
                  className="w-full px-4 py-2.5 rounded-xl border border-gray-200 text-sm text-gray-800 focus:outline-none focus:border-[#5b3df5]"
                />
              </div>

              <div>
                <label
                  htmlFor="category-type"
                  className="text-xs font-medium text-gray-600 mb-2 block"
                >
                  Category Type
                </label>
                <select
                  id="category-type"
                  value={type}
                  onChange={(e) => setType(e.target.value)}
                  className="w-full px-4 py-2.5 rounded-xl border border-gray-200 text-sm text-gray-800 bg-white focus:outline-none focus:border-[#5b3df5]"
                >
                  <option value="Expense Category">Expense Category</option>
                  <option value="Income Category">Income Category</option>
                </select>
              </div>

              <div>
                <label
                  htmlFor="monthly-limit"
                  className="text-xs font-medium text-gray-600 mb-2 block"
                >
                  Monthly Limit (Optional)
                </label>
                <input
                  id="monthly-limit"
                  type="number"
                  min="0"
                  value={limit}
                  onChange={(e) => setLimit(e.target.value)}
                  placeholder="Enter monthly budget limit"
                  className="w-full px-4 py-2.5 rounded-xl border border-gray-200 text-sm text-gray-800 focus:outline-none focus:border-[#5b3df5]"
                />
              </div>

              <button
                type="submit"
                className="w-full py-3 bg-[#5b3df5] hover:bg-[#4a2ee0] text-white text-sm font-semibold rounded-xl transition cursor-pointer mt-2"
              >
                {editingId !== null ? "Update Category" : "Save Category"}
              </button>

              {editingId !== null && (
                <button
                  type="button"
                  onClick={resetForm}
                  className="w-full py-2.5 bg-gray-100 hover:bg-gray-200 text-gray-700 text-sm font-medium rounded-xl transition cursor-pointer"
                >
                  Cancel Edit
                </button>
              )}
            </form>
          </div>
        </div>

        {/* Right Column — Manage Categories */}
        <div className="lg:col-span-8">
          <div className="bg-white rounded-2xl border border-gray-100 p-6 shadow-sm">
            <div className="flex items-center justify-between mb-5">
              <h2 className="text-base font-bold text-gray-900">
                Manage Categories
              </h2>
              <span className="text-xs text-gray-400">
                {categories.length}{" "}
                {categories.length === 1 ? "Category" : "Categories"}
              </span>
            </div>

            {categories.length === 0 ? (
              <p className="text-sm text-gray-400 py-8 text-center">
                No categories added yet. Create one using the form on the left.
              </p>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {categories.map((category) => {
                  const IconComponent =
                    ICON_MAP[category.iconKey] || ICON_MAP.default;

                  return (
                    <div
                      key={category.id}
                      className="rounded-xl border border-gray-100 p-4 bg-white hover:border-gray-200 transition"
                    >
                      <div className="flex items-center justify-between mb-3">
                        <div className="w-9 h-9 rounded-lg bg-indigo-50 text-[#5b3df5] flex items-center justify-center">
                          <IconComponent className="text-sm" />
                        </div>

                        <div className="flex items-center gap-3">
                          <button
                            type="button"
                            onClick={() => handleEdit(category)}
                            aria-label={`Edit ${category.name}`}
                            className="text-gray-400 hover:text-gray-700 transition cursor-pointer"
                          >
                            <FaEdit className="text-sm" />
                          </button>
                          <button
                            type="button"
                            onClick={() => handleDelete(category.id)}
                            aria-label={`Delete ${category.name}`}
                            className="text-gray-400 hover:text-gray-700 transition cursor-pointer"
                          >
                            <FaTrash className="text-sm" />
                          </button>
                        </div>
                      </div>

                      <h3 className="text-sm font-bold text-gray-900 mb-1">
                        {category.name}
                      </h3>
                      <p className="text-xs text-gray-400">
                        Type: {category.type}
                      </p>
                      <p className="text-xs text-gray-400 mt-0.5">
                        Monthly Limit:{" "}
                        {category.limit !== null && category.limit !== undefined
                          ? `₹${Number(category.limit).toLocaleString("en-IN")}`
                          : "No limit"}
                      </p>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
};

export default Category;