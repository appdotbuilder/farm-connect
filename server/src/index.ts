import { initTRPC } from '@trpc/server';
import { createHTTPServer } from '@trpc/server/adapters/standalone';
import 'dotenv/config';
import cors from 'cors';
import superjson from 'superjson';
import { z } from 'zod';

// Import schemas
import {
  createUserInputSchema,
  createPostInputSchema,
  createCommentInputSchema,
  createLikeInputSchema,
  createParentCompanyInputSchema,
  createBrandInputSchema,
  createIngredientInputSchema,
  createFoodProductInputSchema,
  createFarmerStorefrontInputSchema,
  createFarmProductInputSchema,
  addToCartInputSchema,
  updateCartItemInputSchema,
  createOrderInputSchema,
  userRoleEnum,
  farmProductCategoryEnum,
  orderStatusEnum
} from './schema';

// Import handlers
import { createUser } from './handlers/create_user';
import { getUsers, getUserById, getUsersByRole } from './handlers/get_users';
import { createPost } from './handlers/create_post';
import { getPosts, getPostById, getPostsByUserId } from './handlers/get_posts';
import { createComment } from './handlers/create_comment';
import { getCommentsByPostId } from './handlers/get_comments';
import { toggleLike } from './handlers/toggle_like';
import { createParentCompany } from './handlers/create_parent_company';
import { getParentCompanies, getParentCompanyById } from './handlers/get_parent_companies';
import { createBrand } from './handlers/create_brand';
import { getBrands, getBrandById, getBrandsByParentCompanyId } from './handlers/get_brands';
import { createIngredient } from './handlers/create_ingredient';
import { getIngredients, getIngredientById, getIngredientsByFlags } from './handlers/get_ingredients';
import { createFoodProduct } from './handlers/create_food_product';
import { getFoodProducts, getFoodProductById, getFoodProductsByBrandId, searchFoodProducts } from './handlers/get_food_products';
import { createFarmerStorefront } from './handlers/create_farmer_storefront';
import { getFarmerStorefronts, getFarmerStorefrontById, getFarmerStorefrontsByFarmerId } from './handlers/get_farmer_storefronts';
import { createFarmProduct } from './handlers/create_farm_product';
import { getFarmProducts, getFarmProductById, getFarmProductsByStorefrontId, getFarmProductsByCategory, searchFarmProducts } from './handlers/get_farm_products';
import { addToCart, updateCartItem, removeFromCart, getCartItems, clearCart } from './handlers/manage_cart';
import { createOrder } from './handlers/create_order';
import { getOrders, getOrderById, getOrdersByUserId, getOrdersByStorefrontId, updateOrderStatus } from './handlers/get_orders';

const t = initTRPC.create({
  transformer: superjson,
});

const publicProcedure = t.procedure;
const router = t.router;

const appRouter = router({
  // Health check
  healthcheck: publicProcedure.query(() => {
    return { status: 'ok', timestamp: new Date().toISOString() };
  }),

  // User management
  createUser: publicProcedure
    .input(createUserInputSchema)
    .mutation(({ input }) => createUser(input)),
  
  getUsers: publicProcedure
    .query(() => getUsers()),
  
  getUserById: publicProcedure
    .input(z.object({ userId: z.number() }))
    .query(({ input }) => getUserById(input.userId)),
  
  getUsersByRole: publicProcedure
    .input(z.object({ role: userRoleEnum }))
    .query(({ input }) => getUsersByRole(input.role)),

  // Social Media - Posts
  createPost: publicProcedure
    .input(createPostInputSchema)
    .mutation(({ input }) => createPost(input)),
  
  getPosts: publicProcedure
    .query(() => getPosts()),
  
  getPostById: publicProcedure
    .input(z.object({ postId: z.number() }))
    .query(({ input }) => getPostById(input.postId)),
  
  getPostsByUserId: publicProcedure
    .input(z.object({ userId: z.number() }))
    .query(({ input }) => getPostsByUserId(input.userId)),

  // Social Media - Comments
  createComment: publicProcedure
    .input(createCommentInputSchema)
    .mutation(({ input }) => createComment(input)),
  
  getCommentsByPostId: publicProcedure
    .input(z.object({ postId: z.number() }))
    .query(({ input }) => getCommentsByPostId(input.postId)),

  // Social Media - Likes
  toggleLike: publicProcedure
    .input(createLikeInputSchema)
    .mutation(({ input }) => toggleLike(input)),

  // Food Catalog - Parent Companies
  createParentCompany: publicProcedure
    .input(createParentCompanyInputSchema)
    .mutation(({ input }) => createParentCompany(input)),
  
  getParentCompanies: publicProcedure
    .query(() => getParentCompanies()),
  
  getParentCompanyById: publicProcedure
    .input(z.object({ companyId: z.number() }))
    .query(({ input }) => getParentCompanyById(input.companyId)),

  // Food Catalog - Brands
  createBrand: publicProcedure
    .input(createBrandInputSchema)
    .mutation(({ input }) => createBrand(input)),
  
  getBrands: publicProcedure
    .query(() => getBrands()),
  
  getBrandById: publicProcedure
    .input(z.object({ brandId: z.number() }))
    .query(({ input }) => getBrandById(input.brandId)),
  
  getBrandsByParentCompanyId: publicProcedure
    .input(z.object({ parentCompanyId: z.number() }))
    .query(({ input }) => getBrandsByParentCompanyId(input.parentCompanyId)),

  // Food Catalog - Ingredients
  createIngredient: publicProcedure
    .input(createIngredientInputSchema)
    .mutation(({ input }) => createIngredient(input)),
  
  getIngredients: publicProcedure
    .query(() => getIngredients()),
  
  getIngredientById: publicProcedure
    .input(z.object({ ingredientId: z.number() }))
    .query(({ input }) => getIngredientById(input.ingredientId)),
  
  getIngredientsByFlags: publicProcedure
    .input(z.object({ flags: z.array(z.string()) }))
    .query(({ input }) => getIngredientsByFlags(input.flags)),

  // Food Catalog - Food Products
  createFoodProduct: publicProcedure
    .input(createFoodProductInputSchema)
    .mutation(({ input }) => createFoodProduct(input)),
  
  getFoodProducts: publicProcedure
    .query(() => getFoodProducts()),
  
  getFoodProductById: publicProcedure
    .input(z.object({ productId: z.number() }))
    .query(({ input }) => getFoodProductById(input.productId)),
  
  getFoodProductsByBrandId: publicProcedure
    .input(z.object({ brandId: z.number() }))
    .query(({ input }) => getFoodProductsByBrandId(input.brandId)),
  
  searchFoodProducts: publicProcedure
    .input(z.object({ query: z.string() }))
    .query(({ input }) => searchFoodProducts(input.query)),

  // Farmer E-commerce - Storefronts
  createFarmerStorefront: publicProcedure
    .input(createFarmerStorefrontInputSchema)
    .mutation(({ input }) => createFarmerStorefront(input)),
  
  getFarmerStorefronts: publicProcedure
    .query(() => getFarmerStorefronts()),
  
  getFarmerStorefrontById: publicProcedure
    .input(z.object({ storefrontId: z.number() }))
    .query(({ input }) => getFarmerStorefrontById(input.storefrontId)),
  
  getFarmerStorefrontsByFarmerId: publicProcedure
    .input(z.object({ farmerId: z.number() }))
    .query(({ input }) => getFarmerStorefrontsByFarmerId(input.farmerId)),

  // Farmer E-commerce - Farm Products
  createFarmProduct: publicProcedure
    .input(createFarmProductInputSchema)
    .mutation(({ input }) => createFarmProduct(input)),
  
  getFarmProducts: publicProcedure
    .query(() => getFarmProducts()),
  
  getFarmProductById: publicProcedure
    .input(z.object({ productId: z.number() }))
    .query(({ input }) => getFarmProductById(input.productId)),
  
  getFarmProductsByStorefrontId: publicProcedure
    .input(z.object({ storefrontId: z.number() }))
    .query(({ input }) => getFarmProductsByStorefrontId(input.storefrontId)),
  
  getFarmProductsByCategory: publicProcedure
    .input(z.object({ category: farmProductCategoryEnum }))
    .query(({ input }) => getFarmProductsByCategory(input.category)),
  
  searchFarmProducts: publicProcedure
    .input(z.object({ query: z.string(), location: z.string().optional() }))
    .query(({ input }) => searchFarmProducts(input.query, input.location)),

  // Shopping Cart Management
  addToCart: publicProcedure
    .input(addToCartInputSchema)
    .mutation(({ input }) => addToCart(input)),
  
  updateCartItem: publicProcedure
    .input(updateCartItemInputSchema)
    .mutation(({ input }) => updateCartItem(input)),
  
  removeFromCart: publicProcedure
    .input(z.object({ cartItemId: z.number() }))
    .mutation(({ input }) => removeFromCart(input.cartItemId)),
  
  getCartItems: publicProcedure
    .input(z.object({ userId: z.number() }))
    .query(({ input }) => getCartItems(input.userId)),
  
  clearCart: publicProcedure
    .input(z.object({ userId: z.number() }))
    .mutation(({ input }) => clearCart(input.userId)),

  // Order Management
  createOrder: publicProcedure
    .input(createOrderInputSchema)
    .mutation(({ input }) => createOrder(input)),
  
  getOrders: publicProcedure
    .query(() => getOrders()),
  
  getOrderById: publicProcedure
    .input(z.object({ orderId: z.number() }))
    .query(({ input }) => getOrderById(input.orderId)),
  
  getOrdersByUserId: publicProcedure
    .input(z.object({ userId: z.number() }))
    .query(({ input }) => getOrdersByUserId(input.userId)),
  
  getOrdersByStorefrontId: publicProcedure
    .input(z.object({ storefrontId: z.number() }))
    .query(({ input }) => getOrdersByStorefrontId(input.storefrontId)),
  
  updateOrderStatus: publicProcedure
    .input(z.object({ orderId: z.number(), status: orderStatusEnum }))
    .mutation(({ input }) => updateOrderStatus(input.orderId, input.status)),
});

export type AppRouter = typeof appRouter;

async function start() {
  const port = process.env['SERVER_PORT'] || 2022;
  const server = createHTTPServer({
    middleware: (req, res, next) => {
      cors()(req, res, next);
    },
    router: appRouter,
    createContext() {
      return {};
    },
  });
  server.listen(port);
  console.log(`TRPC server listening at port: ${port}`);
}

start();