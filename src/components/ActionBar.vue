<template>
  <!-- 左上角按钮组 -->
  <div class="action-group action-group--left">
    <button class="action-btn" @click="$emit('back')" title="返回牌阵选择">
      <span class="btn-icon">←</span>
      <span class="btn-text">返回</span>
    </button>

    <button class="action-btn" @click="$emit('reset')" title="重置当前牌阵">
      <span class="btn-icon">↻</span>
      <span class="btn-text">重置</span>
    </button>
  </div>

  <!-- 右上角按钮组 -->
  <div class="action-group action-group--right">
    <button class="action-btn" @click="$emit('browse')" title="浏览所有卡片">
      <span class="btn-icon">🎴</span>
      <span class="btn-text">浏览卡片</span>
    </button>

    <button class="action-btn" @click="$emit('save')" title="保存为图片">
      <span class="btn-icon">💾</span>
      <span class="btn-text">保存图片</span>
    </button>
  </div>
</template>

<script setup>
defineEmits(['back', 'reset', 'browse', 'save'])
</script>

<style scoped>
.action-group {
  position: fixed;
  top: 20px;
  display: flex;
  gap: 12px;
  z-index: 100;
  padding: 12px 16px;
  background: var(--bg-primary);
  border: 1px solid var(--border-color);
  border-radius: 30px;
  box-shadow: 0 4px 12px var(--shadow-medium);
}

.action-group--left {
  left: 20px;
}

.action-group--right {
  right: 20px;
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
  .action-group {
    top: 12px;
    gap: 8px;
    padding: 8px 12px;
  }

  .action-group--left {
    left: 12px;
  }

  .action-group--right {
    right: 12px;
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
