import { type User, type InsertUser, type Category, type InsertCategory, type Product, type InsertProduct, type Quote, type InsertQuote } from "@shared/schema";
import { randomUUID } from "crypto";

export interface IStorage {
  getUser(id: string): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
  
  getCategories(): Promise<Category[]>;
  getCategoryBySlug(slug: string): Promise<Category | undefined>;
  createCategory(category: InsertCategory): Promise<Category>;
  
  getProducts(): Promise<Product[]>;
  getProductsByCategory(categoryId: string): Promise<Product[]>;
  getProductBySlug(slug: string): Promise<Product | undefined>;
  createProduct(product: InsertProduct): Promise<Product>;
  
  getQuotes(): Promise<Quote[]>;
  createQuote(quote: InsertQuote): Promise<Quote>;
}

export class MemStorage implements IStorage {
  private users: Map<string, User>;
  private categories: Map<string, Category>;
  private products: Map<string, Product>;
  private quotes: Map<string, Quote>;

  constructor() {
    this.users = new Map();
    this.categories = new Map();
    this.products = new Map();
    this.quotes = new Map();
    this.seedData();
  }

  private seedData() {
    // Seed categories
    const categoriesData: InsertCategory[] = [
      {
        name: "Printed Mugs",
        nameAr: "أكواب مطبوعة",
        description: "Custom designs on premium ceramic mugs",
        descriptionAr: "تصاميم مخصصة على أكواب سيراميك فاخرة",
        image: "https://images.unsplash.com/photo-1544787219-7f47ccb76574?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600",
        itemCount: 150,
        slug: "printed-mugs"
      },
      {
        name: "Baby Clothes",
        nameAr: "ملابس أطفال",
        description: "Soft embroidered clothing for little ones",
        descriptionAr: "ملابس مطرزة ناعمة للصغار",
        image: "https://images.unsplash.com/photo-1522771930-78848d9293e8?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600",
        itemCount: 85,
        slug: "baby-clothes"
      },
      {
        name: "Wedding Hoops",
        nameAr: "أطواق الزفاف",
        description: "Elegant wooden hoops for special occasions",
        descriptionAr: "أطواق خشبية أنيقة للمناسبات الخاصة",
        image: "https://images.unsplash.com/photo-1520854221256-17451cc331bf?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600",
        itemCount: 45,
        slug: "wedding-hoops"
      },
      {
        name: "Embroidered Necklaces",
        nameAr: "قلائد مطرزة",
        description: "Handcrafted jewelry with intricate embroidery",
        descriptionAr: "مجوهرات مصنوعة يدوياً بتطريز معقد",
        image: "https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600",
        itemCount: 67,
        slug: "embroidered-necklaces"
      },
      {
        name: "Embroidered Napkins",
        nameAr: "مناديل مطرزة",
        description: "Professional quality embroidered table linens",
        descriptionAr: "أقمشة مائدة مطرزة بجودة احترافية",
        image: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600",
        itemCount: 92,
        slug: "embroidered-napkins"
      }
    ];

    categoriesData.forEach(category => {
      const id = randomUUID();
      const cat: Category = { ...category, id, itemCount: category.itemCount ?? 0 };
      this.categories.set(id, cat);
    });

    // Seed products
    const productsData: InsertProduct[] = [
      {
        name: "Custom Printed Coffee Mug",
        nameAr: "كوب قهوة مطبوع مخصص",
        description: "High-quality ceramic mug with custom artistic designs",
        descriptionAr: "كوب سيراميك عالي الجودة بتصاميم فنية مخصصة",
        categoryId: Array.from(this.categories.values()).find(c => c.slug === "printed-mugs")?.id || "",
        image: "https://images.unsplash.com/photo-1544787219-7f47ccb76574?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600",
        images: [],
        isNew: true,
        isBestseller: false,
        discountPercentage: 20,
        reviewCount: 124,
        rating: 5,
        slug: "custom-printed-coffee-mug"
      },
      {
        name: "Embroidered Baby Dress",
        nameAr: "فستان طفل مطرز",
        description: "Delicate embroidered dress for babies with soft patterns",
        descriptionAr: "فستان مطرز رقيق للأطفال بنقوش ناعمة",
        categoryId: Array.from(this.categories.values()).find(c => c.slug === "baby-clothes")?.id || "",
        image: "https://images.unsplash.com/photo-1515488042361-ee00e0ddd4e4?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600",
        images: [],
        isNew: false,
        isBestseller: true,
        discountPercentage: 20,
        reviewCount: 89,
        rating: 5,
        slug: "embroidered-baby-dress"
      },
      {
        name: "Wooden Wedding Hoop",
        nameAr: "طوق زفاف خشبي",
        description: "Elegant wooden hoop decorated with flowers and ribbons",
        descriptionAr: "طوق خشبي أنيق مزين بالزهور والشرائط",
        categoryId: Array.from(this.categories.values()).find(c => c.slug === "wedding-hoops")?.id || "",
        image: "https://images.unsplash.com/photo-1523438885200-e635ba2c371e?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600",
        images: [],
        isNew: false,
        isBestseller: false,
        discountPercentage: 20,
        reviewCount: 67,
        rating: 4,
        slug: "wooden-wedding-hoop"
      },
      {
        name: "Embroidered Necklace",
        nameAr: "قلادة مطرزة",
        description: "Intricate embroidered necklace with colorful threads",
        descriptionAr: "قلادة مطرزة معقدة بخيوط ملونة",
        categoryId: Array.from(this.categories.values()).find(c => c.slug === "embroidered-necklaces")?.id || "",
        image: "https://images.unsplash.com/photo-1506630448388-4e683c67ddb0?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600",
        images: [],
        isNew: false,
        isBestseller: false,
        discountPercentage: 20,
        reviewCount: 156,
        rating: 5,
        slug: "embroidered-necklace"
      },
      {
        name: "Professional Embroidered Napkins",
        nameAr: "مناديل مطرزة احترافية",
        description: "High-quality embroidered napkins for elegant dining",
        descriptionAr: "مناديل مطرزة عالية الجودة للطعام الأنيق",
        categoryId: Array.from(this.categories.values()).find(c => c.slug === "embroidered-napkins")?.id || "",
        image: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600",
        images: [],
        isNew: false,
        isBestseller: true,
        discountPercentage: 20,
        reviewCount: 93,
        rating: 5,
        slug: "professional-embroidered-napkins"
      },
      {
        name: "Designer Coffee Mug Set",
        nameAr: "طقم أكواب قهوة مصمم",
        description: "Premium coffee mug set with sophisticated designs",
        descriptionAr: "طقم أكواب قهوة فاخر بتصاميم متطورة",
        categoryId: Array.from(this.categories.values()).find(c => c.slug === "printed-mugs")?.id || "",
        image: "https://images.unsplash.com/photo-1544787219-7f47ccb76574?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600",
        images: [],
        isNew: true,
        isBestseller: false,
        discountPercentage: 20,
        reviewCount: 78,
        rating: 4,
        slug: "designer-coffee-mug-set"
      }
    ];

    productsData.forEach(product => {
      const id = randomUUID();
      const prod: Product = { ...product, id, createdAt: new Date(), images: product.images ?? [] };
      this.products.set(id, prod);
    });
  }

  async getUser(id: string): Promise<User | undefined> {
    return this.users.get(id);
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    return Array.from(this.users.values()).find(user => user.username === username);
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const id = randomUUID();
    const user: User = { ...insertUser, id };
    this.users.set(id, user);
    return user;
  }

  async getCategories(): Promise<Category[]> {
    return Array.from(this.categories.values());
  }

  async getCategoryBySlug(slug: string): Promise<Category | undefined> {
    return Array.from(this.categories.values()).find(cat => cat.slug === slug);
  }

  async createCategory(insertCategory: InsertCategory): Promise<Category> {
    const id = randomUUID();
    const category: Category = { ...insertCategory, id, itemCount: insertCategory.itemCount ?? 0 };
    this.categories.set(id, category);
    return category;
  }

  async getProducts(): Promise<Product[]> {
    return Array.from(this.products.values()).sort((a, b) => b.createdAt.getTime() - a.createdAt.getTime());
  }

  async getProductsByCategory(categoryId: string): Promise<Product[]> {
    return Array.from(this.products.values())
      .filter(product => product.categoryId === categoryId)
      .sort((a, b) => b.createdAt.getTime() - a.createdAt.getTime());
  }

  async getProductBySlug(slug: string): Promise<Product | undefined> {
    return Array.from(this.products.values()).find(product => product.slug === slug);
  }

  async createProduct(insertProduct: InsertProduct): Promise<Product> {
    const id = randomUUID();
    const product: Product = { ...insertProduct, id, createdAt: new Date(), images: insertProduct.images ?? [] };
    this.products.set(id, product);
    return product;
  }

  async getQuotes(): Promise<Quote[]> {
    return Array.from(this.quotes.values()).sort((a, b) => b.createdAt.getTime() - a.createdAt.getTime());
  }

  async createQuote(insertQuote: InsertQuote): Promise<Quote> {
    const id = randomUUID();
    const quote: Quote = { 
      ...insertQuote, 
      id, 
      createdAt: new Date(), 
      status: "pending",
      productId: insertQuote.productId ?? null,
      customDescription: insertQuote.customDescription ?? null
    };
    this.quotes.set(id, quote);
    return quote;
  }
}

export const storage = new MemStorage();
