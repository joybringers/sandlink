-- SandLink initial schema
-- Run this in Supabase → SQL Editor

-- ── Enums ──────────────────────────────────────────────────────────────────

CREATE TYPE "Role"           AS ENUM ('BUYER', 'SELLER', 'DRIVER', 'ADMIN');
CREATE TYPE "SandType"       AS ENUM ('SHARP', 'PLASTER', 'FILLING');
CREATE TYPE "SellerStatus"   AS ENUM ('PENDING', 'ACTIVE', 'SUSPENDED');
CREATE TYPE "DriverStatus"   AS ENUM ('PENDING', 'ACTIVE', 'SUSPENDED');
CREATE TYPE "OrderStatus"    AS ENUM ('PENDING', 'PAID', 'ACCEPTED', 'ASSIGNED', 'IN_TRANSIT', 'DELIVERED', 'COMPLETED', 'CANCELLED', 'DISPUTED', 'REFUNDED');
CREATE TYPE "PaymentStatus"  AS ENUM ('PENDING', 'SUCCESS', 'FAILED', 'REFUNDED');
CREATE TYPE "DeliveryStatus" AS ENUM ('ASSIGNED', 'IN_TRANSIT', 'DELIVERED');
CREATE TYPE "PayoutStatus"   AS ENUM ('PENDING', 'PAID', 'HELD');
CREATE TYPE "DisputeStatus"  AS ENUM ('OPEN', 'REVIEWING', 'RESOLVED', 'CLOSED');

-- ── Users ───────────────────────────────────────────────────────────────────

CREATE TABLE "users" (
  "id"         TEXT         NOT NULL,
  "phone"      TEXT         NOT NULL,
  "role"       "Role"       NOT NULL DEFAULT 'BUYER',
  "createdAt"  TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
  "updatedAt"  TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

  CONSTRAINT "users_pkey" PRIMARY KEY ("id")
);

CREATE UNIQUE INDEX "users_phone_key" ON "users"("phone");

-- ── Sellers ─────────────────────────────────────────────────────────────────

CREATE TABLE "sellers" (
  "id"           TEXT           NOT NULL,
  "userId"       TEXT           NOT NULL,
  "businessName" TEXT           NOT NULL,
  "ownerName"    TEXT           NOT NULL,
  "lga"          TEXT           NOT NULL,
  "address"      TEXT           NOT NULL,
  "phone"        TEXT           NOT NULL,
  "status"       "SellerStatus" NOT NULL DEFAULT 'PENDING',
  "verifiedAt"   TIMESTAMP(3),
  "createdAt"    TIMESTAMP(3)   NOT NULL DEFAULT CURRENT_TIMESTAMP,
  "updatedAt"    TIMESTAMP(3)   NOT NULL DEFAULT CURRENT_TIMESTAMP,

  CONSTRAINT "sellers_pkey"   PRIMARY KEY ("id"),
  CONSTRAINT "sellers_userId_fkey" FOREIGN KEY ("userId") REFERENCES "users"("id") ON DELETE CASCADE
);

CREATE UNIQUE INDEX "sellers_userId_key" ON "sellers"("userId");

-- ── Drivers ─────────────────────────────────────────────────────────────────

CREATE TABLE "drivers" (
  "id"          TEXT           NOT NULL,
  "userId"      TEXT           NOT NULL,
  "fullName"    TEXT           NOT NULL,
  "phone"       TEXT           NOT NULL,
  "truckType"   TEXT           NOT NULL,
  "plateNumber" TEXT           NOT NULL,
  "lga"         TEXT           NOT NULL,
  "ninNumber"   TEXT,
  "status"      "DriverStatus" NOT NULL DEFAULT 'PENDING',
  "createdAt"   TIMESTAMP(3)   NOT NULL DEFAULT CURRENT_TIMESTAMP,
  "updatedAt"   TIMESTAMP(3)   NOT NULL DEFAULT CURRENT_TIMESTAMP,

  CONSTRAINT "drivers_pkey"          PRIMARY KEY ("id"),
  CONSTRAINT "drivers_userId_fkey"   FOREIGN KEY ("userId") REFERENCES "users"("id") ON DELETE CASCADE
);

CREATE UNIQUE INDEX "drivers_userId_key" ON "drivers"("userId");

-- ── Bank accounts ───────────────────────────────────────────────────────────

CREATE TABLE "bank_accounts" (
  "id"            TEXT         NOT NULL,
  "sellerId"      TEXT,
  "driverId"      TEXT,
  "bankName"      TEXT         NOT NULL,
  "accountNumber" TEXT         NOT NULL,
  "accountName"   TEXT         NOT NULL,
  "createdAt"     TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
  "updatedAt"     TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

  CONSTRAINT "bank_accounts_pkey"           PRIMARY KEY ("id"),
  CONSTRAINT "bank_accounts_sellerId_fkey"  FOREIGN KEY ("sellerId") REFERENCES "sellers"("id") ON DELETE CASCADE,
  CONSTRAINT "bank_accounts_driverId_fkey"  FOREIGN KEY ("driverId") REFERENCES "drivers"("id") ON DELETE CASCADE
);

CREATE UNIQUE INDEX "bank_accounts_sellerId_key" ON "bank_accounts"("sellerId");
CREATE UNIQUE INDEX "bank_accounts_driverId_key" ON "bank_accounts"("driverId");

-- ── Listings ────────────────────────────────────────────────────────────────

CREATE TABLE "listings" (
  "id"           TEXT          NOT NULL,
  "sellerId"     TEXT          NOT NULL,
  "sandType"     "SandType"    NOT NULL,
  "price5t"      DECIMAL(12,2) NOT NULL,
  "price10t"     DECIMAL(12,2) NOT NULL,
  "minLoads"     INTEGER       NOT NULL DEFAULT 1,
  "maxLoads"     INTEGER,
  "description"  TEXT,
  "lga"          TEXT          NOT NULL,
  "deliveryLgas" TEXT[]        NOT NULL DEFAULT '{}',
  "available"    BOOLEAN       NOT NULL DEFAULT true,
  "totalRating"  INTEGER       NOT NULL DEFAULT 0,
  "ratingCount"  INTEGER       NOT NULL DEFAULT 0,
  "createdAt"    TIMESTAMP(3)  NOT NULL DEFAULT CURRENT_TIMESTAMP,
  "updatedAt"    TIMESTAMP(3)  NOT NULL DEFAULT CURRENT_TIMESTAMP,

  CONSTRAINT "listings_pkey"          PRIMARY KEY ("id"),
  CONSTRAINT "listings_sellerId_fkey" FOREIGN KEY ("sellerId") REFERENCES "sellers"("id") ON DELETE CASCADE
);

CREATE INDEX "listings_lga_idx"       ON "listings"("lga");
CREATE INDEX "listings_sandType_idx"  ON "listings"("sandType");
CREATE INDEX "listings_available_idx" ON "listings"("available");

-- ── Orders ──────────────────────────────────────────────────────────────────

CREATE TABLE "orders" (
  "id"              TEXT          NOT NULL,
  "reference"       TEXT          NOT NULL,
  "buyerId"         TEXT          NOT NULL,
  "sellerId"        TEXT          NOT NULL,
  "deliveryAddress" TEXT          NOT NULL,
  "deliveryLga"     TEXT          NOT NULL,
  "deliveryNotes"   TEXT,
  "status"          "OrderStatus" NOT NULL DEFAULT 'PENDING',
  "totalAmount"     DECIMAL(12,2) NOT NULL,
  "createdAt"       TIMESTAMP(3)  NOT NULL DEFAULT CURRENT_TIMESTAMP,
  "updatedAt"       TIMESTAMP(3)  NOT NULL DEFAULT CURRENT_TIMESTAMP,

  CONSTRAINT "orders_pkey"           PRIMARY KEY ("id"),
  CONSTRAINT "orders_buyerId_fkey"   FOREIGN KEY ("buyerId")  REFERENCES "users"("id"),
  CONSTRAINT "orders_sellerId_fkey"  FOREIGN KEY ("sellerId") REFERENCES "sellers"("id")
);

CREATE UNIQUE INDEX "orders_reference_key" ON "orders"("reference");
CREATE INDEX "orders_buyerId_idx"  ON "orders"("buyerId");
CREATE INDEX "orders_sellerId_idx" ON "orders"("sellerId");
CREATE INDEX "orders_status_idx"   ON "orders"("status");

-- ── Order items ─────────────────────────────────────────────────────────────

CREATE TABLE "order_items" (
  "id"        TEXT          NOT NULL,
  "orderId"   TEXT          NOT NULL,
  "listingId" TEXT          NOT NULL,
  "loadType"  TEXT          NOT NULL DEFAULT '5T',
  "quantity"  INTEGER       NOT NULL,
  "unitPrice" DECIMAL(12,2) NOT NULL,
  "total"     DECIMAL(12,2) NOT NULL,

  CONSTRAINT "order_items_pkey"          PRIMARY KEY ("id"),
  CONSTRAINT "order_items_orderId_fkey"   FOREIGN KEY ("orderId")   REFERENCES "orders"("id")   ON DELETE CASCADE,
  CONSTRAINT "order_items_listingId_fkey" FOREIGN KEY ("listingId") REFERENCES "listings"("id")
);

-- ── Payments ────────────────────────────────────────────────────────────────

CREATE TABLE "payments" (
  "id"          TEXT            NOT NULL,
  "orderId"     TEXT            NOT NULL,
  "paystackRef" TEXT            NOT NULL,
  "amount"      DECIMAL(12,2)   NOT NULL,
  "status"      "PaymentStatus" NOT NULL DEFAULT 'PENDING',
  "paidAt"      TIMESTAMP(3),
  "createdAt"   TIMESTAMP(3)    NOT NULL DEFAULT CURRENT_TIMESTAMP,

  CONSTRAINT "payments_pkey"          PRIMARY KEY ("id"),
  CONSTRAINT "payments_orderId_fkey"  FOREIGN KEY ("orderId") REFERENCES "orders"("id")
);

CREATE UNIQUE INDEX "payments_orderId_key"     ON "payments"("orderId");
CREATE UNIQUE INDEX "payments_paystackRef_key" ON "payments"("paystackRef");

-- ── Deliveries ──────────────────────────────────────────────────────────────

CREATE TABLE "deliveries" (
  "id"          TEXT             NOT NULL,
  "orderId"     TEXT             NOT NULL,
  "driverId"    TEXT             NOT NULL,
  "confirmCode" TEXT             NOT NULL,
  "status"      "DeliveryStatus" NOT NULL DEFAULT 'ASSIGNED',
  "driverFee"   DECIMAL(12,2)    NOT NULL,
  "pickedUpAt"  TIMESTAMP(3),
  "deliveredAt" TIMESTAMP(3),
  "createdAt"   TIMESTAMP(3)     NOT NULL DEFAULT CURRENT_TIMESTAMP,

  CONSTRAINT "deliveries_pkey"          PRIMARY KEY ("id"),
  CONSTRAINT "deliveries_orderId_fkey"  FOREIGN KEY ("orderId")  REFERENCES "orders"("id"),
  CONSTRAINT "deliveries_driverId_fkey" FOREIGN KEY ("driverId") REFERENCES "drivers"("id")
);

CREATE UNIQUE INDEX "deliveries_orderId_key" ON "deliveries"("orderId");
CREATE INDEX "deliveries_driverId_idx"       ON "deliveries"("driverId");

-- ── Payouts ─────────────────────────────────────────────────────────────────

CREATE TABLE "payouts" (
  "id"        TEXT           NOT NULL,
  "sellerId"  TEXT,
  "driverId"  TEXT,
  "orderId"   TEXT,
  "amount"    DECIMAL(12,2)  NOT NULL,
  "status"    "PayoutStatus" NOT NULL DEFAULT 'PENDING',
  "paidAt"    TIMESTAMP(3),
  "createdAt" TIMESTAMP(3)   NOT NULL DEFAULT CURRENT_TIMESTAMP,

  CONSTRAINT "payouts_pkey"          PRIMARY KEY ("id"),
  CONSTRAINT "payouts_sellerId_fkey" FOREIGN KEY ("sellerId") REFERENCES "sellers"("id"),
  CONSTRAINT "payouts_driverId_fkey" FOREIGN KEY ("driverId") REFERENCES "drivers"("id")
);

CREATE INDEX "payouts_sellerId_idx" ON "payouts"("sellerId");
CREATE INDEX "payouts_driverId_idx" ON "payouts"("driverId");

-- ── Reviews ─────────────────────────────────────────────────────────────────

CREATE TABLE "reviews" (
  "id"        TEXT         NOT NULL,
  "orderId"   TEXT         NOT NULL,
  "sellerId"  TEXT         NOT NULL,
  "rating"    INTEGER      NOT NULL,
  "comment"   TEXT,
  "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

  CONSTRAINT "reviews_pkey"          PRIMARY KEY ("id"),
  CONSTRAINT "reviews_orderId_fkey"  FOREIGN KEY ("orderId")  REFERENCES "orders"("id"),
  CONSTRAINT "reviews_sellerId_fkey" FOREIGN KEY ("sellerId") REFERENCES "sellers"("id")
);

CREATE UNIQUE INDEX "reviews_orderId_key" ON "reviews"("orderId");

-- ── Disputes ────────────────────────────────────────────────────────────────

CREATE TABLE "disputes" (
  "id"         TEXT            NOT NULL,
  "orderId"    TEXT            NOT NULL,
  "raisedById" TEXT            NOT NULL,
  "reason"     TEXT            NOT NULL,
  "status"     "DisputeStatus" NOT NULL DEFAULT 'OPEN',
  "resolution" TEXT,
  "resolvedAt" TIMESTAMP(3),
  "createdAt"  TIMESTAMP(3)    NOT NULL DEFAULT CURRENT_TIMESTAMP,

  CONSTRAINT "disputes_pkey"             PRIMARY KEY ("id"),
  CONSTRAINT "disputes_orderId_fkey"     FOREIGN KEY ("orderId")    REFERENCES "orders"("id"),
  CONSTRAINT "disputes_raisedById_fkey"  FOREIGN KEY ("raisedById") REFERENCES "users"("id")
);

CREATE UNIQUE INDEX "disputes_orderId_key" ON "disputes"("orderId");

-- ── Notifications ───────────────────────────────────────────────────────────

CREATE TABLE "notifications" (
  "id"        TEXT         NOT NULL,
  "userId"    TEXT         NOT NULL,
  "type"      TEXT         NOT NULL,
  "title"     TEXT         NOT NULL,
  "body"      TEXT         NOT NULL,
  "read"      BOOLEAN      NOT NULL DEFAULT false,
  "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

  CONSTRAINT "notifications_pkey"       PRIMARY KEY ("id"),
  CONSTRAINT "notifications_userId_fkey" FOREIGN KEY ("userId") REFERENCES "users"("id") ON DELETE CASCADE
);

CREATE INDEX "notifications_userId_read_idx" ON "notifications"("userId", "read");

-- ── OTP codes ───────────────────────────────────────────────────────────────

CREATE TABLE "otp_codes" (
  "id"        TEXT         NOT NULL,
  "phone"     TEXT         NOT NULL,
  "code"      TEXT         NOT NULL,
  "expiresAt" TIMESTAMP(3) NOT NULL,
  "used"      BOOLEAN      NOT NULL DEFAULT false,
  "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

  CONSTRAINT "otp_codes_pkey" PRIMARY KEY ("id")
);

CREATE INDEX "otp_codes_phone_idx" ON "otp_codes"("phone");
