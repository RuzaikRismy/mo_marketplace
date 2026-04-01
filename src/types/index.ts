export interface Variant {
  id: string;
  color: string;
  size: string;
  material: string;
  combinationKey: string;
  stock: number;
  productId: string;
}

export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  imageUrl: string | null;
  variants: Variant[];
  createdAt: string;
  updatedAt: string;
}

export interface CreateVariantDto {
  color: string;
  size: string;
  material: string;
  stock: number;
}

export interface CreateProductDto {
  name: string;
  description: string;
  price: number;
  imageUrl?: string;
  variants: CreateVariantDto[];
}

export interface LoginCredentials {
  username: string;
  password: string;
}

export interface AuthResponse {
  access_token: string;
  user: {
    id: string;
    username: string;
  };
}

export interface ApiError {
  statusCode: number;
  message: string[];
  error: string;
}