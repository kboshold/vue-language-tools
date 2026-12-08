<script setup lang="ts">
defineModel<number>({ required: true });
defineSlots<{ default(props: { item: { id: number } }): unknown }>();
</script>
