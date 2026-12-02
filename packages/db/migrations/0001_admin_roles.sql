ALTER TABLE "users" ALTER COLUMN "platform_role" SET DATA TYPE text;--> statement-breakpoint
ALTER TABLE "users" ALTER COLUMN "platform_role" SET DEFAULT 'user'::text;--> statement-breakpoint
UPDATE "users" SET "platform_role" = 'master_admin' WHERE "platform_role" = 'superadmin';--> statement-breakpoint
DROP TYPE "public"."platform_role";--> statement-breakpoint
CREATE TYPE "public"."platform_role" AS ENUM('user', 'agents_admin', 'master_admin');--> statement-breakpoint
ALTER TABLE "users" ALTER COLUMN "platform_role" DROP DEFAULT;--> statement-breakpoint
ALTER TABLE "users" ALTER COLUMN "platform_role" SET DATA TYPE "public"."platform_role" USING "platform_role"::"public"."platform_role";--> statement-breakpoint
ALTER TABLE "users" ALTER COLUMN "platform_role" SET DEFAULT 'user'::"public"."platform_role";
