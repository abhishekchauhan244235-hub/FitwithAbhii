import Product from "../models/Product.js";
import { ApiError } from "../utils/ApiResponse.js";

export const listProducts = async (req, res, next) => {
  try {
    const filter = {};
    if (req.query.category) filter.category = String(req.query.category).toUpperCase();
    if (req.query.search?.trim()) filter.$text = { $search: String(req.query.search).trim() };
    const sortMap = {
      price_asc: { "variants.salePrice": 1 },
      price_desc: { "variants.salePrice": -1 },
      top_rated: { rating: -1, reviewCount: -1 },
    };
    let products = await Product.find(filter).sort(sortMap[req.query.sort] || { createdAt: -1 }).lean();
    if (req.query.onSale === "true") {
      products = products.filter((product) =>
        product.variants.some((variant) => variant.salePrice < variant.mrpPrice)
      );
    }
    return res.json({ success: true, count: products.length, products });
  } catch (error) {
    return next(error);
  }
};

export const getProduct = async (req, res, next) => {
  try {
    const product = await Product.findOne({ slug: req.params.slug }).lean();
    if (!product) throw new ApiError(404, "Product not found.");
    const recommendationCategories =
      product.category === "WHEY_PROTEIN" || product.category === "PLANT_PROTEIN"
        ? ["CREATINE", "ACCESSORIES"]
        : ["WHEY_PROTEIN", "PRE_WORKOUT"];
    const recommendations = await Product.find({
      _id: { $ne: product._id },
      category: { $in: recommendationCategories },
    })
      .limit(3)
      .select("slug name brand category rating saleTag imageUrl variants")
      .lean();
    return res.json({ success: true, product: { ...product, recommendations } });
  } catch (error) {
    return next(error);
  }
};
