import "dotenv/config";
import express from "express";
import bodyParser from "body-parser";
import { database } from "@repo/db/client";
import { product as productSchema } from "@repo/db/schema";
import { CreateProductDto } from "@repo/db";

const app = express();
app.use(bodyParser.json());

// Health check endpoint for Docker
app.get("/health", (req, res) => {
	res.status(200).json({
		status: "ok",
		timestamp: new Date().toISOString(),
		uptime: process.uptime(),
	});
});

// CORS middleware for frontend integration
app.use((req, res, next) => {
	res.header("Access-Control-Allow-Origin", "*");
	res.header("Access-Control-Allow-Methods", "GET, POST, PUT, DELETE, OPTIONS");
	res.header(
		"Access-Control-Allow-Headers",
		"Origin, X-Requested-With, Content-Type, Accept, Authorization",
	);

	if (req.method === "OPTIONS") {
		res.sendStatus(200);
	} else {
		next();
	}
});

// Products endpoints
app.get("/products", async (req, res) => {
	try {
		console.log("Fetching all products...");
		const allProducts = await database.select().from(productSchema).all();
		console.log(`Found ${allProducts.length} products`);
		res.json(allProducts);
	} catch (error) {
		console.error("Error fetching products:", error);
		res.status(500).json({
			error: "Failed to fetch products",
			message: error instanceof Error ? error.message : "Unknown error",
		});
	}
});

app.post("/products", async (req, res) => {
	try {
		console.log("Creating new product:", req.body);
		const product: CreateProductDto = req.body;

		// Basic validation
		if (!product.name) {
			return res.status(400).json({ error: "Product name is required" });
		}

		const result = await database
			.insert(productSchema)
			.values(product)
			.returning();
		console.log("Product created successfully:", result[0]);
		res.status(201).json(result[0]);
	} catch (error) {
		console.error("Error creating product:", error);
		res.status(500).json({
			error: "Failed to create product",
			message: error instanceof Error ? error.message : "Unknown error",
		});
	}
});

// Graceful shutdown handling
process.on("SIGTERM", () => {
	console.log("SIGTERM received, shutting down gracefully");
	process.exit(0);
});

process.on("SIGINT", () => {
	console.log("SIGINT received, shutting down gracefully");
	process.exit(0);
});

const PORT = 3000;
const server = app.listen(PORT, "0.0.0.0", () => {
	console.log(`🚀 Backend running on port ${PORT}`);
	console.log(`📊 Health check: http://localhost:${PORT}/health`);
	console.log(`🛍️  Products API: http://localhost:${PORT}/products`);
	console.log(`📁 Database: ${process.env.DB_FILE_NAME || "default location"}`);
});

export default app;
