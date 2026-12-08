<script setup lang="ts">
import { computed, ref } from 'vue';

declare module 'vue' {
	export interface GlobalComponents {
		MyInput: new () => { $props: { value?: string | number } };
	}
}
import ModelChild from './ModelChild.vue';

const narrow = ref<1 | 2>(1);
const double = computed(() => narrow.value * 2);
const text = ref('a');
declare const box: { value: never };
</script>

<template>
	<!-- with `strictVModel: false`, the type that the component writes back is not checked against the target -->
	<ModelChild v-model="narrow" />
	<ModelChild v-model="box.value" />
	<!-- and so is the value that a tag of `vModelPropName` writes back -->
	<my-input v-model="text" />
	<!-- the value is still checked as a prop, and a readonly target is reported -->
	<!-- @vue-expect-error -->
	<ModelChild v-model="text" />
	<!-- @vue-expect-error -->
	<ModelChild v-model="double" />
	<!-- @vue-expect-error -->
	<ModelChild v-model="unknownVariable" />
</template>
