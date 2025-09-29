export enum ProductCategory {
  COFFEE = 'coffee',
  TEA = 'tea',
  FOOD = 'food',
  MERCHANDISE = 'merchandise'
}

export interface Product {
  id: string;
  name: string;
  description: string;
  category: ProductCategory;
  basePrice: number; // in cents
  preparationTime: number; // minutes
  imageUrl: string;
  thumbnailUrl: string;
  allergens: string[];
  dietaryTags: string[];
  customizations: CustomizationGroup[];
  locationOverrides: LocationOverride[];
  isGloballyAvailable: boolean;
  createdAt: Date;
  updatedAt: Date;
}

export interface CustomizationGroup {
  id: string;
  name: string;
  required: boolean;
  maxSelections: number;
  options: CustomizationOption[];
}

export interface CustomizationOption {
  id: string;
  name: string;
  priceModifier: number;
  isDefault: boolean;
  allergens?: string[];
  preparationTimeModifier?: number;
}

export interface LocationOverride {
  locationId: string;
  isAvailable: boolean;
  priceModifier: number; // cents adjustment to base price
  customizations?: CustomizationGroup[]; // location-specific options
  effectiveFrom?: Date;
  effectiveTo?: Date;
}