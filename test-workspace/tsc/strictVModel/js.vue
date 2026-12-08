<script setup>
// @ts-check
import { computed, ref } from 'vue';
import ModelChild from './ModelChild.vue';

const narrow = ref(/** @type {1 | 2} */ (1));
const double = computed(() => narrow.value * 2);
</script>

<template>
	<ModelChild v-model="narrow" />
	<!-- @vue-expect-error -->
	<ModelChild v-model="double" />
</template>
