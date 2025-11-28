import mongoose, { Schema, Document, Model } from 'mongoose';

export interface IAffiliateLink {
  network: string;
  url: string;
}

export interface IProduct extends Document {
  name: string;
  brand: string;
  specs: Record<string, any>;
  affiliateLinks: IAffiliateLink[];
  createdAt: Date;
  updatedAt: Date;
}

const AffiliateLinkSchema: Schema = new Schema(
  {
    network: {
      type: String,
      required: true,
      trim: true,
    },
    url: {
      type: String,
      required: true,
      trim: true,
    },
  },
  { _id: false }
);

const ProductSchema: Schema = new Schema(
  {
    name: {
      type: String,
      required: [true, 'Product name is required'],
      trim: true,
    },
    brand: {
      type: String,
      required: [true, 'Brand is required'],
      trim: true,
    },
    specs: {
      type: Schema.Types.Mixed,
      default: {},
    },
    affiliateLinks: {
      type: [AffiliateLinkSchema],
      default: [],
    },
  },
  {
    timestamps: true,
  }
);

const Product: Model<IProduct> = mongoose.models.Product || mongoose.model<IProduct>('Product', ProductSchema);

export default Product;


