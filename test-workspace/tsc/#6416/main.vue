<script setup lang="ts">
import { ref } from 'vue';
import Child from './Child.vue';
import {
	CountChild,
	GenericFunctional,
	LabelChild,
	OptionalProps,
	Overloaded,
	Overloaded3,
	plainCountChild,
} from './functions';
import GenericChild from './GenericChild.vue';
import { ConstructAndCall, LibButton, WithInstall } from './library';
import OptionsChild from './OptionsChild.vue';

const flag = ref(true);
const rows = ref([{ id: 'a' }]);
</script>

<template>
	<!-- `checkUnknownProps: false` accepts unknown props and listeners on every kind of component -->
	<Child :count="1" unknown-prop="x" @unknown-event="() => {}" />
	<GenericChild :items="rows" unknown-prop="x" @pick="item => item.id.length" />
	<OptionsChild :count="1" unknown-prop="x" @unknown-event="() => {}" />
	<LibButton size="small" unknown-prop="x" />
	<LabelChild label="a" unknown-prop="x" />
	<GenericFunctional :value="rows" :check="value => value[0]!.id.length > 0" unknown-prop="x" />
	<OptionalProps />
	<OptionalProps unknown-prop="x" />
	<WithInstall :size="1" unknown-prop="x" />
	<ConstructAndCall :a="1" unknown-prop="x" />
	<Overloaded label="a" />
	<Overloaded3 :active="true" />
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
	<WithInstall :size="'one'" unknown-prop="x" />
	<!-- @vue-expect-error -->
	<ConstructAndCall :a="'one'" />

	<!-- the value of an unknown prop is still checked -->
	<!-- @vue-expect-error -->
	<Child :count="1" :unknown-prop="missingValue" />

	<!-- an overloaded function keeps its signatures without it -->
	<!-- @vue-expect-error -->
	<Overloaded label="a" unknown-prop="x" />
	<!-- @vue-expect-error -->
	<Overloaded3 :active="true" unknown-prop="x" />

	<!-- a union of functions does not get it -->
	<!-- @vue-expect-error -->
	<component :is="flag ? LabelChild : CountChild" label="a" unknown-prop="x" />
	<!-- @vue-expect-error -->
	<component :is="flag ? LabelChild : CountChild" label="a" :count="'one'" />
	<!-- @vue-expect-error -->
	<component :is="flag ? LabelChild : plainCountChild" label="a" :count="'one'" />
	<!-- @vue-expect-error -->
	<component :is="flag ? Child : LabelChild" label="a" :count="'one'" />

	<!-- native elements are not affected -->
	<!-- @vue-expect-error -->
	<div unknown-attr="x" />
</template>
