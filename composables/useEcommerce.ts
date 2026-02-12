import { ref, onMounted, onBeforeUnmount, onServerPrefetch } from 'vue'
import store from '@/store';
declare const zaraz: any;
function shouldTrack() {
    const baseUrl = import.meta.env.VITE_BASE_URL;

    console.log('baseUrl',baseUrl)
    console.log('window.location.origin',window.location.origin + '/')

    return window.location.origin === baseUrl;
}

function trackProductViewed(
    product: { 
        currency: string; 
        value: number;
        items: Array<{
            item_id: string; 
            item_name: string;
            product_id: string;
            category: string; 
            category2: string; 
            category3: string; 
            category4: string; 
            category5: string; 
            price: number;
            quantity: number;
        }>
    }) {
        console.log('view_item',product);
        const zarazStore = store();
        if (shouldTrack()) {
            console.log(zarazStore.zaraz.zarazsData.view_item, product);

            zaraz.ecommerce(zarazStore.zaraz.zarazsData.view_item, product);
        }
}

function trackProductListViewed(products: Array<{ products: any; }>) {
    const zarazStore = store();
    if (shouldTrack()) {
        console.log(zarazStore.zaraz.zarazsData.view_item_list, products);

        zaraz.ecommerce(zarazStore.zaraz.zarazsData.view_item_list, products)
    }
}

function trackProductSearched(products: {
    search_term: string;
}) {
    console.log('view_search_results',products);
    const zarazStore = store();
    if (shouldTrack()) {
        console.log(zarazStore.zaraz.zarazsData.search_item, products);

        zaraz.ecommerce(zarazStore.zaraz.zarazsData.search_item, products);
    }
}

function trackProductAdd(products: {
    currency: string;
    value: number;
    action_source: string;
    products: Array<{
        item_id: string;
        product_id: string; 
        item_list_name: string;
        name: string;
        price: number;
        quantity: number;
    }>
}) {
    console.log('add_to_cart',products);
    const zarazStore = store();
    if (shouldTrack()) {
        
        zaraz.ecommerce(zarazStore.zaraz.zarazsData.add_to_cart, products);
    }
}

function trackOrderCompleted(products: {
    checkout_id: string;
    order_id: string;
    total: number,
    shipping: number,
    tax: string;
    discount: string;
    coupon: string;
    currency: string;
    products: any,
}) {
    const zarazStore = store();
    if (shouldTrack()) {
        console.log(zarazStore.zaraz.zarazsData.order_completed
            , products);
        zaraz.ecommerce(zarazStore.zaraz.zarazsData.order_completed
            , products);
    }
}

function zarazOrderCompleted(products: {
    checkout_id: string;
    order_id: string;
    total: number,
    shipping: number,
    tax: string;
    discount: string;
    coupon: string;
    currency: string;
    products: any,
}) {
    const zarazStore = store();
    if (shouldTrack()) {
        console.log(zarazStore.zaraz.zarazsData.purchase, products);
        zaraz.ecommerce(zarazStore.zaraz.zarazsData.purchase, products);
    }
}

function trackProductWishlist(products: {
    currency: string;
    value: number;
    items: Array<{
        item_id: string; 
        item_name: string;
        product_id: string;
        price: number;
        quantity: number;
    }>
}) {
    console.log('add_to_wishlist',products);
    const zarazStore = store();
    if (shouldTrack()) {
        console.log(zarazStore.zaraz.zarazsData.add_to_wishlist, products);

        zaraz.ecommerce(zarazStore.zaraz.zarazsData.add_to_wishlist, products);
    }
}

function trackCartViewed(products: any) {
    console.log('view_cart',products);
    const zarazStore = store();
    if (shouldTrack()) {
        console.log(zarazStore.zaraz.zarazsData.view_cart, products);

        zaraz.ecommerce(zarazStore.zaraz.zarazsData.view_cart, products);
    }
}

function trackCheckoutStarted(products: {
    currency: string;
    value: number | string;
    action_source: string;
    items: Array<{
      item_id: string; 
      item_name: string;
      price: number;
      quantity: number;
    }>
  }) {
    console.log('begin_checkout',products);
    const zarazStore = store();
    if (shouldTrack()) {
        console.log(zarazStore.zaraz.zarazsData.begin_checkout, products);

        zaraz.ecommerce(zarazStore.zaraz.zarazsData.begin_checkout, products);
    }
}

function trackCheckoutStepCompleted(products: {
    total: string;
    currency: string;
}) {
    const zarazStore = store();
    if (shouldTrack()) {
        console.log(zarazStore.zaraz.zarazsData.checkout_step_viewed, products);

        zaraz.ecommerce(zarazStore.zaraz.zarazsData.checkout_step_viewed, products);
    }
}

function trackProductClick(product: {
    product_id: string;
    sku: string;
    category: string;
    name: string;
    brand: string;
    price: string;
    position: number;
}) {
    const zarazStore = store();
    if (shouldTrack()) {
        console.log(zarazStore.zaraz.zarazsData.product_clicked, product);

        zaraz.ecommerce(zarazStore.zaraz.zarazsData.product_clicked, product);
    }
}

function trackRfqSubmit(products: any) {
    const zarazStore = store();
    if (shouldTrack()) {
        console.log(zarazStore.zaraz.zarazsData.rfq_submitted, { products });

        zaraz.ecommerce(zarazStore.zaraz.zarazsData.rfq_submitted, { products });
    }
}

function trackRfqSubmiting(products: any) {
    const zarazStore = store();
    if (shouldTrack()) {
        console.log(zarazStore.zaraz.zarazsData.rfq_submitting, { products });

        zaraz.ecommerce(zarazStore.zaraz.zarazsData.rfq_submitting, { products });
    }
}

function trackRfqAdd(products: any) {
    const zarazStore = store();
    if (shouldTrack()) {
        console.log(zarazStore.zaraz.zarazsData.product_added_to_rfq, { products });

        zaraz.ecommerce(zarazStore.zaraz.zarazsData.product_added_to_rfq, { products });
    }
}

function productRemoved(products: {
    product_id: string;
    sku: string;
    name: string;
    brand: string;
    price: number;
    quantity: number;
}) {
    const zarazStore = store();
    if (shouldTrack()) {
        console.log(zarazStore.zaraz.zarazsData.remove_from_cart, { products });
        zaraz.ecommerce(zarazStore.zaraz.zarazsData.remove_from_cart, { products });
    }
}

function addPaymentInfo(products: {
    total: string,
    currency: string,
    payment_type: string
}) {
    const zarazStore = store();
    if (shouldTrack()) {
        console.log(zarazStore.zaraz.zarazsData.add_payment_info, { products });
        zaraz.ecommerce(zarazStore.zaraz.zarazsData.add_payment_info, { products });
    }
}

function shippingInfoEntered(products: {
    total: string,
    currency: string,
    payment_type: string
}) {
    const zarazStore = store();
    if (shouldTrack()) {
        console.log(zarazStore.zaraz.zarazsData.shipping_info_entered, { products });
        zaraz.ecommerce(zarazStore.zaraz.zarazsData.shipping_info_entered, { products });
    }
}



export function useEcommerce() {
    return {
        trackProductViewed,
        trackProductListViewed,
        trackProductSearched,
        trackProductAdd,
        trackOrderCompleted,
        trackProductWishlist,
        trackCartViewed,
        trackCheckoutStarted,
        trackCheckoutStepCompleted,
        trackProductClick,
        trackRfqSubmit,
        trackRfqSubmiting,
        trackRfqAdd,
        productRemoved,
        addPaymentInfo,
        zarazOrderCompleted,
        shippingInfoEntered
    };
}