<template>
    <div class="paymentPage">
        <div class="card">
            <div class="cardItem">
                <div class="cardItemLeft">订单编号</div>
                <div class="cardItemRight">{{ orderDesc.outTradeNo }}</div>
            </div>
            <div class="cardItem">
                <div class="cardItemLeft">创建时间</div>
                <div class="cardItemRight">{{ orderDesc.ordertimeStr }}</div>
            </div>
        </div>
        <div class="card mar32">
            <div class="cardItem">
                <div class="cardItemLeft">姓名</div>
                <div class="cardItemRight">{{ orderDesc.username }}</div>
            </div>
            <div class="cardItem">
                <div class="cardItemLeft">手机号</div>
                <div class="cardItemRight">{{ orderDesc.phone }}</div>
            </div>
            <div class="cardItem">
                <div class="cardItemLeft">收货地址</div>
                <div class="cardItemRight">{{ orderDesc.detail }}</div>
            </div>
            <div class="cardItem">
                <div class="cardItemLeft">物流</div>
                <div class="cardItemRight">{{ orderDesc.sendinfo }}</div>
            </div>
            <div class="cardItem">
                <div class="cardItemLeft">运费</div>
                <div class="cardItemRight">¥{{ orderDesc.amount }}</div>
            </div>
        </div>

        <div class="btnView" v-if="orderDesc.orderStatus == 1">
            <div class="btnViewItem btnTop" @click="paySubmit">去付款 ¥{{ orderDesc.amount }}</div>
            <div class="btnViewItem btnbottom" @click="cancelOrder">取消订单</div>
        </div>
        <div class="btnView" v-if="orderDesc.orderStatus == 2">
            <div class="btnViewItem btnTop" @click="paySubmit">我未付款</div>
            <div class="btnViewItem btnbottom" @click="chaxun">我已付款</div>
        </div>
    </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { Icon, showToast, closeToast, showLoadingToast } from 'vant';

import { getorderdesc, getorderpay } from '../api/address'
const router = useRouter()
onMounted(() => {
    getorderdescFn()
})
let orderDesc = ref('')
const getorderdescFn = () => {
    showLoadingToast('加载中...')
    getorderdesc({
        userid: localStorage.getItem('XXQGSYDS_2026318_userId'),
        goodsId: '58dac08d229411f18f087c8c0905d5aa',
    }).then(res => {
        closeToast()
        console.log(res)
        orderDesc.value = res.data.response
        if (res.data.response.orderStatus == 3) {
            router.replace('/paysuccess')
        }
    })
}

const paySubmit = () => {
    getorderpay({
        userid: localStorage.getItem('XXQGSYDS_2026318_userId'),
        goodsId: '58dac08d229411f18f087c8c0905d5aa',
    }).then(res => {
        console.log(res)
        window.location.href = res.data.response;
    })
}
const cancelOrder = () => {
    router.go(-1)
}
const chaxun = () => {
    showLoadingToast('查询中...')
    getorderdescFn()
}
</script>

<style scoped>
.paymentPage {
    width: 750px;
    min-height: 100vh;
    background: #F7FAFF;
    padding: 60px 32px 132px 32px;
    box-sizing: border-box;
}

.card {
    width: 100%;
    background: #fff;
    border-radius: 32px;
    overflow: hidden;
    padding: 0 24px;
    box-sizing: border-box;
}

.cardItem:last-child {
    border: 0;
}

.cardItem {
    width: 100%;
    height: 100px;
    display: flex;
    align-items: center;
    justify-content: space-between;
    border-bottom: 1px solid #F7F7F7;
}

.cardItemLeft {
    width: 130px;
    font-family: PingFang SC, PingFang SC;
    font-weight: 400;
    font-size: 28px;
    color: #616A79;
}

.cardItemRight {
    width: calc(100% - 130px);
    font-family: PingFang SC, PingFang SC;
    font-weight: 400;
    font-size: 28px;
    color: #191B32;
    text-align: right;
}

.mar32 {
    margin-top: 32px;
}

.btnView {
    width: 100%;
    padding: 0 32px;
    box-sizing: border-box;
    position: fixed;
    bottom: 80px;
    left: 0;
    right: 0;
}

.btnViewItem {
    width: 100%;
    height: 96px;
    border-radius: 64px 64px 64px 64px;
    text-align: center;
    line-height: 96px;
    font-family: PingFang SC, PingFang SC;
    font-weight: 600;
    font-size: 32px;
}

.btnTop {
    background: #131A17;
    color: #9DF850;
}

.btnbottom {
    color: #131A17;
    border: 2px solid #131A17;
    margin-top: 24px;
}
</style>