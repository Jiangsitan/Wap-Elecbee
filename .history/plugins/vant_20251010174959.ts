import { defineNuxtPlugin } from "nuxt/app";
import type { NuxtApp } from 'nuxt/app';
import "vant/lib/index.css";
import {
  ImagePreview,
  Row,
  Col,
  Icon,
  Image,
  Cell,
  CellGroup,
  Button,
  NavBar,
  Sidebar,
  SidebarItem,
  Tabbar,
  TabbarItem,
  Toast,
  Swipe,
  List,
  SwipeItem,
  Popup,
  Collapse,
  CollapseItem,
  Rate,
  Overlay,
  Uploader,
  Field,
  Tabs,
  Tab,
  Grid,
  GridItem,
  Sticky,
  Tag,
  Skeleton,
  Empty,
  Divider,
  Pagination,
  BackTop,
  Progress,
  RadioGroup,
  Radio,
  Checkbox,
  CheckboxGroup,
  Loading,
  SkeletonTitle,
  SkeletonImage,
  SkeletonAvatar,
  SkeletonParagraph,
  Lazyload,
  Search,
  Stepper,
  Form,
  Badge,
  Dialog,
  Calendar
} from "vant";
import { Locale } from 'vant';
import enUS from 'vant/es/locale/lang/en-US';
import zhCN from 'vant/es/locale/lang/zh-CN';

export default defineNuxtPlugin((nuxtApp: NuxtApp) => {
  // Sync Vant internal locale with Nuxt i18n
  const i18n: any = (nuxtApp as any).$i18n;
  const code: string = i18n?.locale?.value || 'en';
  // Register locale packs and switch by code
  Locale.add('en-US', enUS);
  Locale.add('zh-CN', zhCN);
  Locale.use(code && code.toLowerCase().startsWith('zh') ? 'zh-CN' : 'en-US');

  nuxtApp.vueApp
    .use(Progress)
    .use(Loading)
    .use(Row)
    .use(Col)
    .use(Icon)
    .use(Cell)
    .use(CellGroup)
    .use(Button)
    .use(Sidebar)
    .use(SidebarItem)
    .use(Swipe)
    .use(SwipeItem)
    .use(NavBar)
    .use(List)
    .use(Popup)
    .use(Collapse)
    .use(CollapseItem)
    .use(Rate)
    .use(Toast)
    .use(Overlay)
    .use(Tabbar)
    .use(TabbarItem)
    .use(Uploader)
    .use(Tabs)
    .use(Field)
    .use(Grid)
    .use(GridItem)
    .use(Sticky)
    .use(Tab)
    .use(Tag)
    .use(Pagination)
    .use(BackTop)
    .use(Empty)
    .use(Divider)
    .use(ImagePreview)
    .use(Radio)
    .use(RadioGroup)
    .use(Checkbox)
    .use(CheckboxGroup)
    .use(Skeleton)
    .use(SkeletonTitle)
    .use(SkeletonImage)
    .use(SkeletonAvatar)
    .use(SkeletonParagraph)
    .use(Search)
    .use(Stepper)
    .use(Form)
    .use(Badge)
    .use(Dialog)
    .use(Calendar)
    .use(Lazyload, {
      lazyComponent: true,
    });
});
