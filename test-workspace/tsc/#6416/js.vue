<script setup>
// @ts-check
import Child from './Child.vue';
</script>

<template>
	<Child :count="1" unknown-prop="x" @unknown-event="() => {}" />
	<!-- @vue-expect-error -->
	<Child :count="'one'" unknown-prop="x" />
</template>
