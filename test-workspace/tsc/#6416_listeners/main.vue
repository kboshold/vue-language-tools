<script setup lang="ts">
import Child from './Child.vue';
</script>

<template>
	<Child :count="1" @unknown-event="() => {}" />
	<!-- @vue-expect-error -->
	<Child :count="1" unknown-prop="x" />
	<!-- @vue-expect-error -->
	<Child :count="1" @save="(id: string) => id" @unknown-event="() => {}" />
</template>
