// import { useOrderStore } from '~/store/module/order'

// export default defineNuxtRouteMiddleware((to, from) => {
//     // 检查是否为订单状态详情页面
//     if (to.path === '/myaccount/orderstatushistory') {
//       // 检查store中是否有orderNo
//       const orderStore = useOrderStore()
//       if (!orderStore.orderNo || orderStore.orderNo === '') {
//         return navigateTo('/myaccount/order-history')
//       }
//     }
//   }) 