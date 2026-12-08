<script lang="ts">
import { defineComponent } from 'vue';

export default defineComponent({
	props: { count: { type: Number, required: true } },
	emits: { done: (value: number) => value > 0 },
});
</script>
