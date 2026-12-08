import { type FunctionalComponent, h, type VNode } from 'vue';

export const LabelChild: FunctionalComponent<{ label: string }> = props => h('span', props.label);
export const CountChild: FunctionalComponent<{ count: number }> = props => h('span', props.count);

export function plainCountChild(props: { count: number }) {
	return h('span', props.count);
}

export function OptionalProps(props?: { label: string }) {
	return h('span', props?.label);
}

export function GenericFunctional<T>(props: { value: T; check: (value: T) => boolean }) {
	return h('span', String(props.check(props.value)));
}

export declare function Overloaded(props: { label: string }): VNode;
export declare function Overloaded(props: { count: number }): VNode;

export declare function Overloaded3(props: { label: string }): VNode;
export declare function Overloaded3(props: { count: number }): VNode;
export declare function Overloaded3(props: { active: boolean }): VNode;
