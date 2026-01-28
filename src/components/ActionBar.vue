<template>
  <div class="action-bar">
    <button class="action-btn" @click="$emit('back')" title="返回牌阵选择">
      <span class="btn-icon">←</span>
      <span class="btn-text">返回</span>
    </button>

    <button class="action-btn" @click="$emit('reset')" title="重置当前牌阵">
      <span class="btn-icon">↻</span>
      <span class="btn-text">重置</span>
    </button>

    <button class="action-btn" @click="$emit('save')" title="保存为图片">
      <span class="btn-icon">💾</span>
      <span class="btn-text">保存图片</span>
    </button>
  </div>
</template>

<script setup>
defineEmits(['back', 'reset', 'save'])
</script>

<style scoped>
.action-bar {
  position: fixed;
  bottom: 30px;
  left: 50%;
  transform: translateX(-50%);
  display: flex;
  gap: 20px;
  padding: 15px 30px;
  background: var(--bg-primary);
  border: 1px solid var(--border-color);
  border-radius: 50px;
  box-shadow: 0 4px 12px var(--shadow-medium);
  z-index: 100;
}

.action-btn {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 10px 20px;
  background: var(--bg-secondary);
  border: 1px solid var(--border-color);
  border-radius: 25px;
  color: var(--text-primary);
  font-size: 14px;
  font-weight: 500;
  transition: all 0.3s ease;
  cursor: pointer;
}

.action-btn:hover {
  background: var(--accent);
  color: white;
  border-color: var(--accent);
  transform: translateY(-2px);
  box-shadow: 0 4px 8px var(--shadow-light);
}

.action-btn:active {
  transform: translateY(0);
}

.btn-icon {
  font-size: 18px;
  line-height: 1;
}

.btn-text {
  line-height: 1;
}

/* 响应式 */
@media (max-width: 768px) {
  .action-bar {
    bottom: 20px;
    gap: 10px;
    padding: 10px 20px;
  }

  .action-btn {
    padding: 8px 15px;
    font-size: 13px;
  }

  .btn-icon {
    font-size: 16px;
  }
}
</style>
