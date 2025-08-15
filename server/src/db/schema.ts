import { 
  serial, 
  text, 
  pgTable, 
  timestamp, 
  numeric, 
  integer, 
  boolean,
  pgEnum,
  jsonb,
  date,
  uniqueIndex
} from 'drizzle-orm/pg-core';
import { relations } from 'drizzle-orm';

// Enums
export const userRoleEnum = pgEnum('user_role', ['farmer', 'consumer']);
export const ingredientFlagEnum = pgEnum('ingredient_flag', ['health_concern', 'allergen', 'medication_interaction']);
export const farmProductCategoryEnum = pgEnum('farm_product_category', [
  'vegetables', 'fruits', 'herbs', 'grains', 'dairy', 'meat', 'eggs', 'honey', 'preserves', 'other'
]);
export const orderStatusEnum = pgEnum('order_status', ['pending', 'confirmed', 'preparing', 'ready', 'delivered', 'cancelled']);
export const paymentStatusEnum = pgEnum('payment_status', ['pending', 'paid', 'failed']);

// Users table
export const usersTable = pgTable('users', {
  id: serial('id').primaryKey(),
  email: text('email').notNull().unique(),
  username: text('username').notNull().unique(),
  display_name: text('display_name').notNull(),
  role: userRoleEnum('role').notNull(),
  avatar_url: text('avatar_url'),
  bio: text('bio'),
  location: text('location'),
  phone: text('phone'),
  created_at: timestamp('created_at').defaultNow().notNull(),
  updated_at: timestamp('updated_at').defaultNow().notNull()
});

// Posts table
export const postsTable = pgTable('posts', {
  id: serial('id').primaryKey(),
  user_id: integer('user_id').notNull().references(() => usersTable.id, { onDelete: 'cascade' }),
  content: text('content').notNull(),
  image_urls: jsonb('image_urls'), // Array of strings
  likes_count: integer('likes_count').default(0).notNull(),
  comments_count: integer('comments_count').default(0).notNull(),
  created_at: timestamp('created_at').defaultNow().notNull(),
  updated_at: timestamp('updated_at').defaultNow().notNull()
});

// Comments table
export const commentsTable = pgTable('comments', {
  id: serial('id').primaryKey(),
  post_id: integer('post_id').notNull().references(() => postsTable.id, { onDelete: 'cascade' }),
  user_id: integer('user_id').notNull().references(() => usersTable.id, { onDelete: 'cascade' }),
  content: text('content').notNull(),
  created_at: timestamp('created_at').defaultNow().notNull(),
  updated_at: timestamp('updated_at').defaultNow().notNull()
});

// Likes table
export const likesTable = pgTable('likes', {
  id: serial('id').primaryKey(),
  post_id: integer('post_id').notNull().references(() => postsTable.id, { onDelete: 'cascade' }),
  user_id: integer('user_id').notNull().references(() => usersTable.id, { onDelete: 'cascade' }),
  created_at: timestamp('created_at').defaultNow().notNull()
}, (table) => ({
  uniqueUserPostLike: uniqueIndex('unique_user_post_like').on(table.user_id, table.post_id)
}));

// Parent Companies table
export const parentCompaniesTable = pgTable('parent_companies', {
  id: serial('id').primaryKey(),
  name: text('name').notNull(),
  description: text('description'),
  website: text('website'),
  headquarters: text('headquarters'),
  founded_year: integer('founded_year'),
  created_at: timestamp('created_at').defaultNow().notNull(),
  updated_at: timestamp('updated_at').defaultNow().notNull()
});

// Brands table
export const brandsTable = pgTable('brands', {
  id: serial('id').primaryKey(),
  parent_company_id: integer('parent_company_id').notNull().references(() => parentCompaniesTable.id, { onDelete: 'cascade' }),
  name: text('name').notNull(),
  description: text('description'),
  logo_url: text('logo_url'),
  created_at: timestamp('created_at').defaultNow().notNull(),
  updated_at: timestamp('updated_at').defaultNow().notNull()
});

// Ingredients table
export const ingredientsTable = pgTable('ingredients', {
  id: serial('id').primaryKey(),
  name: text('name').notNull().unique(),
  description: text('description'),
  flags: jsonb('flags').notNull(), // Array of ingredient flags
  created_at: timestamp('created_at').defaultNow().notNull(),
  updated_at: timestamp('updated_at').defaultNow().notNull()
});

// Food Products table
export const foodProductsTable = pgTable('food_products', {
  id: serial('id').primaryKey(),
  brand_id: integer('brand_id').notNull().references(() => brandsTable.id, { onDelete: 'cascade' }),
  name: text('name').notNull(),
  description: text('description'),
  barcode: text('barcode'),
  image_url: text('image_url'),
  nutrition_facts: jsonb('nutrition_facts'), // Key-value pairs for nutrition information
  created_at: timestamp('created_at').defaultNow().notNull(),
  updated_at: timestamp('updated_at').defaultNow().notNull()
});

// Food Product Ingredients junction table
export const foodProductIngredientsTable = pgTable('food_product_ingredients', {
  id: serial('id').primaryKey(),
  food_product_id: integer('food_product_id').notNull().references(() => foodProductsTable.id, { onDelete: 'cascade' }),
  ingredient_id: integer('ingredient_id').notNull().references(() => ingredientsTable.id, { onDelete: 'cascade' }),
  created_at: timestamp('created_at').defaultNow().notNull()
}, (table) => ({
  uniqueProductIngredient: uniqueIndex('unique_product_ingredient').on(table.food_product_id, table.ingredient_id)
}));

// Farmer Storefronts table
export const farmerStorefrontsTable = pgTable('farmer_storefronts', {
  id: serial('id').primaryKey(),
  farmer_id: integer('farmer_id').notNull().references(() => usersTable.id, { onDelete: 'cascade' }),
  storefront_name: text('storefront_name').notNull(),
  description: text('description'),
  logo_url: text('logo_url'),
  banner_url: text('banner_url'),
  is_active: boolean('is_active').default(true).notNull(),
  created_at: timestamp('created_at').defaultNow().notNull(),
  updated_at: timestamp('updated_at').defaultNow().notNull()
});

// Farm Products table
export const farmProductsTable = pgTable('farm_products', {
  id: serial('id').primaryKey(),
  storefront_id: integer('storefront_id').notNull().references(() => farmerStorefrontsTable.id, { onDelete: 'cascade' }),
  name: text('name').notNull(),
  description: text('description'),
  category: farmProductCategoryEnum('category').notNull(),
  price: numeric('price', { precision: 10, scale: 2 }).notNull(),
  unit: text('unit').notNull(), // e.g., 'lb', 'kg', 'dozen', 'bunch'
  stock_quantity: integer('stock_quantity').notNull(),
  image_urls: jsonb('image_urls'), // Array of strings
  is_organic: boolean('is_organic').default(false).notNull(),
  harvest_date: date('harvest_date'),
  is_available: boolean('is_available').default(true).notNull(),
  created_at: timestamp('created_at').defaultNow().notNull(),
  updated_at: timestamp('updated_at').defaultNow().notNull()
});

// Shopping Cart Items table
export const cartItemsTable = pgTable('cart_items', {
  id: serial('id').primaryKey(),
  user_id: integer('user_id').notNull().references(() => usersTable.id, { onDelete: 'cascade' }),
  farm_product_id: integer('farm_product_id').notNull().references(() => farmProductsTable.id, { onDelete: 'cascade' }),
  quantity: integer('quantity').notNull(),
  created_at: timestamp('created_at').defaultNow().notNull(),
  updated_at: timestamp('updated_at').defaultNow().notNull()
}, (table) => ({
  uniqueUserProduct: uniqueIndex('unique_user_product_cart').on(table.user_id, table.farm_product_id)
}));

// Orders table
export const ordersTable = pgTable('orders', {
  id: serial('id').primaryKey(),
  user_id: integer('user_id').notNull().references(() => usersTable.id, { onDelete: 'cascade' }),
  storefront_id: integer('storefront_id').notNull().references(() => farmerStorefrontsTable.id, { onDelete: 'cascade' }),
  total_amount: numeric('total_amount', { precision: 10, scale: 2 }).notNull(),
  status: orderStatusEnum('status').default('pending').notNull(),
  delivery_address: text('delivery_address').notNull(),
  delivery_notes: text('delivery_notes'),
  payment_status: paymentStatusEnum('payment_status').default('pending').notNull(),
  created_at: timestamp('created_at').defaultNow().notNull(),
  updated_at: timestamp('updated_at').defaultNow().notNull()
});

// Order Items table
export const orderItemsTable = pgTable('order_items', {
  id: serial('id').primaryKey(),
  order_id: integer('order_id').notNull().references(() => ordersTable.id, { onDelete: 'cascade' }),
  farm_product_id: integer('farm_product_id').notNull().references(() => farmProductsTable.id, { onDelete: 'restrict' }),
  quantity: integer('quantity').notNull(),
  unit_price: numeric('unit_price', { precision: 10, scale: 2 }).notNull(),
  total_price: numeric('total_price', { precision: 10, scale: 2 }).notNull(),
  created_at: timestamp('created_at').defaultNow().notNull()
});

// Relations
export const usersRelations = relations(usersTable, ({ many }) => ({
  posts: many(postsTable),
  comments: many(commentsTable),
  likes: many(likesTable),
  storefronts: many(farmerStorefrontsTable),
  cartItems: many(cartItemsTable),
  orders: many(ordersTable)
}));

export const postsRelations = relations(postsTable, ({ one, many }) => ({
  user: one(usersTable, { fields: [postsTable.user_id], references: [usersTable.id] }),
  comments: many(commentsTable),
  likes: many(likesTable)
}));

export const commentsRelations = relations(commentsTable, ({ one }) => ({
  post: one(postsTable, { fields: [commentsTable.post_id], references: [postsTable.id] }),
  user: one(usersTable, { fields: [commentsTable.user_id], references: [usersTable.id] })
}));

export const likesRelations = relations(likesTable, ({ one }) => ({
  post: one(postsTable, { fields: [likesTable.post_id], references: [postsTable.id] }),
  user: one(usersTable, { fields: [likesTable.user_id], references: [usersTable.id] })
}));

export const parentCompaniesRelations = relations(parentCompaniesTable, ({ many }) => ({
  brands: many(brandsTable)
}));

export const brandsRelations = relations(brandsTable, ({ one, many }) => ({
  parentCompany: one(parentCompaniesTable, { fields: [brandsTable.parent_company_id], references: [parentCompaniesTable.id] }),
  foodProducts: many(foodProductsTable)
}));

export const ingredientsRelations = relations(ingredientsTable, ({ many }) => ({
  foodProductIngredients: many(foodProductIngredientsTable)
}));

export const foodProductsRelations = relations(foodProductsTable, ({ one, many }) => ({
  brand: one(brandsTable, { fields: [foodProductsTable.brand_id], references: [brandsTable.id] }),
  foodProductIngredients: many(foodProductIngredientsTable)
}));

export const foodProductIngredientsRelations = relations(foodProductIngredientsTable, ({ one }) => ({
  foodProduct: one(foodProductsTable, { fields: [foodProductIngredientsTable.food_product_id], references: [foodProductsTable.id] }),
  ingredient: one(ingredientsTable, { fields: [foodProductIngredientsTable.ingredient_id], references: [ingredientsTable.id] })
}));

export const farmerStorefrontsRelations = relations(farmerStorefrontsTable, ({ one, many }) => ({
  farmer: one(usersTable, { fields: [farmerStorefrontsTable.farmer_id], references: [usersTable.id] }),
  farmProducts: many(farmProductsTable),
  orders: many(ordersTable)
}));

export const farmProductsRelations = relations(farmProductsTable, ({ one, many }) => ({
  storefront: one(farmerStorefrontsTable, { fields: [farmProductsTable.storefront_id], references: [farmerStorefrontsTable.id] }),
  cartItems: many(cartItemsTable),
  orderItems: many(orderItemsTable)
}));

export const cartItemsRelations = relations(cartItemsTable, ({ one }) => ({
  user: one(usersTable, { fields: [cartItemsTable.user_id], references: [usersTable.id] }),
  farmProduct: one(farmProductsTable, { fields: [cartItemsTable.farm_product_id], references: [farmProductsTable.id] })
}));

export const ordersRelations = relations(ordersTable, ({ one, many }) => ({
  user: one(usersTable, { fields: [ordersTable.user_id], references: [usersTable.id] }),
  storefront: one(farmerStorefrontsTable, { fields: [ordersTable.storefront_id], references: [farmerStorefrontsTable.id] }),
  orderItems: many(orderItemsTable)
}));

export const orderItemsRelations = relations(orderItemsTable, ({ one }) => ({
  order: one(ordersTable, { fields: [orderItemsTable.order_id], references: [ordersTable.id] }),
  farmProduct: one(farmProductsTable, { fields: [orderItemsTable.farm_product_id], references: [farmProductsTable.id] })
}));

// Export all tables for use in other files
export const tables = {
  users: usersTable,
  posts: postsTable,
  comments: commentsTable,
  likes: likesTable,
  parentCompanies: parentCompaniesTable,
  brands: brandsTable,
  ingredients: ingredientsTable,
  foodProducts: foodProductsTable,
  foodProductIngredients: foodProductIngredientsTable,
  farmerStorefronts: farmerStorefrontsTable,
  farmProducts: farmProductsTable,
  cartItems: cartItemsTable,
  orders: ordersTable,
  orderItems: orderItemsTable
};