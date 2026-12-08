<script setup lang="ts">
import { ref } from 'vue';
import Child from './Child.vue';

const narrow = ref<1 | 2>(1);
</script>

<template>
	<!-- without `VueTemplateExtensions` members, templates are checked strictly -->
	<!-- @vue-expect-error -->
	<Child v-model="narrow" />
	<!-- @vue-expect-error -->
	<Child :model-value="1" unknown-prop="x" />
	<!-- @vue-expect-error -->
	<div unknown-attr="x" />
	<Child :model-value="1">
		<!-- @vue-expect-error -->
		<template #unknown>x</template>
	</Child>
</template>
