<template>
    <div>
        <div class="no-product-container">
            <div class="emptyWrap"><div>Your shopping cart is empty.</div><div> Start adding products via the method above or visit the <NuxtLink to="/products" class="text-[#ffc320]">Product Index</NuxtLink></div></div>
        </div>
    </div>
</template>

<script setup lang="ts">

</script> 
<style lang="scss" scoped>
.no-product-container{
    background-color: #fff9f0;
    border: 1px solid #ffe6c3;
    box-sizing: border-box;
    color: #333;
    font-size: 28px;
    padding: 32px;
    text-align: center;
    margin: 20px 0 60px 0;
}
</style>