// 首页 Banner 类型
export interface Banner {
    id: number;
    platform: string;
    event_type: string;
    event_value: string;
    images_url: string;
    jump_url: string;
    name: string;
    sort: number;
    status: number;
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
  }

  export interface IndexTabData {
    id:number;
    image: string;
    detail:{
      name: string;
      nuxt_url: string;
      image: string;
    }
    isNew?: boolean;
    
  }
  
  // 整体接口返回类型
  export interface HomeApiResponse {
      banners: Banner[];
      recommend_page: RecommendPage[];
      recommend_product: any[];
      index_tab_list: IndexTabList[];
  }