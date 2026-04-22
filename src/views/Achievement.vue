<template>
    <div class="Achievementpage">
        <div class="AchievementpageCard">
            <img class="AchievementpageCardImg" src="https://dyanyapi.elecottech.com/h5_static_img/ZHMY/wanchengImg.png"
                alt="">
            <div class="AchievementpageCardText">恭喜您完成练习！</div>
        </div>
        <div class="btnView">
            <div class="btnViewItem btnViewItemLeft" @click="goDiscipline">返回首页</div>
            <div class="btnViewItem btnViewItemRight" @click="goDisciplineFN">再练一次</div>
        </div>
        <TispView v-if="showTisp" type="2" />
    </div>
</template>
<script setup lang="ts">
import { user } from "@/api/index";
import { ref, onMounted } from 'vue'
import { Icon, showToast, closeToast, showLoadingToast } from 'vant';
import TispView from '@/components/TispView.vue';
import { useRouter } from 'vue-router';
const router = useRouter()
let answerCount = ref(0)
let showTisp = ref(false)
const userInfo = () => {
    user({
        userId: localStorage.getItem('ZHMY_2026422_userId')
    }).then(res => {
        console.log(res)
        answerCount.value = res.data.response.answerCount
    })
}
const goDiscipline = () => {
    router.replace({
        path: '/discipline'
    })
}
const goDisciplineFN = () => {
    if (answerCount.value >= 3) {
        showTisp.value = true
        return;
    }
    router.replace({
        path: '/discipline'
    })
}

onMounted(() => {
    userInfo()
})
</script>
<style scoped>
.Achievementpage {
    width: 100%;
    min-height: 100vh;
    background: #FFD544 url('https://dyanyapi.elecottech.com/h5_static_img/ZHMY/achievement.png') no-repeat;
    background-size: 100% auto;
    position: relative;
}

.AchievementpageCard {
    width: 686px;
    height: 698px;
    background: #FFFFFF;
    border-radius: 48px 48px 48px 48px;
    position: absolute;
    top: 462px;
    left: 50%;
    transform: translateX(-50%);
    padding: 16px;
    box-sizing: border-box;
    display: flex;
    flex-direction: column;
    align-items: center;
}

.AchievementpageCardImg {
    width: 440px;
    height: 456px;
}

.AchievementpageCardText {
    font-family: PingFang SC, PingFang SC;
    font-weight: 600;
    font-size: 44px;
    color: #1F2A44;
    margin-top: 52px;
}

.btnView {
    width: 100%;
    position: absolute;
    bottom: 80px;
    left: 50%;
    transform: translateX(-50%);
    padding: 0 32px;
    box-sizing: border-box;
    display: flex;
    align-items: center;
    justify-content: space-between;
}

.btnViewItem {
    width: 311px;
    height: 104px;
    border-radius: 192px 192px 192px 192px;
    text-align: center;
    line-height: 104px;
    font-family: PingFang SC, PingFang SC;
    font-weight: 600;
    font-size: 32px;
    color: #3D2800;
}

.btnViewItemLeft {
    border: 2px solid #3D2800;
}

.btnViewItemRight {
    background: #FFFFFF;
}
</style>