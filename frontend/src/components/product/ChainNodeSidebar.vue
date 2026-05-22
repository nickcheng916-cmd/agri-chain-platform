<template>
  <div class="chain-sidebar">
    <div class="sidebar-title">产业链节点</div>
    <div
      v-for="node in nodes"
      :key="node.id"
      class="chain-node-item"
      :class="{ active: activeNodeId === node.id }"
      @click="$emit('select-node', node)"
    >
      <div class="node-icon">{{ getNodeIcon(node.type) }}</div>
      <div class="node-info">
        <div class="node-name">{{ node.name }}</div>
        <div class="node-example">{{ node.example }}</div>
      </div>
      <div class="node-order">{{ node.order }}/6</div>
    </div>
  </div>
</template>

<script setup>
defineProps({
  nodes: { type: Array, default: () => [] },
  activeNodeId: { type: String, default: '' }
})

defineEmits(['select-node'])

function getNodeIcon(type) {
  const icons = {
    seed: '🌱',
    fresh: '🌿',
    primary: '🔪',
    deep: '🏭',
    peripheral: '📦',
    combo: '🎁'
  }
  return icons[type] || '📌'
}
</script>

<style scoped>
.sidebar-title {
  font-size: 15px;
  font-weight: 700;
  color: var(--color-text);
  margin-bottom: 8px;
  padding-left: 2px;
}

.node-name {
  font-size: 13px;
  font-weight: 600;
  line-height: 1.3;
}

.node-example {
  font-size: 11px;
  color: var(--color-text-light);
  margin-top: 2px;
  line-height: 1.3;
}

@media (max-width: 768px) {
  .chain-sidebar {
    flex-direction: row;
    overflow-x: auto;
    gap: 8px;
    padding-bottom: 8px;
  }

  .sidebar-title {
    display: none;
  }

  .chain-node-item {
    flex-shrink: 0;
    min-width: 120px;
    padding: 8px 12px;
  }

  .node-order {
    display: none;
  }
}
</style>
