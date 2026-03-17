import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

// GET /api/products - Get all products
export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const category = searchParams.get("category");
    const locale = searchParams.get("locale") || "zh";

    const products = await prisma.product.findMany({
      where: {
        isActive: true,
        ...(category ? { category } : {}),
      },
      include: {
        translations: {
          where: {
            locale,
          },
        },
      },
      orderBy: {
        createdAt: "desc",
      },
    });

    // Format products with translations
    const formattedProducts = products.map((product) => ({
      id: product.id,
      sku: product.sku,
      price: product.price,
      category: product.category,
      images: product.images ? JSON.parse(product.images) : [],
      sizes: product.sizes ? JSON.parse(product.sizes) : [],
      stock: product.stock,
      name: product.translations[0]?.name || product.sku,
      description: product.translations[0]?.description || "",
      createdAt: product.createdAt,
      updatedAt: product.updatedAt,
    }));

    return NextResponse.json({ success: true, data: formattedProducts });
  } catch (error) {
    console.error("Error fetching products:", error);
    return NextResponse.json(
      { success: false, error: "Failed to fetch products" },
      { status: 500 }
    );
  }
}

// POST /api/products - Create a new product
export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const {
      sku,
      price,
      category,
      images,
      sizes,
      stock,
      translations,
    } = body;

    // Validate required fields
    if (!sku || !price || !category) {
      return NextResponse.json(
        { success: false, error: "Missing required fields" },
        { status: 400 }
      );
    }

    // Check if SKU already exists
    const existingProduct = await prisma.product.findUnique({
      where: { sku },
    });

    if (existingProduct) {
      return NextResponse.json(
        { success: false, error: "SKU already exists" },
        { status: 400 }
      );
    }

    // Create product with translations
    const product = await prisma.product.create({
      data: {
        sku,
        price,
        category,
        images: images ? JSON.stringify(images) : "[]",
        sizes: sizes ? JSON.stringify(sizes) : "[]",
        stock: stock || 0,
        translations: {
          create: translations?.map((t: any) => ({
            locale: t.locale,
            name: t.name,
            description: t.description || "",
          })) || [],
        },
      },
      include: {
        translations: true,
      },
    });

    return NextResponse.json({ success: true, data: product }, { status: 201 });
  } catch (error) {
    console.error("Error creating product:", error);
    return NextResponse.json(
      { success: false, error: "Failed to create product" },
      { status: 500 }
    );
  }
}
