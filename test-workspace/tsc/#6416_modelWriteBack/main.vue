<script setup lang="ts">
import { computed, ref } from 'vue';
import ModelChild from './ModelChild.vue';

const amount = ref(1);
const narrow = ref<1 | 2>(1);
const double = computed(() => amount.value * 2);
</script>

<template>
	<!-- `modelWriteBack: any` accepts a target narrower than the emitted value -->
	<ModelChild v-model="amount" />
	<ModelChild v-model="narrow" />
	<!-- a readonly target stays an error -->
	<!-- @vue-expect-error -->
	<ModelChild v-model="double" />
	<!-- the prop is still checked -->
	<!-- @vue-expect-error -->
	<ModelChild :model-value="'one'" />
</template>
