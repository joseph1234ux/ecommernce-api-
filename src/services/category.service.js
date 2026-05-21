// src/services/category.service.js
const prisma = require('../config/db');
const slugify = require('../utils/slugify');

const createCategory = async (data) => {
  const slug = slugify(data.name);

  return prisma.category.create({
    data: {
      name: data.name,
      slug,
    },
  });
};

const getAllCategories = async () => {
  return prisma.category.findMany({
    orderBy: { createdAt: 'desc' },
  });
};

const getCategoryById = async (id) => {
  return prisma.category.findUnique({
    where: { id },
  });
};

const updateCategory = async (id, data) => {
  const updateData = { ...data };

  if (data.name) {
    updateData.slug = slugify(data.name);
  }

  return prisma.category.update({
    where: { id },
    data: updateData,
  });
};

const deleteCategory = async (id) => {
  return prisma.category.delete({
    where: { id },
  });
};

module.exports = {
  createCategory,
  getAllCategories,
  getCategoryById,
  updateCategory,
  deleteCategory,
};