CREATE TABLE "employees" (
	"id" text PRIMARY KEY NOT NULL,
	"name" text,
	"email" text,
	"phone" text,
	"dob" text,
	"joining_date" text,
	"role" text,
	"created_at" timestamp DEFAULT now()
);
