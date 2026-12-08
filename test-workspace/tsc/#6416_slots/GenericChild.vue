<script setup lang="ts" generic="T">
defineProps<{ items: T[] }>();
defineSlots<{ default(props: { item: T }): unknown }>();
</script>
