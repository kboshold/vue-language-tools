<script setup lang="ts">
import { ref } from 'vue';
import Child from './Child.vue';
import {
	CountChild,
	GenericFunctional,
	LabelChild,
	Overloaded,
	Overloaded3,
	plainCountChild,
} from './functions';
import GenericChild from './GenericChild.vue';
import { LibButton } from './library';
import OptionsChild from './OptionsChild.vue';

const flag = ref(true);
const rows = ref([{ id: 'a' }]);
</script>

<template>
	<!-- `componentProps` accepts unknown props and listeners on every kind of component -->
	<Child :count="1" unknown-prop="x" @unknown-event="() => {}" />
	<GenericChild :items="rows" unknown-prop="x" @pick="item => item.id.length" />
	<OptionsChild :count="1" unknown-prop="x" @unknown-event="() => {}" />
	<LibButton size="small" unknown-prop="x" />
	<LabelChild label="a" unknown-prop="x" />
	<GenericFunctional :value="rows" :check="value => value[0]!.id.length > 0" unknown-prop="x" />
	<Overloaded label="a" unknown-prop="x" />
	<Overloaded :count="1" unknown-prop="x" />
	<Overloaded3 label="a" unknown-prop="x" />
	<Overloaded3 :active="true" unknown-prop="x" />
	<component :is="flag ? LabelChild : CountChild" label="a" :count="1" />
	<component :is="flag ? Child : LabelChild" label="a" :count="1" unknown-prop="x" />

	<!-- declared props and emits keep their types -->
	<!-- @vue-expect-error -->
	<Child :count="'one'" unknown-prop="x" />
	<!-- @vue-expect-error -->
	<Child unknown-prop="x" />
	<!-- @vue-expect-error -->
	<Child :count="1" @save="(id: string) => id" />
	<!-- @vue-expect-error -->
	<GenericChild :items="rows" :selected="{ id: 1 }" unknown-prop="x" />
	<!-- @vue-expect-error -->
	<OptionsChild :count="'one'" unknown-prop="x" />
	<!-- @vue-expect-error -->
	<LibButton size="huge" unknown-prop="x" />
	<!-- @vue-expect-error -->
	<LabelChild :label="1" unknown-prop="x" />
	<!-- @vue-expect-error -->
	<GenericFunctional :value="1" :check="value => value.length > 0" unknown-prop="x" />
	<!-- @vue-expect-error -->
	<Overloaded :count="'one'" unknown-prop="x" />
	<!-- @vue-expect-error -->
	<Overloaded3 :active="1" unknown-prop="x" />

	<!-- a function member of a union does not take a wrong value for a prop that another member declares -->
	<!-- @vue-expect-error -->
	<component :is="flag ? LabelChild : CountChild" label="a" :count="'one'" />
	<!-- @vue-expect-error -->
	<component :is="flag ? LabelChild : plainCountChild" label="a" :count="'one'" />
	<!-- @vue-expect-error -->
	<component :is="flag ? Child : LabelChild" label="a" :count="'one'" />

	<!-- `elementAttrs` accepts unknown attributes on native elements; declared ones keep their types -->
	<div unknown-attr="x" />
	<!-- @vue-expect-error -->
	<a :href="1" unknown-attr="x">x</a>
</template>
