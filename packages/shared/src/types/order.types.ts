export enum OrderStatus {
  DRAFT = 'draft',
  CONFIRMED = 'confirmed',
  QUEUED = 'queued',
  PREPARING = 'preparing',
  READY = 'ready',
  PICKED_UP = 'picked_up',
  CANCELLED = 'cancelled'
}

export enum QueueType {
  ONLINE = 'online',
  WALKIN = 'walkin'
}

export enum PaymentStatus {
  PENDING = 'pending',
  PROCESSING = 'processing',
  COMPLETED = 'completed',
  FAILED = 'failed',
  REFUNDED = 'refunded'
}

export interface Order {
  id: string;
  customerId: string;
  locationId: string;
  status: OrderStatus;
  queueType: QueueType;
  items: OrderItem[];
  subtotal: number;
  tax: number;
  total: number;
  specialInstructions?: string;
  estimatedReadyTime?: Date;
  actualReadyTime?: Date;
  paymentStatus: PaymentStatus;
  createdAt: Date;
  updatedAt: Date;
}

export interface OrderItem {
  id: string;
  productId: string;
  productName: string;
  quantity: number;
  unitPrice: number;
  totalPrice: number;
  customizations: OrderItemCustomization[];
  specialInstructions?: string;
}

export interface OrderItemCustomization {
  groupId: string;
  groupName: string;
  selectedOptions: OrderCustomizationOption[];
}

export interface OrderCustomizationOption {
  id: string;
  name: string;
  priceModifier: number;
}