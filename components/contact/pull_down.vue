<template>
    <div class="custom-select">
        <label v-if="label" class="custom-select__label">{{ label }}</label>
        <div class="custom-select__input-container" @click="handleContainerClick">
            <input ref="input" type="text" :value="displayValue" :placeholder="placeholder" @input="handleInput"
                @focus="handleFocus" @blur="() => { }" class="custom-select__input" :readonly="props.readonly" />
            <span class="custom-select__arrow">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                    <path d="M7 10L12 15L17 10" stroke="#999" stroke-width="2" stroke-linecap="round" />
                </svg>
            </span>
        </div>
        <div v-show="showDropdown" class="custom-select__dropdown">
            <ul class="custom-select__list">
                <li v-for="item in options" :key="getItemKey(item)" class="custom-select__option"
                    @click="selectOption(item)">
                    {{ getItemDisplay(item) }}
                </li>
            </ul>
        </div>
    </div>
</template>

<script setup>
import { ref, computed, onMounted, onUnmounted } from 'vue'

const props = defineProps({
    modelValue: {
        type: [String, Number, Object],
        default: ''
    },
    options: {
        type: Array,
        required: true,
        validator: (value) => {
            return Array.isArray(value) && value.every(item =>
                typeof item === 'string' ||
                typeof item === 'number' ||
                (typeof item === 'object' && item !== null)
            )
        }
    },
    label: {
        type: String,
        default: ''
    },
    placeholder: {
        type: String,
        default: '请选择...'
    },
    readonly: {
        type: Boolean,
        default: false
    },
    displayKey: {
        type: String,
        default: 'name'
    },
    valueKey: {
        type: String,
        default: 'code'
    }
})

const emit = defineEmits(['update:modelValue', 'change'])

const showDropdown = ref(false)
const input = ref(null)
const displayValue = computed(() => {
    if (!props.modelValue) return ''
    if (typeof props.modelValue === 'string' || typeof props.modelValue === 'number') {
        return props.modelValue
    }
    if (typeof props.modelValue === 'object' && props.modelValue !== null) {
        return props.modelValue[props.displayKey] || ''
    }

    return ''
})
const getItemDisplay = (item) => {
    if (typeof item === 'string' || typeof item === 'number') {
        return item
    }
    return item[props.displayKey] || ''
}
const getItemKey = (item) => {
    if (typeof item === 'string' || typeof item === 'number') {
        return item
    }
    return item[props.valueKey] || JSON.stringify(item)
}
const getItemValue = (item) => {
    if (typeof item === 'string' || typeof item === 'number') {
        return item
    }
    return item[props.valueKey] ? item : item[props.valueKey]
}
const handleContainerClick = () => {
    if (props.readonly) {
        showDropdown.value = !showDropdown.value
    } else {
        if (input.value) {
            input.value.focus()
        }
    }
}
const handleInput = (e) => {
    if (props.readonly) return
    emit('update:modelValue', e.target.value)
}
const handleFocus = () => {
    if (!props.readonly) {
        showDropdown.value = true
    }
}
const selectOption = (item) => {
    const selectedValue = getItemValue(item)
    const index = props.options.indexOf(item)
    emit('update:modelValue', selectedValue)
    emit('change', {
        value: selectedValue,
        item: item,
        displayText: getItemDisplay(item),
        index, index
    })
    showDropdown.value = false
    if (input.value && !props.readonly) {
        input.value.focus()
    }
}
const handleClickOutside = (e) => {
    const path = e.composedPath?.() || []
    const isClickInside = path.includes(input.value) || path.includes(document.currentScript)

    if (!isClickInside) {
        showDropdown.value = false
    }
}
onMounted(() => {
    if (typeof window !== 'undefined') {
        document.addEventListener('click', handleClickOutside)
    }
})

onUnmounted(() => {
    if (typeof window !== 'undefined') {
        document.removeEventListener('click', handleClickOutside)
    }
})
</script>

<style lang="scss" scoped>
$border-color: #f0f0f0;
$border-focus: #ffc107;
$background: #fff;
$text-color: #333;
$hover-bg: #f8f9fa;
$border-radius: 6px;
$font-size: 14px;
$shadow: 0 2px 8px rgba(0, 0, 0, 0.1);

.custom-select {
    position: relative;
    width: 100%;
    font-size: $font-size;

    &__label {
        display: block;
        margin-bottom: 8px;
        color: #666;
        font-weight: 500;
    }

    &__input-container {
        position: relative;
        border: 1px solid $border-color;
        border-radius: $border-radius;
        overflow: hidden;
        background: $background;
        cursor: pointer;
        transition: border-color 0.2s ease;

        &:focus-within {
            outline: none;
            // border-color: $border-focus;
        }
    }

    &__input {
        width: 100%;
        padding: 12px 16px;
        border: none;
        background: transparent;
        outline: none;
        font-size: inherit;
        line-height: 1.4;
        caret-color: #333;

        &:disabled {
            opacity: 0.6;
            cursor: not-allowed;
        }
    }

    &__arrow {
        position: absolute;
        right: 16px;
        top: 50%;
        transform: translateY(-50%);
        pointer-events: none;
        color: #999;
        width: 16px;
        height: 16px;
    }

    &__list {
        position: absolute;
        top: 100%;
        left: 0;
        right: 0;
        background: $background;
        border: 1px solid $border-color;
        border-top: none;
        border-radius: 0 $border-radius $border-radius $border-radius;
        box-shadow: $shadow;
        z-index: 1000;
        max-height: 120px;
        overflow-y: auto;
        margin-top: 0px;

        &::-webkit-scrollbar {
            width: 0;
            height: 0;
            display: none;
        }

        scrollbar-width: none;
        -ms-overflow-style: none;
    }

    &__list {
        list-style: none;
        padding: 0;
        margin: 0;
    }

    &__option {
        padding: 12px 16px;
        border-bottom: 1px solid #eee;
        color: $text-color;
        font-weight: 400;
        font-size: 16px;
        cursor: pointer;
        transition: background 0.1s ease;

        &:hover {
            background: $hover-bg;
        }

        &:last-child {
            border-bottom: none;
        }
    }
}
</style>