// 产品分类类型定义
export interface Category {
    id: number;
    parent_id: number;
    name: string;
    name_en: string;
    product_count: number;
    image: string;
    is_children: number;
    nuxt_url: string;
    children: Category[];
  }
  
  // 产品数据类型定义
  export interface ProductData {
    product: {
      active: boolean;
      attributes: any[];
      description: string;
      feature: {
        id: number;
        description?: string;
      };
      images: any[];
      in_wishlist: number;
      intro: string;
      meta_description: string;
      meta_keywords: string;
      meta_title: string;
      name: string;
      name_en: string;
      nuxt_image_url: string;
      nuxt_url: string;
      parameter: any;
      reviews: any[];
      reviews_data: any;
      sku_id: number;
      skus: any[];
      volume_prices?: any[];
    }
  }
  
  // 分类接口返回类型
  export interface CategoriesResponse {
    categories: Category[];
  }
  