<template>
    <div class="order-history">
      <h2>Order History</h2>
      <van-row class="mt-2">
        <van-field v-model="filterSearch.ebee" placeholder="EBEE#" clearable/>
        <van-field v-model="filterSearch.order_po" placeholder="Quote No./Order No./PO No." clearable/>
        <van-field v-model="filterSearch.mfr" placeholder="MPN" clearable/>
        <CustomSelect v-model="filterSearch.status" placeholder="Status" label=""
          :class="filterSearch.status == '' ? 'select-wrapper-status' : ''">
          <CustomOption v-for="(item, index) in status_list" :key="index" :label="item.label" :value="item.value" />
        </CustomSelect>
        <van-field v-model="filterSearch.dateRange" readonly name="calendar" placeholder="MM/DD/YY ~ MM/DD/YY"
          @click="showCalendar = true" right-icon="arrow-down" class="select-calendar" style="width: 240px;" clearable>
          <template #left-icon>
            <svg t="1748067236606" class="icon" viewBox="0 0 1024 1024" version="1.1" xmlns="http://www.w3.org/2000/svg"
              p-id="2661" width="16" height="16">
              <path
                d="M960 128H833c0-53-43-96-96-96h-16c-53 0-96 43-96 96H400c0-26.5-10.7-50.5-28.1-67.9C354.5 42.7 330.5 32 304 32h-16c-53 0-96 43-96 96H64c-35.3 0-64 28.6-64 64v736c0 35.3 28.7 64 64 64h896c35.3 0 64-28.7 64-64V192c0-35.4-28.7-64-64-64z m-271 8c0-22.1 17.9-40 40-40s40 17.9 40 40v80c0 22.1-17.9 40-40 40-11 0-21-4.5-28.3-11.7C693.5 237 689 227 689 216v-80z m-433 0c0-22.1 17.9-40 40-40s40 17.9 40 40v80c0 22.1-17.9 40-40 40-11 0-21-4.5-28.3-11.7C260.5 237 256 227 256 216v-80z m704 760c0 17.7-14.3 32-32 32H96c-17.7 0-32-14.3-32-32V448h896v448z"
                p-id="2662" fill="#515151"></path>
            </svg>
          </template>
        </van-field>
  
      </van-row>
      <van-button type="primary" class="search-btn" @click="search">Search</van-button>
  
  
      <TableOrder v-model="orderHistoryData" :total="total" :currentPage="currentPage"
        :headers="['  ', 'EBEE Order No.', 'Order Date', 'Order Status', 'Order Status','  ']" @changeCurrentPage="changeCurrentPage"/>
  
      <van-popup v-model:show="showCalendar" position="bottom">
        <van-calendar v-model:show="showCalendar" type="range" @confirm="onConfirmDateRange" locale="en-US" />
      </van-popup>
    </div>
  </template>
  
  <script setup lang="ts">
  import { ref, reactive } from 'vue'
  import CustomSelect from '~/components/common/select/CustomSelect.vue';
  import CustomOption from '~/components/common/select/CustomOption.vue';
  import { Locale } from 'vant';
  import enUS from 'vant/es/locale/lang/en-US';
  import TableOrder from '~/components/user/TableOrder.vue';
  definePageMeta({
      middleware: ['auth'],
      title: "Order History",
  });
  interface TableDataItem {
    QuoteNo: string;
    poNo: string;
    // Add other properties as needed based on your API response
  }
  Locale.use('en-US', enUS);
  const filterSearch = reactive({
    ebee: '',
    mfr: '',
    order_po: '',
    status: '',
    dateRange: '',
  })
  
  const status_list = ref([
    {
      value: 'Shipped',
      label: 'Shipped',
    },
    {
      value: 'Paid',
      label: 'Paid'
    },
  
    {
      value: 'Unpaid',
      label: 'Unpaid'
    },
    {
      value: 'Complete',
      label: 'Complete',
    },
    {
      value: 'Cancelled',
      label: 'Cancelled',
    },
  ])
  
  // 分页相关状态
  const currentPage = ref(1)
  const pageSize = ref(20)
  const total = ref(0)
  const orderList = ref([])
  const showCalendar = ref(false);
  const filterDate = ref<string>('');
  
  const onConfirmDateRange = (values: [Date, Date]) => {
    const [start, end] = values;
    showCalendar.value = false;
    console.log(start, end);
    
    filterSearch.dateRange = `${start.getMonth() + 1}/${start.getDate()}/${start.getFullYear().toString().slice(-2)} ~ ${end.getMonth() + 1}/${end.getDate()}/${end.getFullYear().toString().slice(-2)}`;
    filterDate.value = `${start.getFullYear().toString()}-${start.getMonth() + 1}-${start.getDate()},${end.getFullYear().toString()}-${end.getMonth() + 1}-${end.getDate()}`
  };
  
  const orderHistoryData = ref<TableDataItem[]>([]);
  const getorder = async () => {
    await nextTick()
    const data: any = await useApi('account_order_list', {
      page: currentPage.value,
      per_page: pageSize.value
    }, false, true)
    console.log(123, data)
    orderHistoryData.value = data.data.data.orders
    total.value = data.data.data.count || 0
  }
  
  getorder()
  
  const search = async () => {
    let searchData = {
      ebee: filterSearch.ebee,
      mfr: filterSearch.mfr,
      order_po: filterSearch.order_po,
      status: filterSearch.status,
      dateRange: filterDate.value,
    }
    const data:any = await useApi('account_order_list', {
      page: currentPage.value,
      per_page: pageSize.value,
      ebee: searchData.ebee,
      mfr: searchData.mfr,
      order_po: searchData.order_po,
      status: searchData.status,
      dateRange: searchData.dateRange,
    }, true)
    orderList.value = data.data.data.orders
    total.value = data.data.data.count || 0
  
  }
  
  const changeCurrentPage = (newVal:any) => {
      currentPage.value = newVal
      getorder()
  }
  
  </script>
  
  <style scoped lang="scss">
  .order-history {
    padding: 0 16px;
  
    h2 {
      font-size: 20px;
   color: #1c1f23;
      font-weight: bold;
    }
  
    :deep(.van-field__body) {}
  
    :deep(.van-field__control) {
      padding: 0 8px;
    }
  
    :deep(.van-field__right-icon) {
      margin-right: 0px;
      font-size: 12px;
    }
  
    :deep(.van-field__label) {
      display: flex;
      align-items: center;
    }
  
    :deep(.van-cell) {
      padding: 6px 0;
      width: 200px;
      border: 1px solid #D8D8D8;
      border-radius: 4px;
      padding: 6px 0;
      margin-bottom: 10px;
  
      &::after {
        border-bottom: none;
      }
    }
  }
  
  :deep(.select-wrapper) {
    width: 200px;
    height: 38px !important;
  }
  
  :deep(.select-dropdown) {
    width: 200px !important;
  }
  
  :deep(.select-options) {
    width: 196px !important;
  }
  
  :deep(.select-calendar) {
    :deep(.van-icon-arrow-down) {
      font-size: 12px;
    }
  }
  
  :deep(.search-btn) {
    height: 36px;
    width: 120px;
    margin: 12px 0 16px;
  }
  
  :deep(.select-wrapper-status) {
    .select-value {
      color: #c8c9cc;
    }
  }
  
  :deep(.select-calendar) {
    height: 36px;
    border: 1px solid #D8D8D8;
    border-radius: 4px;
    padding: 6px 0;
    display: flex;
    align-items: center;
  
    :deep(.van-field__body) {
      border: none !important;
    }
  }
  
  :deep(.van-field__left-icon) {
    margin-right: 0;
    margin-left: 4px;
  }
  </style>