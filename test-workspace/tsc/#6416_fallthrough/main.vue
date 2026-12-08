<!-- @fallthroughAttributes true -->
<script setup lang="ts">
import ComponentRoot from './ComponentRoot.vue';
import NativeRoot from './NativeRoot.vue';

function onNumber(value: number) {
	return value;
}
</script>

<template>
	<!-- the attributes that fall through keep their types -->
	<ComponentRoot note="a" title="a" unknown-prop="x" />
	<!-- @vue-expect-error -->
	<ComponentRoot :title="1" />
	<NativeRoot note="a" title="a" unknown-prop="x" @click="() => {}" />
	<!-- @vue-expect-error -->
	<NativeRoot :title="1" />
	<!-- @vue-expect-error -->
	<NativeRoot :style="1" />
	<!-- @vue-expect-error -->
	<NativeRoot @click="onNumber" />
</template>
