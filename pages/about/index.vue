<script setup>
import { ref, reactive } from 'vue'
import { useRouter, useRoute, onBeforeRouteUpdate } from "vue-router"
const route = useRoute()
console.log('route', useRouter, route);
</script>

<template enter-class="">
    <!-- banner -->
    <div class="about_Banner">
        <div class="bannerImages"><img src="https://h5.elecbee.com/_nuxt/about-banner.Cqj1x45k.jpg" alt=""></div>
        <div class="about_Text">
            <h2>{{ $t('about.we_make_it_happen') }}</h2>
            <p>{{ $t('about.your_global_electronic_components_factory_online') }}</p>
        </div>
    </div>
    <!-- wrappers -->
    <div class="about_wrappers">
        <p>{{ $t("about.elecbee_about_introduction") }}</p>
        <img src="https://h5.elecbee.com/_nuxt/about-elecbee.DY7eFmmM.png" alt="">
    </div>
    <!-- characteristic -->
    <div class="about_characteristic flex_row">
        <div class="item">
            <div class="item_icon"><img src="https://h5.elecbee.com/_nuxt/about-icon-1.BYvWLNpr.png" alt=""></div>
            <div class="item_number">1,800,000 +</div>
            <div class="item_text">Registered Users</div>
        </div>
        <div class="item">
            <div class="item_icon"><img src="https://h5.elecbee.com/_nuxt/about-icon-2.BJ09xweI.png" alt=""></div>
            <div class="item_number">3,000 +</div>
            <div class="item_text">Daily Orders</div>
        </div>
        <div class="item">
            <div class="item_icon"><img src="https://h5.elecbee.com/_nuxt/about-icon-3.DBBOpH0p.png" alt=""></div>
            <div class="item_number">100,000 +</div>
            <div class="item_text">Products</div>
        </div>
        <div class="item">
            <div class="item_icon"><img src="https://h5.elecbee.com/_nuxt/about-icon-4.CfijboTE.png" alt=""></div>
            <div class="item_number">12,000 ㎡</div>
            <div class="item_text">In-stock Warehouses</div>
        </div>
        <div class="item">
            <div class="item_icon"><img src="https://h5.elecbee.com/_nuxt/about-icon-5.D7dk-MZH.png" alt=""></div>
            <div class="item_number">24 Hours</div>
            <div class="item_text">Fast Shipping</div>
        </div>
    </div>
    <!-- OurStrengths -->
    <div class="about_OurStrengths">
        <h2 class="OurStrengths_title">{{ $t("about.our_strengths") }}</h2>
        <div class="OurStrengths_images"><img src="https://h5.elecbee.com/_nuxt/about-stock.Bl55I70z.png" alt=""></div>
        <div class="OurStrengths_text">
            <div>
                <h2>{{ $t("about.in_stock_inventory") }}</h2>
                <p>{{ $t("about.elecbee_in_stock_inventory") }}</p>
            </div>
            <div>
                <h2>QUANTITY & SECURITY</h2>
                <div class="text_images">
                    <img src="https://h5.elecbee.com/_nuxt/about-certificate-1.COwEO1YW.webp" alt="">
                    <img src="https://h5.elecbee.com/_nuxt/about-certificate-2.RTbR4vhO.webp" alt="">
                    <img src="https://h5.elecbee.com/_nuxt/about-certificate-3.rSZ74FP4.webp" alt="">
                </div>
                <p>{{ $t("about.elecbee_quantity_security") }}</p>
                <div class="OurStrengths_link"><a href="">{{ $t("about.view_certifications") }}</a></div>
                <img src="https://h5.elecbee.com/_nuxt/about-service.BXt1v6yU.png" alt="">
            </div>
            <div>
                <h2>{{ $t("about.service_team") }}</h2>
                <p>{{ $t("about.elecbee_service_team") }}</p>
            </div>
        </div>
    </div>
    <!-- end -->
</template>
<style scoped>
img {
    width: 100%;
}

/* 4 */
.about_OurStrengths {
    width: 100%;
    padding: 0px 12px 12px;
    margin-top: 18px;
}

.OurStrengths_title {
    position: relative;
    padding-left: 5.6vw;
    font-size: 20px;
    font-weight: 700;
    color: #111;
}

.OurStrengths_title::before {
    content: "";
    display: block;
    width: 5px;
    height: 100%;
    position: absolute;
    top: 0;
    left: 0;
    background-color: #FEC31F;
}

.OurStrengths_images {
    margin-top: 18px;
}

.OurStrengths_text>div:nth-child(1),
.OurStrengths_text>div:nth-child(2),
.OurStrengths_text>div:nth-child(3) {
    margin-top: 20px;
}

.OurStrengths_text>div:nth-child(1) h2,
.OurStrengths_text>div:nth-child(2) h2,
.OurStrengths_text>div:nth-child(3) h2 {
    font-size: 15px;
    font-weight: 600;
    display: inline-block;
    width: 100%;
    border-bottom: 1px solid #7D8086;
    padding-bottom: 3px;
}

.OurStrengths_text>div:nth-child(1) p,
.OurStrengths_text>div:nth-child(2) p,
.OurStrengths_text>div:nth-child(3) p {
    line-height: 2;
    font-size: 2.3vw;
    color: #232323;
    margin-top: 8px;
}

.text_images {
    display: flex;
    justify-content: space-between;
    align-items: flex-start;
    text-align: center;
    margin: 15px 0 0;
}

.text_images img {
    display: inline-block;
    width: calc(100% /3);
}

.OurStrengths_link {
    margin-top: 12px;
    margin-bottom: 12px;
    text-align: right;
}

.OurStrengths_link>a {
    color: #FEC31F;
    border-bottom: 1px solid #FEC31F;
    padding-bottom: 2px;
}

/* 3 */
.flex_row {
    display: flex;
    justify-content: space-between;
    align-items: flex-start;
    flex-wrap: nowrap;
}

.about_characteristic {
    width: 100%;
    padding: 16px 12px;
    margin-top: 18px;
    background-color: #F7F1E1;
}

.about_characteristic .item_text {
    font-size: 1.8vw;
    color: #999;
    width: 100%;
}

.about_characteristic .item_number {
    font-size: 2.2vw;
    color: #FEC31F;
    width: 100%;
    font-weight: 700;
    margin: 4px 0px;
}

.about_characteristic .item img {
    max-height: 20px;
    width: auto;
}

.about_characteristic .item {
    width: calc((100% - 12px) /5);
    text-align: center;
    display: flex;
    justify-content: center;
    flex-wrap: wrap;
}

/* 2 */
.about_wrappers {
    width: 100%;
    padding: 0px 12px;
    margin-top: 18px;
    overflow: hidden;
}

.about_wrappers p {
    line-height: 2;
}

.about_wrappers img {
    border-radius: 10px;
    display: inline-block;
    margin-top: 12px;
}

/* 1 */
.about_Banner {
    width: 100%;
    position: relative;
    border-radius: 10px;
    overflow: hidden;
    height: 400px;
    margin-top: 15px;
    padding: 0px 12px;
}

.bannerImages {
    height: 100%;
}

.bannerImages img {
    height: 100%;
}

.about_Text {
    position: absolute;
    top: 10%;
    right: 10%;
    text-align: right;
    width: 50%;
}

.about_Text h2 {
    color: #232323;
    font-size: 6vw;
    font-weight: 600;
    line-height: 1.3;
    border-bottom: 1px solid #7D8086;
    padding-bottom: 6px;
}

.about_Text p {
    color: #6D7073;
    font-size: 2vw;
    line-height: 1.8;
    margin-top: 12px;
    width: 64%;
    margin-left: auto;
}
</style>