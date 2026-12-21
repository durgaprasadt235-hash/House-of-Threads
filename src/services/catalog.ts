import "server-only";

import { elphinoProducts, type ElphinoProduct } from "@/data/elphino-products";
import { db } from "@/lib/db";
import type { StorefrontProductDto } from "./types";
import type { Category, Inventory, Product, ProductImage, ProductVariant } from "@prisma/client";

type ProductWithRelations = Product & {
  category: Category;
  images: ProductImage[];
  variants: (ProductVariant & {
    inventory: Inventory | null;
  })[];
};

function mapProductToStorefrontDto(product: ProductWithRelations): StorefrontProductDto {
  let defaultImage = "";
  let backImage: string | undefined = undefined;
  const colorImages: Record<string, string> = {};

  for (const img of product.images) {
    if (img.view === "FRONT" && !img.color && !defaultImage) {
      defaultImage = img.url;
    } else if (img.view === "BACK" && !backImage) {
      backImage = img.url;
    } else if (img.view === "FRONT" && img.color) {
      colorImages[img.color] = img.url;
    }
  }

  // Fallback to first image if no front image is found explicitly
  if (!defaultImage && product.images.length > 0) {
    defaultImage = product.images[0].url;
  }

  // Process Variants and Sizes/Colors Derivation
  const sizeSet = new Set<string>();
  const colorSet = new Set<string>();
  let hasAnyStock = false;

  const variants = product.variants.map((v) => {
    sizeSet.add(v.size);
    colorSet.add(v.color);

    const availableQty = (v.inventory?.quantity ?? 0) - (v.inventory?.reserved ?? 0);
    const isAvailable = v.isActive && availableQty > 0;
    if (isAvailable) {
      hasAnyStock = true;
    }

    return {
      size: v.size,
      color: v.color,
      isAvailable,
    };
  });

  const badge = (product.badge as "NEW" | "LIMITED") ?? undefined;

  return {
    id: product.id,
    name: product.name,
    description: product.description,
    price: Number(product.price),
    category: product.category.name,
    style: product.style ?? "Standard",
    fit: product.fit ?? "Regular",
    badge,
    status: badge,
    createdRank: product.createdRank,
    isFeatured: product.isFeatured,
    isNewArrival: product.isNewArrival,
    designConcept: product.designConcept ?? undefined,
    designTechnique: product.designTechnique ?? undefined,
    designKey: product.designKey ?? undefined,
    poloDesign: product.designKey ?? undefined,
    brandPlacement: product.brandPlacement as { front: string; back: string } | undefined,
    image: defaultImage,
    backImage,
    colorImages: Object.keys(colorImages).length > 0 ? colorImages : undefined,
    sizes: Array.from(sizeSet),
    colors: Array.from(colorSet),
    inStock: hasAnyStock,
    variants,
  };
}

// Products defined in the fixture but not yet imported into the database are served from the
// fixture so new collections can go live before the next catalog import. Rich media fields
// (per-color back views, detail galleries) always come from the fixture.
const fixtureById = new Map(elphinoProducts.map((product) => [product.id, product]));

function fixtureToStorefrontDto(product: ElphinoProduct): StorefrontProductDto {
  return {
    id: product.id,
    name: product.name,
    description: product.description ?? `${product.name} by Elphino.`,
    price: product.price,
    category: product.category,
    style: product.style,
    fit: product.fit,
    badge: product.status,
    status: product.status,
    createdRank: product.createdRank,
    isNewArrival: product.status === "NEW",
    designConcept: product.designConcept,
    designTechnique: product.designTechnique,
    brandPlacement: product.brandPlacement,
    image: product.image,
    backImage: product.backImage,
    colorImages: product.colorImages,
    colorBackImages: product.colorBackImages,
    detailImages: product.detailImages,
    collection: product.collection,
    sizes: product.sizes,
    colors: product.colors,
    inStock: product.inStock,
    variants: product.sizes.flatMap((size) => product.colors.map((color) => ({ size, color, isAvailable: product.inStock }))),
  };
}

function withFixtureMedia(dto: StorefrontProductDto): StorefrontProductDto {
  const fixture = fixtureById.get(dto.id);
  if (!fixture) return dto;
  return {
    ...dto,
    colorImages: dto.colorImages ?? fixture.colorImages,
    colorBackImages: fixture.colorBackImages,
    detailImages: fixture.detailImages,
    collection: fixture.collection,
    designConcept: dto.designConcept?.startsWith("Botanica Collection") ? fixture.designConcept : dto.designConcept,
  };
}

export async function getActiveElphinoProductIds(): Promise<string[]> {
  const products = await db.product.findMany({
    where: {
      isActive: true,
      brand: { slug: "elphino" },
    },
    select: { id: true },
    orderBy: { createdAt: "asc" },
  });

  const ids = products.map((product) => product.id);
  const known = new Set(ids);
  return [...ids, ...elphinoProducts.filter((product) => product.collection && !known.has(product.id)).map((product) => product.id)];
}

export async function getElphinoProductById(id: string): Promise<StorefrontProductDto | null> {
  const product = await db.product.findUnique({
    where: {
      id,
      isActive: true,
      brand: { slug: "elphino" },
    },
    include: {
      category: true,
      images: {
        orderBy: { position: "asc" },
      },
      variants: {
        where: { isActive: true },
        include: { inventory: true },
        orderBy: { createdAt: "asc" },
      },
    },
  });

  if (!product) {
    const fixture = fixtureById.get(id);
    return fixture?.collection ? fixtureToStorefrontDto(fixture) : null;
  }

  return withFixtureMedia(mapProductToStorefrontDto(product));
}

export async function getElphinoCatalogProducts(): Promise<StorefrontProductDto[]> {
  const products = await db.product.findMany({
    where: {
      isActive: true,
      brand: { slug: "elphino" },
    },
    include: {
      category: true,
      images: {
        orderBy: { position: "asc" },
      },
      variants: {
        where: { isActive: true },
        include: { inventory: true },
        orderBy: { createdAt: "asc" },
      },
    },
    orderBy: { createdAt: "asc" },
  });

  const mapped = products.map((product) => withFixtureMedia(mapProductToStorefrontDto(product)));
  const known = new Set(mapped.map((product) => product.id));
  const pending = elphinoProducts.filter((product) => product.collection && !known.has(product.id)).map(fixtureToStorefrontDto);
  return [...mapped, ...pending];
}
