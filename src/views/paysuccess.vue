<template>
    <div class="paysuccessPage">
        <img class="paysuccessPageImg" src="https://dyanyapi.elecottech.com/h5_static_img/XXQG/paySuccessImg.png"
            alt="">
        <div class="paysuccessPageText">支付成功</div>
        <div class="paysuccessPageTisp">恭喜您完成支付，可以在首页查看证书</div>

        <div class="btnView">
            <div class="btnViewItem btnTop" @click="goOrder">查看订单</div>
            <div class="btnViewItem btnbottom">返回首页</div>
        </div>
    </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { useRouter } from 'vue-router'
const router = useRouter()


const goOrder = () => {
    router.push('/orderView')
}
</script>

<style scoped>
.paysuccessPage {
    width: 750px;
    min-height: 100vh;
    background: #F7FAFF;
    padding: 120px 32px 132px 32px;
    box-sizing: border-box;
}

.paysuccessPageImg {
    width: 100%;
    height: 508px;
    object-fit: cover;
}

.paysuccessPageText {
    font-family: PingFang SC, PingFang SC;
    font-weight: 600;
    font-size: 48px;
    color: #191B32;
    text-align: center;
    margin-top: 64px;
}

.paysuccessPageTisp {
    font-family: PingFang SC, PingFang SC;
    font-weight: 400;
    font-size: 28px;
    color: #191B32;
    text-align: center;
    margin-top: 32px;
}


.btnView {
    width: 100%;
    margin-top: 64px;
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