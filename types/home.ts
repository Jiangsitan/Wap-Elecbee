// 首页 Banner 类型
// 首页 Banner 类型
export interface Banner {
  id: number;
  platform: string;
  name: string;
  images_url: string;
  jump_url: string;
  nuxt_url?: string;

  // 可为空字段
  bg_color: string | null;
  event_type: string | null;
  event_value: string | number | null;

  // 排序与状态
  sort: number;
  status: number;
}

export interface HomeBanners {
  image: Banner[];
  video: string[];
}

// 推荐页面类型
export interface RecommendPage {
id: number;
page_id: number;
flag: number;
sort: number;
status: number;
created_at: string;
detail: {
    title: string;
    image: string;
    nuxt_url: string;
    time: string;
}
}

  
  // 推荐页面类型
  export interface RecommendPage {
    id: number;
    page_id: number;
    flag: number;
    sort: number;
    status: number;
    created_at: string;
    image: string;
    detail: {
        title: string;
        image: string;
        nuxt_url: string;
        time: string;
    }
  }
  

  export interface IndexTabList {
    title:string;
    data:IndexTabData[];
    promotion: {
      status: number;
    };
  }

  export interface IndexTabData {
    id:number;
    image: string;
    
    detail:{
      name: string;
      nuxt_url: string;
      image: string;
      is_special: number;
      price_format: string;
      origin_price_format: string;
    }
    isNew?: boolean;
    
  }
  
  // 整体接口返回类型
  export interface HomeApiResponse {
      banners: HomeBanners;
      recommend_page: RecommendPage[];
      recommend_product: any[];
      index_tab_list: IndexTabList[];
  }