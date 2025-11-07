const Product = require("../models/ProductModel");

const createProduct = (newProduct) => {
  return new Promise(async (resolve, reject) => {
    const { name, image, type, price, countInStock, rating, description } =
      newProduct;
    try {
      const checkProduct = await Product.findOne({ name });
      if (checkProduct !== null) {
        resolve({
          status: "OK",
          message: "Product Name already exists",
        });
      }

      const createdProduct = await Product.create({
        name,
        image,
        type,
        price,
        countInStock,
        rating,
        description,
      });
      if (createdProduct) {
        resolve({ status: "OK", message: "SUCCESS", data: createdProduct });
      }
    } catch (e) {
      reject(e);
    }
  });
};

const updateProduct = (id, data) => {
  return new Promise(async (resolve, reject) => {
    try {
      const checkProduct = await Product.findOne({ _id: id });
      console.log("checkProduct", checkProduct);

      if (checkProduct === null) {
        resolve({
          status: "OK",
          message: "Product is not defined",
        });
      }

      const updatedProduct = await Product.findByIdAndUpdate(id, data, {
        new: true,
      });
      console.log("updatedProduct", updatedProduct);

      resolve({ status: "OK", message: "SUCCESS", data: updatedProduct });
    } catch (e) {
      reject(e);
    }
  });
};

const getDetailProduct = (id) => {
  return new Promise(async (resolve, reject) => {
    try {
      const product = await Product.findOne({ _id: id });

      if (product === null) {
        resolve({
          status: "OK",
          message: "Product is not defined",
        });
      }

      resolve({ status: "OK", message: "Product Detail", data: product });
    } catch (e) {
      reject(e);
    }
  });
};

const deleteProduct = (id) => {
  return new Promise(async (resolve, reject) => {
    try {
      const checkProduct = await Product.findOne({ _id: id });

      if (checkProduct === null) {
        resolve({
          status: "OK",
          message: "Product is not defined",
        });
      }

      await Product.findByIdAndDelete(id);

      resolve({ status: "OK", message: "Delete Product Success" });
    } catch (e) {
      reject(e);
    }
  });
};

const getAllProduct = (limit = 8, page = 1, sort, filter) => {
  return new Promise(async (resolve, reject) => {
    try {
      const totalProduct = await Product.countDocuments();
      if (filter) {
        const allProductFilter = await Product.find({
          [filter[1]]: { $regex: filter[0] },
        })
          .skip(limit * (page - 1))
          .limit(limit);

        resolve({
          status: "OK",
          message: "All Produt Detail",
          currentPage: page,
          totalPage: Math.ceil(totalProduct / limit),
          totalProduct: totalProduct,
          data: allProductFilter,
        });
      }
      if (sort) {
        const objectSort = {};
        objectSort[sort[1]] = sort[0];

        const allProductSort = await Product.find()
          .skip(limit * (page - 1))
          .limit(limit)
          .sort(objectSort);

        resolve({
          status: "OK",
          message: "All Produt Detail",
          currentPage: page,
          totalPage: Math.ceil(totalProduct / limit),
          totalProduct: totalProduct,
          data: allProductSort,
        });
      }
      const allProduct = await Product.find()
        .skip(limit * (page - 1))
        .limit(limit);
      resolve({
        status: "OK",
        message: "All Produt Detail",
        currentPage: page,
        totalPage: Math.ceil(totalProduct / limit),
        totalProduct: totalProduct,
        data: allProduct,
      });
    } catch (e) {
      reject(e);
    }
  });
};

module.exports = {
  createProduct,
  updateProduct,
  getDetailProduct,
  deleteProduct,
  getAllProduct,
};
