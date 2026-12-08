<script setup lang="tsx">
import { ref } from 'vue';
import ModelChild from './ModelChild.vue';

const narrow = ref<1 | 2>(1);
</script>

<template>
	<ModelChild v-model="narrow" />
</template>
