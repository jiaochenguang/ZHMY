<template>
    <div class="reviewPage">
        <img class="reviewPagestatus" src="https://dyanyapi.elecottech.com/h5_static_img/XXQG/UnderReview.png" alt=""
            v-if="pageData.status == 0">
        <img class="reviewPagestatus" src="https://dyanyapi.elecottech.com/h5_static_img/XXQG/Approved.png" alt=""
            v-if="pageData.status == 1">
        <img class="reviewPagestatus" src="https://dyanyapi.elecottech.com/h5_static_img/XXQG/ReviewFailed.png" alt=""
            v-if="pageData.status == 2">
        <div class="content">
            <img class="contentImg" :src="pageData.productImage" alt="">
            <div class="contentTitle">{{ pageData.productName }}</div>
            <div class="contentInfo">
                <div>{{ pageData.username }} </div>
                <div>{{ pageData.unit == 1 ? '百鸟欢鸣' : pageData.unit == 2 ? '花开盛世' :
                    pageData.unit ==
                        3 ? '神奇物种' : '青少年眼中的美丽中国' }}</div>
            </div>
        </div>
        <div class="reviewPageYY" v-if="pageData.status == 2">原因：{{ pageData.remark }}</div>
        <div class="btn" @click="EditFn" v-if="pageData.status == 2">
            重新编辑
        </div>
    </div>
</template>

<script setup lang="ts">
import { ref, reactive, watch, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { audit } from "@/api/index";
// import { showToast } from 'vant';
const router = useRouter()
let pageData = ref('')
const getreview = () => {
    audit({
        userId: localStorage.getItem('XXQGSYDS_2026318_userId'),
    }).then(res => {
        console.log(res)
        pageData.value = res.data.response
    })
}
const EditFn = () => {
    router.replace({
        path: '/groupForm',
        query: {
            pageData: encodeURIComponent(JSON.stringify(pageData.value))
        }
    })

}
onMounted(() => {
    getreview()
})
</script>

<style scoped>
.reviewPage {
    width: 100%;
    min-height: 100vh;
    background: linear-gradient(180deg, #C5FFF4 0%, #FFFFFF 25.65%);
    padding: 152px 32px 32px 32px;
    box-sizing: border-box;
}

.reviewPagestatus {
    width: 362px;
    height: 174px;
    display: block;
    margin: 0 auto;
}

.content {
    width: 100%;
    padding: 20px;
    box-sizing: border-box;
    background: #F7FAFF;
    border-radius: 32px 32px 32px 32px;
    box-sizing: border-box;
    margin-top: 12px;
}

.contentImg {
    width: 100%;
    height: 410px;
    object-fit: cover;
}

.contentTitle {
    font-family: PingFang SC, PingFang SC;
    font-weight: 500;
    font-size: 32px;
    color: #131A17;
    margin-top: 32px;
}

.contentInfo {
    width: 100%;
    margin-top: 16px;
    display: flex;
    justify-content: space-between;
    align-items: center;
    font-family: PingFang SC, PingFang SC;
    font-weight: 400;
    font-size: 28px;
    color: #5E6662;
}

.reviewPageYY {
    width: 100%;
    padding: 20px;
    box-sizing: border-box;
    font-family: PingFang SC, PingFang SC;
    font-weight: 500;
    font-size: 28px;
    color: #131A17;
    background: #F7FAFF;
    border-radius: 32px 32px 32px 32px;
    margin-top: 24px;
}

.btn {
    width: 622px;
    height: 96px;
    background: #131A17;
    border-radius: 64px 64px 64px 64px;
    text-align: center;
    line-height: 96px;
    font-family: PingFang SC, PingFang SC;
    font-weight: 500;
    font-size: 32px;
    color: #9DF850;
    position: fixed;
    bottom: 86px;
    left: 50%;
    transform: translateX(-50%);
}
</style>