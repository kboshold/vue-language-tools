<!-- @fallthroughAttributes true -->
<script setup lang="ts">
import Inner from './Inner.vue';

defineProps<{ note?: string }>();
</script>

<template>
	<Inner />
</template>
