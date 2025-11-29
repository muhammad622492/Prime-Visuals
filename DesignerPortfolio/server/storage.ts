import { type User, type InsertUser, type ContactMessage, type InsertContactMessage, type BlogPost, type InsertBlogPost } from "@shared/schema";
import { randomUUID } from "crypto";

export interface IStorage {
  getUser(id: string): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
  createContactMessage(message: InsertContactMessage): Promise<ContactMessage>;
  getContactMessages(): Promise<ContactMessage[]>;
  createBlogPost(post: InsertBlogPost): Promise<BlogPost>;
  getBlogPosts(): Promise<BlogPost[]>;
  getBlogPostBySlug(slug: string): Promise<BlogPost | undefined>;
  updateBlogPost(id: string, post: Partial<InsertBlogPost>): Promise<BlogPost | undefined>;
  deleteBlogPost(id: string): Promise<boolean>;
}

export class MemStorage implements IStorage {
  private users: Map<string, User>;
  private contactMessages: Map<string, ContactMessage>;
  private blogPosts: Map<string, BlogPost>;

  constructor() {
    this.users = new Map();
    this.contactMessages = new Map();
    this.blogPosts = new Map();
    
    this.seedBlogPosts();
  }

  private seedBlogPosts() {
    const posts: BlogPost[] = [
      {
        id: "1",
        title: "The Psychology of Color in Brand Design",
        slug: "psychology-of-color-brand-design",
        excerpt: "Discover how color choices can dramatically impact how customers perceive and connect with your brand.",
        content: "Color is one of the most powerful tools in a designer's arsenal...",
        category: "Branding",
        coverImage: null,
        published: "true",
        createdAt: new Date("2025-11-15"),
        updatedAt: new Date("2025-11-15"),
      },
      {
        id: "2",
        title: "5 Logo Design Trends Dominating 2025",
        slug: "logo-design-trends-2025",
        excerpt: "From minimalism to bold typography, explore the logo design trends that are shaping brand identities this year.",
        content: "As we move through 2025, several logo design trends have emerged...",
        category: "Design Trends",
        coverImage: null,
        published: "true",
        createdAt: new Date("2025-11-10"),
        updatedAt: new Date("2025-11-10"),
      },
      {
        id: "3",
        title: "Why Your Business Needs a Brand Style Guide",
        slug: "business-brand-style-guide",
        excerpt: "Learn how a comprehensive brand guide can save time, maintain consistency, and elevate your brand presence.",
        content: "A brand style guide is an essential document for any business...",
        category: "Branding",
        coverImage: null,
        published: "true",
        createdAt: new Date("2025-11-05"),
        updatedAt: new Date("2025-11-05"),
      },
    ];

    posts.forEach((post) => {
      this.blogPosts.set(post.id, post);
    });
  }

  async getUser(id: string): Promise<User | undefined> {
    return this.users.get(id);
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    return Array.from(this.users.values()).find(
      (user) => user.username === username,
    );
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const id = randomUUID();
    const user: User = { ...insertUser, id };
    this.users.set(id, user);
    return user;
  }

  async createContactMessage(insertMessage: InsertContactMessage): Promise<ContactMessage> {
    const id = randomUUID();
    const message: ContactMessage = {
      ...insertMessage,
      id,
      createdAt: new Date(),
    };
    this.contactMessages.set(id, message);
    return message;
  }

  async getContactMessages(): Promise<ContactMessage[]> {
    return Array.from(this.contactMessages.values()).sort(
      (a, b) => b.createdAt.getTime() - a.createdAt.getTime()
    );
  }

  async createBlogPost(insertPost: InsertBlogPost): Promise<BlogPost> {
    const id = randomUUID();
    const post: BlogPost = {
      ...insertPost,
      id,
      coverImage: insertPost.coverImage ?? null,
      published: insertPost.published ?? "false",
      createdAt: new Date(),
      updatedAt: new Date(),
    };
    this.blogPosts.set(id, post);
    return post;
  }

  async getBlogPosts(): Promise<BlogPost[]> {
    return Array.from(this.blogPosts.values())
      .filter((post) => post.published === "true")
      .sort((a, b) => b.createdAt.getTime() - a.createdAt.getTime());
  }

  async getBlogPostBySlug(slug: string): Promise<BlogPost | undefined> {
    return Array.from(this.blogPosts.values()).find(
      (post) => post.slug === slug && post.published === "true"
    );
  }

  async updateBlogPost(id: string, updates: Partial<InsertBlogPost>): Promise<BlogPost | undefined> {
    const post = this.blogPosts.get(id);
    if (!post) return undefined;
    
    const updatedPost: BlogPost = {
      ...post,
      ...updates,
      updatedAt: new Date(),
    };
    this.blogPosts.set(id, updatedPost);
    return updatedPost;
  }

  async deleteBlogPost(id: string): Promise<boolean> {
    return this.blogPosts.delete(id);
  }
}

export const storage = new MemStorage();
