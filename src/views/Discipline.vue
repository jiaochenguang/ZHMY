<template>
    <div class="SelectGrade">
        <div class="SelectGradeTop">
            <div class="SelectGradeTopTitle">选择本次练习学科</div>
            <div class="SelectGradeTopTisp">可根据老师要求完成音乐/美术专项练习</div>
        </div>
        <div class="SelectGradeContent">
            <div :class="['SelectGradeContentItem', gradeIndex == index ? 'SelectGradeContentItemActive' : '']"
                v-for="(item, index) in gradeList" :key="index" @click="chooseGrade(index)">
                <div class="SelectGradeContentItemLeft">
                    <img class="SelectGradeContentItemLeftImg" :src="item.icon" alt="">
                    <div class="SelectGradeContentItemLeftRight">
                        <div class="SelectGradeContentItemLeftRightClass">{{ item.title }}</div>
                    </div>
                </div>
                <img v-if="index == gradeIndex" class="SelectGradeContentItemActiveIcon"
                    src="https://dyanyapi.elecottech.com/h5_static_img/ZHMY/chooseActive.png" alt="">
            </div>
        </div>
        <div class="pageBtn" @click="goExplanation">
            开始练习
        </div>

        <TispView v-if="showTisp" type="1" @Close="closeTisp" />
    </div>
</template>
<script setup lang="ts">
import { user } from "@/api/index";
import { ref, onMounted } from 'vue'
import { Icon, showToast, closeToast, showLoadingToast } from 'vant';
import TispView from '@/components/TispView.vue';

import { useRouter } from 'vue-router';
const router = useRouter()
let gradeIndex = ref(0)
let answerCount = ref(0)
let showTisp = ref(false)
let gradeList = ref([
    {
        icon: 'https://dyanyapi.elecottech.com/h5_static_img/ZHMY/musicIcon.png',
        title: '音乐',
        id: 1
    },
    {
        icon: 'https://dyanyapi.elecottech.com/h5_static_img/ZHMY/fineArtsIcon.png',
        title: '美术',
        id: 2
    }
])
const chooseGrade = (index: number) => {
    gradeIndex.value = index
}
const goExplanation = () => {
    console.log(answerCount.value)
    if (answerCount.value >= 3) {
        showTisp.value = true
        return
    }
    router.push({
        path: '/explanation',
        query: {
            subject: gradeList.value[gradeIndex.value].id
        }
    })
}
const closeTisp = () => {
    showTisp.value = false
}
const getUserInfo = (id) => {
    user({
        userId: id
    }).then(res => {
        console.log(res)
        answerCount.value = res.data.response.answerCount
    })
}
onMounted(() => {
    let userId = localStorage.getItem('ZHMY_2026422_userId')
    if (userId) {
        getUserInfo(userId)
    } else {
        showToast('请先完成信息填写！')
        setTimeout(() => {
            router.push('/')
        }, 1000)
    }
})

</script>
<style scoped>
.SelectGrade {
    width: 100%;
    min-height: 100vh;
}

.SelectGradeTop {
    width: 100%;
    height: 300px;
    background: url('https://dyanyapi.elecottech.com/h5_static_img/ZHMY/chooseClass.png') no-repeat;
    background-size: 100% auto;
    background-position: bottom center;
    padding-top: 104px;
    box-sizing: border-box;
}

.SelectGradeTopTitle {
    width: 100%;
    font-family: PingFang SC, PingFang SC;
    font-weight: 600;
    font-size: 48px;
    color: #1F2A44;
    text-align: center;
    margin-bottom: 12px;
}

.SelectGradeTopTisp {
    font-family: PingFang SC, PingFang SC;
    font-weight: 400;
    font-size: 28px;
    color: #6B7A99;
    text-align: center;
}

.SelectGradeContent {
    margin-top: 18px;
    padding: 0 32px;
    box-sizing: border-box;
}

.SelectGradeContentItem:first-child {
    margin-top: 0;
}

.SelectGradeContentItem {
    width: 686px;
    height: 200px;
    background: #F9F9FB;
    border-radius: 32px 32px 32px 32px;
    border: 2px solid #F4F4F4;
    margin-top: 48px;
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 0 32px;
    box-sizing: border-box;
}

.SelectGradeContentItemLeft {
    display: flex;
    align-items: center;
}

.SelectGradeContentItemLeftImg {
    width: 116px;
    height: 116px;
    margin-right: 34px;
}

.SelectGradeContentItemLeftRight {}

.SelectGradeContentItemLeftRightTitle {
    width: 124px;
    height: 44px;
    background: #FFD544;
    border-radius: 22px 22px 22px 22px;
    text-align: center;
    line-height: 44px;
    font-family: PingFang SC, PingFang SC;
    font-weight: 500;
    font-size: 28px;
    color: #3D2800;
}

.SelectGradeContentItemLeftRightClass {
    font-family: PingFang SC, PingFang SC;
    font-weight: 600;
    font-size: 40px;
    color: #1F2A44;
}

.SelectGradeContentItemActiveIcon {
    width: 52px;
    height: 52px;
}

.SelectGradeContentItemActive {
    border: 2px solid #FFD544;
    background: #FFFAE9;
}

.pageBtn {
    width: 686px;
    height: 104px;
    background: #FFD544;
    border-radius: 80px 80px 80px 80px;
    text-align: center;
    line-height: 104px;
    font-family: PingFang SC, PingFang SC;
    font-weight: 500;
    font-size: 32px;
    color: #3D2800;
    position: fixed;
    bottom: 68px;
    left: 50%;
    transform: translateX(-50%);
}
</style>