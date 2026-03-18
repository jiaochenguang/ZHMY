<template>
    <div class="page-container">
        <div class="header-bg">
            <div class="header-card">
                <div class="logistics-info">
                    <div class="company-row">
                        <!-- <image class="company-logo" src="https://dyanyapi.elecottech.com/dati/dtcom/info/sf-logo.png" mode="aspectFill"></image> -->
                        <div class="company-detail">
                            <div class="company-name">顺丰快递</div>
                            <div class="tracking-number">顺丰号：{{ danhao }}</div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
        <div class="pageContent">
            <!-- 头部物流状态卡片 -->


            <!-- 物流详情列表 -->
            <div class="logistics-list">

                <div v-if="reversedWlData.length === 0" class="empty-tip">暂无物流信息</div>

                <div class="logistics-item" v-for="(item, index) in reversedWlData" :key="index">
                    <!-- 左侧时间轴 -->
                    <div class="timeline">
                        <div class="node-icon-wrapper">
                            <div class="node-icon"
                                :class="{ 'active-icon': index === 0, 'start-icon': index === reversedWlData.length - 1 }">
                                <span v-if="index === 0" class="icon-span">收</span>
                            </div>
                        </div>
                        <div class="line" v-if="index !== reversedWlData.length - 1"></div>
                    </div>

                    <!-- 右侧内容 -->
                    <div class="content">
                        <div class="status-title" :class="{ 'active-span': index === 0 }">
                            {{ item.secondaryStatusName }}
                        </div>
                        <div class="status-desc" v-html="formatRemark(item.remark)"></div>
                        <div class="status-time">{{ item.acceptTime }}</div>
                    </div>
                </div>
            </div>
        </div>
    </div>
</template>
<script setup>
import { getorderRotes } from '../api/address'

import { ref, reactive, toRef, onMounted, computed } from 'vue'
import { Icon, showToast, closeToast, showLoadingToast } from 'vant';
import { useRouter } from 'vue-router'

onMounted(() => {
    getorderRotesfun()
})

let danhao = ref('')
let wlData = ref([])
const reversedWlData = computed(() => JSON.parse(JSON.stringify(wlData.value)).reverse())

const getorderRotesfun = () => {
    getorderRotes({
        userid: localStorage.getItem('XXQGSYDS_2026318_userId'),
        goodsId: '58dac08d229411f18f087c8c0905d5aa',
    }).then(res => {
        console.log(res)

        danhao.value = res.data.data
        wlData.value = res.data.response

    })
}
const formatRemark = (text) => {
    if (!text) return '';
    // 匹配手机号并添加高亮样式
    return text.replace(/(\d{11})/g, '<span style="color: #FF5000; font-weight: bold; margin: 0 4px;">$1</span>');
}
</script>
<style scoped>
.page-container {
    background: #F5F5F5;
    min-height: 100vh;
}

.header-bg {
    height: 200px;
    background: linear-gradient(180deg, #FF5000 0%, #FF8800 100%);
    position: sticky;
    top: 0;
    left: 0;
    width: 100%;
    z-index: 99;
    padding: 30px;
    box-sizing: border-box;
}

.pageContent {
    /* padding: 30px; */
    position: relative;
    z-index: 1;
}

/* 头部卡片 */
.header-card {
    background: #fff;
    border-radius: 24px;
    padding: 30px;
    box-sizing: border-box;
    margin-bottom: 24px;
    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.05);
}

.company-row {
    display: flex;
    align-items: center;
}

.company-logo {
    width: 80px;
    height: 80px;
    background: #f8f8f8;
    border-radius: 50%;
    margin-right: 24px;
    border: 1px solid #eee;
}

.company-detail {
    flex: 1;
}

.company-name {
    font-size: 32px;
    font-weight: bold;
    color: #333;
    margin-bottom: 8px;
}

.tracking-number {
    font-size: 26px;
    color: #999;
}

/* 物流列表 */
.logistics-list {
    background: #fff;
    /* border-radius: 24px; */
    padding: 40px 30px;
    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.05);
}

.logistics-item {
    display: flex;
    position: relative;
    padding-bottom: 50px;
}

.logistics-item:last-child {
    padding-bottom: 0;
}

/* 左侧时间轴 */
.timeline {
    width: 60px;
    display: flex;
    flex-direction: column;
    align-items: center;
    margin-right: 24px;
    flex-shrink: 0;
}

.node-icon-wrapper {
    width: 40px;
    height: 40px;
    display: flex;
    align-items: center;
    justify-content: center;
}

.node-icon {
    width: 16px;
    height: 16px;
    background: #ddd;
    border-radius: 50%;
    position: relative;
    z-index: 2;
}

.node-icon.active-icon {
    width: 40px;
    height: 40px;
    background: #FF5000;
    box-shadow: 0 0 10px rgba(255, 80, 0, 0.3);
    display: flex;
    align-items: center;
    justify-content: center;
}

.node-icon.start-icon {
    width: 20px;
    height: 20px;
    background: #fff;
    border: 4px solid #ddd;
}

.icon-text {
    font-size: 22px;
    color: #fff;
    font-weight: bold;
}

.line {
    width: 2px;
    background: #eee;
    flex: 1;
    margin-top: 10px;
    margin-bottom: -10px;
    /* 衔接下一条 */
}

/* 右侧内容 */
.content {
    flex: 1;
    padding-top: -6px;
    /* 微调对齐 */
}

.status-title {
    font-size: 30px;
    font-weight: bold;
    color: #333;
    margin-bottom: 12px;
    line-height: 1.2;
}

.status-title.active-text {
    color: #FF5000;
    font-size: 32px;
}

.status-desc {
    font-size: 26px;
    color: #666;
    line-height: 1.5;
    margin-bottom: 12px;
    word-break: break-all;
}

.status-time {
    font-size: 24px;
    color: #999;
}

.empty-tip {
    text-align: center;
    color: #999;
    font-size: 28px;
    padding: 40px 0;
}
</style>