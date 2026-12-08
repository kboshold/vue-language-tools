<script setup lang="ts">
import Child from './Child.vue';
import GenericChild from './GenericChild.vue';
</script>

<template>
	<!-- `componentSlots` accepts unknown slots on a non-generic SFC -->
	<Child>
		<template #unknown="{ anything }">{{ anything.nested }}</template>
	</Child>
	<!-- declared slots keep their types -->
	<Child>
		<template #default="{ item }">
			<!-- @vue-expect-error -->
			{{ item.nope }}
		</template>
	</Child>
	<!-- a generic SFC takes only its own slots, as in vue-tsc 3 -->
	<GenericChild :items="[1]">
		<!-- @vue-expect-error -->
		<template #unknown>x</template>
	</GenericChild>
</template>
