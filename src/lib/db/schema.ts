import {
  pgTable,
  text,
  timestamp,
  uuid,
  integer,
  jsonb,
  real,
  customType,
  primaryKey,
} from "drizzle-orm/pg-core";

// Custom pgvector type
const vector = customType<{ data: number[]; driverParam: string }>({
  dataType() {
    return "vector(1536)";
  },
  toDriver(value: number[]): string {
    return `[${value.join(",")}]`;
  },
  fromDriver(value: unknown): number[] {
    const str = value as string;
    return str
      .slice(1, -1)
      .split(",")
      .map(Number);
  },
});

// Auth.js requires: name, email, emailVerified, image
export const users = pgTable("users", {
  id: uuid("id").defaultRandom().primaryKey(),
  name: text("name"),
  email: text("email").notNull().unique(),
  emailVerified: timestamp("email_verified", { mode: "date" }),
  image: text("image"),
  username: text("username").unique(),
  displayName: text("display_name"),
  avatarUrl: text("avatar_url"),
  bio: text("bio"),
  hashedPassword: text("hashed_password"),
  onboardingCompleted: timestamp("onboarding_completed", { mode: "date" }),
  createdAt: timestamp("created_at", { mode: "date" }).defaultNow().notNull(),
  updatedAt: timestamp("updated_at", { mode: "date" }).defaultNow().notNull(),
});

// Auth.js adapter expects snake_case column names
export const accounts = pgTable(
  "accounts",
  {
    userId: uuid("user_id")
      .notNull()
      .references(() => users.id, { onDelete: "cascade" }),
    type: text("type").notNull(),
    provider: text("provider").notNull(),
    providerAccountId: text("provider_account_id").notNull(),
    refresh_token: text("refresh_token"),
    access_token: text("access_token"),
    expires_at: integer("expires_at"),
    token_type: text("token_type"),
    scope: text("scope"),
    id_token: text("id_token"),
    session_state: text("session_state"),
  },
  (table) => [
    primaryKey({ columns: [table.provider, table.providerAccountId] }),
  ]
);

export const sessions = pgTable("sessions", {
  sessionToken: text("session_token").primaryKey(),
  userId: uuid("user_id")
    .notNull()
    .references(() => users.id, { onDelete: "cascade" }),
  expires: timestamp("expires", { mode: "date" }).notNull(),
});

export const verificationTokens = pgTable(
  "verification_tokens",
  {
    identifier: text("identifier").notNull(),
    token: text("token").notNull(),
    expires: timestamp("expires", { mode: "date" }).notNull(),
  },
  (table) => [primaryKey({ columns: [table.identifier, table.token] })]
);

export const tasteProfiles = pgTable("taste_profiles", {
  id: uuid("id").defaultRandom().primaryKey(),
  userId: uuid("user_id")
    .notNull()
    .unique()
    .references(() => users.id, { onDelete: "cascade" }),
  subcultures: jsonb("subcultures").$type<string[]>().default([]),
  creators: jsonb("creators").$type<string[]>().default([]),
  hashtags: jsonb("hashtags").$type<string[]>().default([]),
  sounds: jsonb("sounds").$type<string[]>().default([]),
  tasteVector: vector("taste_vector"),
  profileSource: text("profile_source")
    .$type<"onboarding" | "data_upload" | "hybrid">()
    .default("onboarding"),
  updatedAt: timestamp("updated_at", { mode: "date" }).defaultNow().notNull(),
});

export const dataUploads = pgTable("data_uploads", {
  id: uuid("id").defaultRandom().primaryKey(),
  userId: uuid("user_id")
    .notNull()
    .references(() => users.id, { onDelete: "cascade" }),
  uploadStatus: text("upload_status")
    .$type<"processing" | "complete" | "failed">()
    .default("processing"),
  watchCount: integer("watch_count").default(0),
  likeCount: integer("like_count").default(0),
  searchTerms: jsonb("search_terms").$type<string[]>().default([]),
  topHashtags: jsonb("top_hashtags").$type<string[]>().default([]),
  topCreators: jsonb("top_creators").$type<string[]>().default([]),
  uploadedAt: timestamp("uploaded_at", { mode: "date" }).defaultNow().notNull(),
});

export const friendships = pgTable("friendships", {
  id: uuid("id").defaultRandom().primaryKey(),
  userAId: uuid("user_a_id")
    .notNull()
    .references(() => users.id, { onDelete: "cascade" }),
  userBId: uuid("user_b_id")
    .notNull()
    .references(() => users.id, { onDelete: "cascade" }),
  status: text("status")
    .$type<"pending" | "accepted">()
    .default("pending"),
  compatibilityScore: real("compatibility_score"),
  createdAt: timestamp("created_at", { mode: "date" }).defaultNow().notNull(),
});

export const matches = pgTable("matches", {
  id: uuid("id").defaultRandom().primaryKey(),
  userId: uuid("user_id")
    .notNull()
    .references(() => users.id, { onDelete: "cascade" }),
  matchedUserId: uuid("matched_user_id")
    .notNull()
    .references(() => users.id, { onDelete: "cascade" }),
  similarityScore: real("similarity_score"),
  sharedInterests: jsonb("shared_interests").$type<string[]>().default([]),
  createdAt: timestamp("created_at", { mode: "date" }).defaultNow().notNull(),
});

export const reactions = pgTable("reactions", {
  id: uuid("id").defaultRandom().primaryKey(),
  fromUserId: uuid("from_user_id")
    .notNull()
    .references(() => users.id, { onDelete: "cascade" }),
  toUserId: uuid("to_user_id")
    .notNull()
    .references(() => users.id, { onDelete: "cascade" }),
  targetType: text("target_type")
    .$type<"profile" | "taste" | "recap">()
    .notNull(),
  emoji: text("emoji").notNull(),
  createdAt: timestamp("created_at", { mode: "date" }).defaultNow().notNull(),
});

export const messages = pgTable("messages", {
  id: uuid("id").defaultRandom().primaryKey(),
  conversationId: uuid("conversation_id").notNull(),
  senderId: uuid("sender_id")
    .notNull()
    .references(() => users.id, { onDelete: "cascade" }),
  content: text("content").notNull(),
  createdAt: timestamp("created_at", { mode: "date" }).defaultNow().notNull(),
});

export const weeklyRecaps = pgTable("weekly_recaps", {
  id: uuid("id").defaultRandom().primaryKey(),
  userId: uuid("user_id")
    .notNull()
    .references(() => users.id, { onDelete: "cascade" }),
  weekStart: timestamp("week_start", { mode: "date" }).notNull(),
  topSubcultures: jsonb("top_subcultures").$type<string[]>().default([]),
  topCreators: jsonb("top_creators").$type<string[]>().default([]),
  tasteShift: text("taste_shift"),
  shareableImageUrl: text("shareable_image_url"),
});
