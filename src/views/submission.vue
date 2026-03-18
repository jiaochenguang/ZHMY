<template>
    <div class="submissionPage">
        <img class="submissionPageImg" src="https://dyanyapi.elecottech.com/h5_static_img/XXQG/SuccessIcon.png" alt="">
        <div class="submissionPagetitle">提交成功</div>
        <div class="submissionPagetisp">请耐心等待等待作品审核…</div>
        <div class="btn" @click="checkStatus">查看审核状态</div>
    </div>
</template>

<script setup lang="ts">
import { ref, reactive, watch } from 'vue'
import { useRouter } from 'vue-router'
// import { user, index, vote, cert } from "@/api/index";
// import { showToast } from 'vant';
const router = useRouter()

const checkStatus = () => {
    router.replace('/review')

}
</script>

<style scoped>
.submissionPage {
    width: 100%;
    min-height: 100vh;
    background: #F7FAFF;
    padding-top: 180px;
    box-sizing: border-box;
    display: flex;
    flex-direction: column;
    align-items: center;
    /* justify-content: center; */
}

.submissionPageImg {
    width: 176px;
    height: 174px;
    display: block;
}

.submissionPagetitle {
    font-family: PingFang SC, PingFang SC;
    font-weight: 600;
    font-size: 52px;
    color: #131A17;
    margin-top: 30px;
    text-align: center;
}

.submissionPagetisp {
    font-family: PingFang SC, PingFang SC;
    font-weight: 400;
    font-size: 24px;
    color: #5E6662;
    margin-top: 16px;
    text-align: center;
}

.btn {
    width: 324px;
    height: 88px;
    background: linear-gradient(90deg, #E6FF03 0%, #88FF00 100%);
    border-radius: 44px 44px 44px 44px;
    text-align: center;
    line-height: 88px;
    font-family: PingFang SC, PingFang SC;
    font-weight: 600;
    font-size: 28px;
    color: #000000;
    margin-top: 64px;
}
</style>