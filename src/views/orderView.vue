<template>
    <div class="paymentPage">
        <div class="card">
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
            <div class="cardItem">
                <div class="cardItemLeft">订单编号</div>
                <div class="cardItemRight">{{ orderDesc.outTradeNo }}</div>
            </div>
            <div class="cardItem">
                <div class="cardItemLeft">创建时间</div>
                <div class="cardItemRight">{{ orderDesc.ordertimeStr }}</div>
            </div>
            <div class="cardItem">
                <div class="cardItemLeft">订单状态</div>
                <div class="cardItemRight">{{ orderDesc.orderStatus == 4 ? '已发货' : '未发货' }}</div>
            </div>
        </div>

        <div class="btnView" v-if="orderDesc.orderStatus == 4">
            <div class="btnViewItem btnTop" @click="goWuliu">查看物流</div>
        </div>
    </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { Icon, showToast, closeToast, showLoadingToast } from 'vant';
import { getorderdesc } from '../api/address'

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
    })
}

const goWuliu = () => {
    router.push('/logistics')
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
    box-sizing: border-box;
    margin-top: 48px;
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