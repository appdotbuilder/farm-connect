import { z } from 'zod';

// User schemas
export const userRoleEnum = z.enum(['farmer', 'consumer']);

export const userSchema = z.object({
  id: z.number(),
  email: z.string().email(),
  username: z.string(),
  display_name: z.string(),
  role: userRoleEnum,
  avatar_url: z.string().nullable(),
  bio: z.string().nullable(),
  location: z.string().nullable(),
  phone: z.string().nullable(),
  created_at: z.coerce.date(),
  updated_at: z.coerce.date()
});

export type User = z.infer<typeof userSchema>;

export const createUserInputSchema = z.object({
  email: z.string().email(),
  username: z.string().min(3).max(30),
  display_name: z.string().min(1).max(100),
  role: userRoleEnum,
  avatar_url: z.string().url().nullable(),
  bio: z.string().max(500).nullable(),
  location: z.string().max(200).nullable(),
  phone: z.string().max(20).nullable()
});

export type CreateUserInput = z.infer<typeof createUserInputSchema>;

// Post schemas
export const postSchema = z.object({
  id: z.number(),
  user_id: z.number(),
  content: z.string(),
  image_urls: z.array(z.string()).nullable(),
  likes_count: z.number().int(),
  comments_count: z.number().int(),
  created_at: z.coerce.date(),
  updated_at: z.coerce.date()
});

export type Post = z.infer<typeof postSchema>;

export const createPostInputSchema = z.object({
  user_id: z.number(),
  content: z.string().min(1).max(2000),
  image_urls: z.array(z.string().url()).nullable()
});

export type CreatePostInput = z.infer<typeof createPostInputSchema>;

// Comment schemas
export const commentSchema = z.object({
  id: z.number(),
  post_id: z.number(),
  user_id: z.number(),
  content: z.string(),
  created_at: z.coerce.date(),
  updated_at: z.coerce.date()
});

export type Comment = z.infer<typeof commentSchema>;

export const createCommentInputSchema = z.object({
  post_id: z.number(),
  user_id: z.number(),
  content: z.string().min(1).max(1000)
});

export type CreateCommentInput = z.infer<typeof createCommentInputSchema>;

// Like schemas
export const likeSchema = z.object({
  id: z.number(),
  post_id: z.number(),
  user_id: z.number(),
  created_at: z.coerce.date()
});

export type Like = z.infer<typeof likeSchema>;

export const createLikeInputSchema = z.object({
  post_id: z.number(),
  user_id: z.number()
});

export type CreateLikeInput = z.infer<typeof createLikeInputSchema>;

// Parent Company schemas
export const parentCompanySchema = z.object({
  id: z.number(),
  name: z.string(),
  description: z.string().nullable(),
  website: z.string().nullable(),
  headquarters: z.string().nullable(),
  founded_year: z.number().int().nullable(),
  created_at: z.coerce.date(),
  updated_at: z.coerce.date()
});

export type ParentCompany = z.infer<typeof parentCompanySchema>;

export const createParentCompanyInputSchema = z.object({
  name: z.string().min(1).max(200),
  description: z.string().max(2000).nullable(),
  website: z.string().url().nullable(),
  headquarters: z.string().max(200).nullable(),
  founded_year: z.number().int().min(1800).max(new Date().getFullYear()).nullable()
});

export type CreateParentCompanyInput = z.infer<typeof createParentCompanyInputSchema>;

// Brand schemas
export const brandSchema = z.object({
  id: z.number(),
  parent_company_id: z.number(),
  name: z.string(),
  description: z.string().nullable(),
  logo_url: z.string().nullable(),
  created_at: z.coerce.date(),
  updated_at: z.coerce.date()
});

export type Brand = z.infer<typeof brandSchema>;

export const createBrandInputSchema = z.object({
  parent_company_id: z.number(),
  name: z.string().min(1).max(200),
  description: z.string().max(2000).nullable(),
  logo_url: z.string().url().nullable()
});

export type CreateBrandInput = z.infer<typeof createBrandInputSchema>;

// Ingredient schemas
export const ingredientFlagEnum = z.enum(['health_concern', 'allergen', 'medication_interaction']);

export const ingredientSchema = z.object({
  id: z.number(),
  name: z.string(),
  description: z.string().nullable(),
  flags: z.array(ingredientFlagEnum),
  created_at: z.coerce.date(),
  updated_at: z.coerce.date()
});

export type Ingredient = z.infer<typeof ingredientSchema>;

export const createIngredientInputSchema = z.object({
  name: z.string().min(1).max(200),
  description: z.string().max(1000).nullable(),
  flags: z.array(ingredientFlagEnum)
});

export type CreateIngredientInput = z.infer<typeof createIngredientInputSchema>;

// Food Product schemas
export const foodProductSchema = z.object({
  id: z.number(),
  brand_id: z.number(),
  name: z.string(),
  description: z.string().nullable(),
  barcode: z.string().nullable(),
  image_url: z.string().nullable(),
  nutrition_facts: z.record(z.union([z.string(), z.number()])).nullable(),
  created_at: z.coerce.date(),
  updated_at: z.coerce.date()
});

export type FoodProduct = z.infer<typeof foodProductSchema>;

export const createFoodProductInputSchema = z.object({
  brand_id: z.number(),
  name: z.string().min(1).max(200),
  description: z.string().max(2000).nullable(),
  barcode: z.string().max(50).nullable(),
  image_url: z.string().url().nullable(),
  nutrition_facts: z.record(z.union([z.string(), z.number()])).nullable(),
  ingredient_ids: z.array(z.number())
});

export type CreateFoodProductInput = z.infer<typeof createFoodProductInputSchema>;

// Farmer Storefront schemas
export const farmerStorefrontSchema = z.object({
  id: z.number(),
  farmer_id: z.number(),
  storefront_name: z.string(),
  description: z.string().nullable(),
  logo_url: z.string().nullable(),
  banner_url: z.string().nullable(),
  is_active: z.boolean(),
  created_at: z.coerce.date(),
  updated_at: z.coerce.date()
});

export type FarmerStorefront = z.infer<typeof farmerStorefrontSchema>;

export const createFarmerStorefrontInputSchema = z.object({
  farmer_id: z.number(),
  storefront_name: z.string().min(1).max(200),
  description: z.string().max(2000).nullable(),
  logo_url: z.string().url().nullable(),
  banner_url: z.string().url().nullable()
});

export type CreateFarmerStorefrontInput = z.infer<typeof createFarmerStorefrontInputSchema>;

// Farm Product schemas
export const farmProductCategoryEnum = z.enum([
  'vegetables', 'fruits', 'herbs', 'grains', 'dairy', 'meat', 'eggs', 'honey', 'preserves', 'other'
]);

export const farmProductSchema = z.object({
  id: z.number(),
  storefront_id: z.number(),
  name: z.string(),
  description: z.string().nullable(),
  category: farmProductCategoryEnum,
  price: z.number(),
  unit: z.string(),
  stock_quantity: z.number().int(),
  image_urls: z.array(z.string()).nullable(),
  is_organic: z.boolean(),
  harvest_date: z.coerce.date().nullable(),
  is_available: z.boolean(),
  created_at: z.coerce.date(),
  updated_at: z.coerce.date()
});

export type FarmProduct = z.infer<typeof farmProductSchema>;

export const createFarmProductInputSchema = z.object({
  storefront_id: z.number(),
  name: z.string().min(1).max(200),
  description: z.string().max(2000).nullable(),
  category: farmProductCategoryEnum,
  price: z.number().positive(),
  unit: z.string().min(1).max(50),
  stock_quantity: z.number().int().nonnegative(),
  image_urls: z.array(z.string().url()).nullable(),
  is_organic: z.boolean(),
  harvest_date: z.coerce.date().nullable()
});

export type CreateFarmProductInput = z.infer<typeof createFarmProductInputSchema>;

// Shopping Cart schemas
export const cartItemSchema = z.object({
  id: z.number(),
  user_id: z.number(),
  farm_product_id: z.number(),
  quantity: z.number().int(),
  created_at: z.coerce.date(),
  updated_at: z.coerce.date()
});

export type CartItem = z.infer<typeof cartItemSchema>;

export const addToCartInputSchema = z.object({
  user_id: z.number(),
  farm_product_id: z.number(),
  quantity: z.number().int().positive()
});

export type AddToCartInput = z.infer<typeof addToCartInputSchema>;

export const updateCartItemInputSchema = z.object({
  cart_item_id: z.number(),
  quantity: z.number().int().positive()
});

export type UpdateCartItemInput = z.infer<typeof updateCartItemInputSchema>;

// Order schemas
export const orderStatusEnum = z.enum(['pending', 'confirmed', 'preparing', 'ready', 'delivered', 'cancelled']);

export const orderSchema = z.object({
  id: z.number(),
  user_id: z.number(),
  storefront_id: z.number(),
  total_amount: z.number(),
  status: orderStatusEnum,
  delivery_address: z.string(),
  delivery_notes: z.string().nullable(),
  payment_status: z.enum(['pending', 'paid', 'failed']),
  created_at: z.coerce.date(),
  updated_at: z.coerce.date()
});

export type Order = z.infer<typeof orderSchema>;

export const createOrderInputSchema = z.object({
  user_id: z.number(),
  storefront_id: z.number(),
  cart_item_ids: z.array(z.number()),
  delivery_address: z.string().min(1).max(500),
  delivery_notes: z.string().max(500).nullable()
});

export type CreateOrderInput = z.infer<typeof createOrderInputSchema>;

// Order Item schemas
export const orderItemSchema = z.object({
  id: z.number(),
  order_id: z.number(),
  farm_product_id: z.number(),
  quantity: z.number().int(),
  unit_price: z.number(),
  total_price: z.number(),
  created_at: z.coerce.date()
});

export type OrderItem = z.infer<typeof orderItemSchema>;