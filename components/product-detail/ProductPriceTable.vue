<template>
  <div class="addcart_table">
    <table>
      <thead>
        <tr>
          <th>{{ $t("product.qty") }}</th>
          <th>{{ $t("product.unit_price") }}</th>
          <th>{{ $t("cart.ext_price") }}</th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="(item, index) in volumePrices" :key="index">
          <td>{{ item.number }}+</td>
          <td>{{ item.price_format }}</td>
          <td>{{ currency }}{{ calculateExtPrice(item) }}</td>
        </tr>
      </tbody>
    </table>
  </div>
</template>

<script setup lang="ts">
interface Props {
  volumePrices: any[]
  currency: string
}

const props = defineProps<Props>()

const calculateExtPrice = (item: any) => {
  return Math.ceil(item.number * Number(item.price_currency) * 100) / 100
}
</script>

<style scoped lang="scss">
.addcart_table {
  margin-top: 16px;
  border-top: 1px solid #f0f0f0;
  overflow: hidden;

  table {
    width: 100%;
    font-size: 14px;
    border-radius: 10px 10px 0px 0px;
    text-align: center;
    overflow: hidden;
  }

  th {
    background-color: #FFC320;
    color: #232323;
    padding: 24px 8px;
    font-weight: 600;
    font-size: 22px;
  }

  td {
    padding: 10px 8px;
    border-bottom: 1px solid #f0f0f0;
    color: #b3b3b3;
    font-size: 20px;
    font-weight: 500;

    &:nth-child(1) {
      color: red;
      font-weight: 600;
    }
  }

  tbody tr:nth-child(odd) {
    background-color: #fff;
  }

  tbody tr:nth-child(even) {
    background-color: #fafafa;
  }
}
</style>
























