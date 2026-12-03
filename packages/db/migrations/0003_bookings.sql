CREATE TYPE "public"."booking_status" AS ENUM('pending', 'accepted', 'tentative', 'declined', 'cancelled');--> statement-breakpoint
CREATE TABLE "booking_blocks" (
	"day" date PRIMARY KEY NOT NULL,
	"reason" text,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE "bookings" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"day" date NOT NULL,
	"slot" text NOT NULL,
	"duration_min" integer DEFAULT 20 NOT NULL,
	"title" text DEFAULT 'Discovery call' NOT NULL,
	"name" text NOT NULL,
	"email" text NOT NULL,
	"phone" text,
	"business" text,
	"topic" text,
	"notes" text,
	"meeting_type" text DEFAULT 'video' NOT NULL,
	"status" "booking_status" DEFAULT 'pending' NOT NULL,
	"source" text DEFAULT 'website' NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE INDEX "bookings_day_idx" ON "bookings" USING btree ("day");--> statement-breakpoint
CREATE UNIQUE INDEX "bookings_active_slot_uq" ON "bookings" USING btree ("day","slot") WHERE status in ('pending','accepted','tentative');