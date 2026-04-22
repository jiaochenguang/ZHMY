<template>
  <div class="search-container">
    <!-- 搜索框 -->
    <div class="search-box">
      <input v-model="keyword" type="text" :placeholder="placeholderText" class="search-input" @input="handleSearch" />
      <span v-if="keyword" class="clear-btn" @click="clearSearch">×</span>
    </div>

    <!-- 搜索结果列表 -->
    <div class="result-list">
      <div v-for="item in filteredList" :key="item.value || item" class="result-item" @click="handleSelect(item)">
        {{ item.label || item }}
      </div>

      <!-- 空状态 -->
      <div v-if="filteredList.length === 0" class="empty-tip">
        暂无匹配结果
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted, watch } from 'vue';
import { districtList, fuzzySearchDistrict } from '../utils/county.js';
import { schoolsByDistrict, fuzzySearch, getSchoolsByDistrict } from '../utils/schools.js';

// Props
const props = defineProps({
  type: {
    type: Number,
    default: 1  // 1: 区县, 2: 学校
  },
  district: {
    type: String,
    default: ''  // 学校搜索时，可选指定区县
  }
});

// Emits
const emit = defineEmits(['select']);

// 状态
const keyword = ref('');
const currentDistrict = ref(props.district);

// 占位文字
const placeholderText = computed(() => {
  return props.type === 1 ? '搜索区县...' : '搜索学校...';
});

// 学校模式下的区县选择
const showDistrictSelector = computed(() => {
  return props.type === 2 && !currentDistrict.value;
});

// 过滤后的列表
const filteredList = computed(() => {
  // console.log('filteredList', props.type);
  if (props.type === 1) {
    // 区县搜索
    return fuzzySearchDistrict(keyword.value);
  } else {
    let schools = getSchoolsByDistrict(props.district)
    return fuzzySearch(keyword.value, schools);
  }
});

// 搜索处理
const handleSearch = () => {
  // 搜索逻辑已通过computed自动处理
};

// 清空搜索
const clearSearch = () => {
  keyword.value = '';
};

// 选择处理
const handleSelect = (item) => {
  if (props.type === 1) {
    // 区县模式，直接返回选中区县
    emit('select', { type: 'district', value: item });
  } else {
    // 学校模式
    if (item.isDistrict) {
      // 选择了区县，切换到该区县的学校列表
      currentDistrict.value = item.value;
      keyword.value = '';
    } else {
      // 选择了学校，返回结果
      emit('select', {
        type: 'school',
        value: item,
        district: currentDistrict.value
      });
    }
  }
};

// 监听props.district变化
watch(() => props.district, (newVal) => {
  currentDistrict.value = newVal;
  keyword.value = '';
});
// ==============================================
// 核心修复：监听 type 变化，重置所有状态
// ==============================================
watch(
  () => props.type,
  () => {

    keyword.value = '';
    currentDistrict.value = props.district;
  },
  { immediate: true }
);
// 暴露方法供父组件调用
defineExpose({
  reset: () => {
    keyword.value = '';
    currentDistrict.value = props.district;
  },
  setDistrict: (district) => {
    currentDistrict.value = district;
    keyword.value = '';
  }
});
</script>

<style scoped>
.search-container {
  width: 100%;
  height: 100%;
  display: flex;
  flex-direction: column;
  background: #fff;
}

.search-box {
  position: relative;
  padding: 24px 32px;
  /* 放大一倍 */
  border-bottom: 2px solid #f0f0f0;
  /* 放大一倍 */
}

.search-input {
  width: 100%;
  height: 80px;
  /* 放大一倍 */
  padding: 0 72px 0 32px;
  /* 放大一倍 */
  border: 2px solid #e8e8e8;
  /* 放大一倍 */
  border-radius: 16px;
  /* 放大一倍 */
  font-size: 28px;
  /* 放大一倍 */
  outline: none;
  transition: border-color 0.2s;
  box-sizing: border-box;
}

.search-input:focus {
  border-color: #1677ff;
}

.search-input::placeholder {
  color: #bfbfbf;
}

.clear-btn {
  position: absolute;
  right: 56px;
  /* 放大一倍 */
  top: 50%;
  transform: translateY(-50%);
  width: 40px;
  /* 放大一倍 */
  height: 40px;
  /* 放大一倍 */
  line-height: 40px;
  /* 放大一倍 */
  text-align: center;
  color: #bfbfbf;
  font-size: 36px;
  /* 放大一倍 */
  cursor: pointer;
  user-select: none;
}

.clear-btn:hover {
  color: #999;
}

.result-list {
  height: calc(100vh - 280px);
  overflow-y: scroll;
}

.result-item {
  padding: 28px 32px;
  /* 放大一倍 */
  font-size: 28px;
  /* 放大一倍 */
  color: #333;
  border-bottom: 2px solid #f5f5f5;
  /* 放大一倍 */
  cursor: pointer;
  transition: background-color 0.2s;
}

.result-item:hover {
  background-color: #f5f5f5;
}

.result-item:active {
  background-color: #e8e8e8;
}

.empty-tip {
  padding: 80px 32px;
  /* 放大一倍 */
  text-align: center;
  color: #bfbfbf;
  font-size: 28px;
  /* 放大一倍 */
}

/* 区县选择提示样式 */
.result-item[data-district]::after {
  content: ' ▶';
  color: #bfbfbf;
  font-size: 24px;
  /* 放大一倍 */
}
</style>
