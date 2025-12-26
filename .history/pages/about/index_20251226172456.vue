<script setup>
import { ref, reactive } from 'vue'
import { useRouter, useRoute, onBeforeRouteUpdate } from "vue-router"
import { useI18n } from 'vue-i18n'
const { t } = useI18n()
useHead({
    title: () => t('seo.about.title'),
    meta: [
        { name: 'description', content: () => t('seo.about.description') },
        { name: 'keywords', content: () => t('seo.about.keywords') }
    ],
    link: [
        { rel: 'canonical', href: 'https://www.elecbee.com/' + useI18n().locale.value + '/about' }
    ]
})
</script>

<template enter-class="">
    <!-- banner -->
    <div class="about_Banner">
        <div class="bannerImages"><img src="../../assets/images/about/about-us.png" alt=""></div>
        <div class="about_Text">
            <p>{{ $t('about.we_make_it_happen') }}</p>
            <h1>{{ $t('about.your_global_electronic_components_factory_online') }}</h1>

        </div>
    </div>
    <!-- wrappers -->
    <div class="about_wrappers">
        <p class="txt" v-html="$t('about.elecbee_about_introduction').replace('ELECBEE', '<strong>ELECBEE</strong>')" />
        <img src="../../assets/images/about/about-elecbee.DY7eFmmM.png" alt="">
    </div>
    <!-- characteristic -->
    <div class="about_characteristic flex_row">
        <div class="item">
            <div class="item_icon"><img src="../../assets/images/about/about-icon-1.BYvWLNpr.png" alt=""></div>
            <div class="item_number">1,800,000 +</div>
            <div class="item_text">{{ $t("about.registered_users") }}</div>
        </div>
        <div class="item">
            <div class="item_icon"><img src="../../assets/images/about/about-icon-2.BJ09xweI.png" alt=""></div>
            <div class="item_number">3,000 +</div>
            <div class="item_text">{{ $t("about.daily_orders") }}</div>
        </div>
        <div class="item">
            <div class="item_icon"><img src="../../assets/images/about/about-icon-3.DBBOpH0p.png" alt=""></div>
            <div class="item_number">100,000 +</div>
            <div class="item_text">{{ $t("about.products") }}</div>
        </div>
        <div class="item">
            <div class="item_icon"><img src="../../assets/images/about/about-icon-4.CfijboTE.png" alt=""></div>
            <div class="item_number">12,000 ㎡</div>
            <div class="item_text">{{ $t("about.in_stock_warehouses") }}</div>
        </div>
        <div class="item">
            <div class="item_icon"><img src="../../assets/images/about/about-icon-5.D7dk-MZH.png" alt=""></div>
            <div class="item_number">24 Hours</div>
            <div class="item_text">{{ $t("about.fast_shipping") }}</div>
        </div>
    </div>
    <!-- OurStrengths -->
    <div class="about_OurStrengths">
        <h2 class="OurStrengths_title">{{ $t("about.our_strengths") }}</h2>
        <div class="OurStrengths_images"><img src="../../assets/images/about/about-stock.Bl55I70z.png" alt=""></div>
        <div class="OurStrengths_text">
            <div>
                <h3>{{ $t("about.in_stock_inventory") }}</h3>
                <p class="txt"
                    v-html="$t('about.elecbee_in_stock_inventory').replace('ELECBEE', '<strong>ELECBEE</strong>')" />
            </div>
            <div>
                <h3> {{ $t("about.quantity_security") }}</h3>
                <div class="text_images">
                    <img src="../../assets/images/about/about-certificate-1.COwEO1YW.png" alt="">
                    <img src="../../assets/images/about/about-certificate-2.RTbR4vhO.png" alt="">
                    <img src="../../assets/images/about/about-certificate-3.rSZ74FP4.png" alt="">
                </div>
                <p class="txt"
                    v-html="$t('about.elecbee_quantity_security').replace('ELECBEE', '<strong>ELECBEE</strong>')" />
                <div class="OurStrengths_link"></div>
                <img src="../../assets/images/about/about-service.BXt1v6yU.png" alt="">
            </div>
            <div>
                <h3>{{ $t("about.service_team") }}</h3>
                <p class="txt"
                    v-html="$t('about.elecbee_service_team').replace('ELECBEE', '<strong>ELECBEE</strong>')" />
            </div>
        </div>
    </div>
    <!-- end -->
</template>
<style scoped lang="scss">
img {
    width: 100%;
}

:deep(.tits) {
    font-family: 'MiSans', Medium !important;
}

.txt {
    text-indent: 20px;
}

/* 4 */
.about_OurStrengths {
    width: 100%;
    padding: 0px 20px 50px;
    margin-top: 40px;
}

.OurStrengths_title {
    position: relative;
    padding-left: 22px;
    font-weight: 600;
    font-size: 32px;
    line-height: 1;
    color: #333333;
}

.OurStrengths_title::before {
    content: "";
    display: block;
    width: 10px;
    height: 100%;
    position: absolute;
    top: 0;
    left: 0;
    background-color: #FEC31F;
}

.OurStrengths_images {
    margin-top: 28px;
}

.OurStrengths_text>div:nth-child(1) h3,
.OurStrengths_text>div:nth-child(2) h3,
.OurStrengths_text>div:nth-child(3) h3 {
    font-weight: 600;
    font-size: 28px;
    color: #333333;
    margin-top: 32px;
    border-bottom: 1px solid #B3B3B3;
    padding-bottom: 16px;
}

.OurStrengths_text>div:nth-child(1) p,
.OurStrengths_text>div:nth-child(2) p,
.OurStrengths_text>div:nth-child(3) p {
    font-weight: 500;
    font-size: 20px;
    color: #535353;
    line-height: 30px;
    font-style: normal;
    text-transform: none;
    margin-top: 16px;
}

.text_images {
    display: flex;
    justify-content: space-between;
    align-items: flex-start;
    text-align: center;
    margin: 30px 0 0;
}

.text_images img {
    display: inline-block;
    width: calc(100% /3);
}

.OurStrengths_link {
    margin-top: 20px;
    margin-bottom: 32px;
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
    font-size: 10px;
    color: #999999;
    font-weight: 400;
    width: 100%;
}

.about_characteristic .item_number {
    font-weight: 600;
    font-size: 16px;
    color: #232323;
    width: 100%;
    margin: 9px 0px 2px;
}

.about_characteristic .item img {
    height: 40px;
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
    overflow: hidden;
}

.about_wrappers p {
    line-height: 2;
    font-weight: 500;
    font-size: 20px;
    color: #535353;
    line-height: 30px;
    margin: 32px 0;
    font-style: normal;
    text-transform: none;
}

.about_wrappers img {
    width: 100%;
    height: auto;
    border-radius: 10px;
    display: inline-block;
}

/* 1 */
.about_Banner {
    width: 100%;
    position: relative;
    border-radius: 10px;
    overflow: hidden;
    height: 314px;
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

.about_Text p {
    color: #232323;
    font-size: 6vw;
    font-weight: 600;
    line-height: 1.3;
    border-bottom: 1px solid #7D8086;
    padding-bottom: 6px;
}

.about_Text h1 {
    color: #6D7073;
    font-size: 2vw;
    line-height: 1.8;
    margin-top: 12px;
    width: 64%;
    margin-left: auto;
}
</style>