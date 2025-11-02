// 商品相關型別
export interface Product {
  id: string;
  title: string;
  slug: string;
  description: string;
  culturalStory?: string;
  price: number;
  compareAtPrice?: number;
  stock: number;
  images: string[];
  thumbnail?: string;
  category: string;
  tags: string[];
  materials: string[];
  tribe?: string;
  pattern?: string;
  patternMeaning?: string;
  craftsperson?: Craftsperson;
  project?: Project;
  profitSharePercent: number;
  donationPercent: number;
  isActive: boolean;
  isFeatured: boolean;
  createdAt: Date;
  updatedAt: Date;
}

export interface ProductVariant {
  name: string;
  value: string;
}

// 工藝師
export interface Craftsperson {
  id: string;
  name: string;
  tribe: string;
  biography: string;
  avatar?: string;
  workshopName?: string;
  profitSharePercent: number;
}

// 專案
export interface Project {
  id: string;
  title: string;
  slug: string;
  subtitle?: string;
  description: string;
  heroImage?: string;
  partner: Partner;
  status: 'PLANNING' | 'ACTIVE' | 'COMPLETED' | 'ARCHIVED';
  tags: string[];
  category: string;
  featured: boolean;
}

// 合作夥伴
export interface Partner {
  id: string;
  name: string;
  slug: string;
  logo?: string;
  description: string;
  tribe?: string;
}

// 購物車項目
export interface CartItem {
  productId: string;
  product: Product;
  quantity: number;
  variant?: ProductVariant[];
}

// 訂單
export interface Order {
  id: string;
  orderNumber: string;
  customerName: string;
  customerEmail: string;
  customerPhone: string;
  shippingAddress: Address;
  items: OrderItem[];
  subtotal: number;
  shippingFee: number;
  discount: number;
  total: number;
  status: OrderStatus;
  paymentStatus: PaymentStatus;
  createdAt: Date;
}

export interface OrderItem {
  id: string;
  productId: string;
  title: string;
  price: number;
  quantity: number;
  variant?: ProductVariant[];
}

export type OrderStatus =
  | 'PENDING'
  | 'CONFIRMED'
  | 'PROCESSING'
  | 'SHIPPED'
  | 'DELIVERED'
  | 'CANCELLED'
  | 'REFUNDED';

export type PaymentStatus =
  | 'PENDING'
  | 'PAID'
  | 'FAILED'
  | 'REFUNDED'
  | 'PARTIALLY_REFUNDED';

// 地址
export interface Address {
  street: string;
  city: string;
  postalCode: string;
  country: string;
}

// 文章
export interface Article {
  id: string;
  title: string;
  slug: string;
  excerpt?: string;
  content: string;
  featuredImage?: string;
  category: string;
  tags: string[];
  author: User;
  status: 'DRAFT' | 'PUBLISHED' | 'ARCHIVED';
  readingTime?: number;
  views: number;
  publishedAt?: Date;
  createdAt: Date;
}

// 使用者
export interface User {
  id: string;
  name: string;
  email: string;
  image?: string;
  role: 'ADMIN' | 'EDITOR' | 'CRAFTSPERSON' | 'VIEWER';
  tribeAffiliation?: string;
}

// 活動
export interface Event {
  id: string;
  title: string;
  slug: string;
  description: string;
  startDate: Date;
  endDate: Date;
  location: string;
  address?: string;
  eventType: string;
  status: 'DRAFT' | 'UPCOMING' | 'ONGOING' | 'COMPLETED' | 'CANCELLED';
}

// 募款
export interface Donation {
  id: string;
  donorName: string;
  email: string;
  amount: number;
  campaign?: string;
  message?: string;
  isAnonymous: boolean;
  paymentStatus: PaymentStatus;
  createdAt: Date;
}

export interface DonationCampaign {
  id: string;
  title: string;
  slug: string;
  description: string;
  goalAmount: number;
  currentAmount: number;
  status: 'DRAFT' | 'ACTIVE' | 'COMPLETED' | 'PAUSED';
}

// API Response 型別
export interface ApiResponse<T> {
  data: T;
  message?: string;
  error?: string;
}

export interface PaginatedResponse<T> {
  data: T[];
  pagination: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
  };
}

// 表格欄位排序
export type SortDirection = 'asc' | 'desc';

export interface SortConfig {
  field: string;
  direction: SortDirection;
}

