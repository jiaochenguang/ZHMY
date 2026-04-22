<template>
    <div class="SelectGrade">
        <div class="SelectGradeCard">
            <div class="SelectGradeCardTitle">开始前请确认以下信息</div>
            <div class="SelectGradeCardTisp">五年级 · 音乐专项</div>
            <div class="SelectGradeCardFlex">
                <span>20题</span>
                <span style="margin-left: 16px;">即时反馈</span>
            </div>
        </div>
        <div class="SelectGradeCard2">
            <div class="SelectGradeCard2Item">
                <div class="SelectGradeCard2ItemLeft">1</div>
                <div class="SelectGradeCard2ItemRight">
                    每次提交后可立即查看正确答案。
                </div>
            </div>
            <div class="SelectGradeCard2Item">
                <div class="SelectGradeCard2ItemLeft">2</div>
                <div class="SelectGradeCard2ItemRight">
                    音乐听音题请在安静环境中佩戴耳机完成。
                </div>
            </div>
            <div class="SelectGradeCard2Item">
                <div class="SelectGradeCard2ItemLeft">3</div>
                <div class="SelectGradeCard2ItemRight" style="color:#FF0000;">
                    *参与后不可退出，中途退出将浪费本次答题机会，请谨慎操作。
                </div>
            </div>
        </div>
        <div class="pageBtnView">
            <div class="pageBtnViewItem pageBtnViewItemLeft" @click="back">返回选择</div>
            <div class="pageBtnViewItem pageBtnViewItemRight" @click="GoQuestions">我知道了</div>
        </div>
    </div>
</template>
<script setup lang="ts">
import { saveLog } from "@/api/index";
import { ref, onMounted } from 'vue'
// import { Icon, showToast, closeToast, showLoadingToast } from 'vant';
import { useRouter, useRoute } from 'vue-router';
const route = useRoute()
const router = useRouter()
let subject = ref('')
let recordId = ref('')
const back = () => {
    router.back()
}
const GoQuestions = () => {
    let userId = localStorage.getItem("ZHMY_2026422_userId");
    saveLog({
        userId: userId,
        subject: subject.value
    }).then(res => {
        console.log(res)
        recordId.value = res.data.response
        router.push({
            path: '/questions',
            query: {
                subject: subject.value,
                recordId: recordId.value
            }
        })
    })

}
onMounted(() => {
    subject.value = route.query.subject
    console.log(route.query)
})
</script>
<style scoped>
.SelectGrade {
    width: 100%;
    min-height: 100vh;
    padding: 108px 32px 32px 32px;
    box-sizing: border-box;
    background: #F5F9FF;
}

.SelectGradeCard {
    width: 686px;
    height: 260px;
    border-radius: 32px 32px 32px 32px;
    background: #FFD544 url('https://dyanyapi.elecottech.com/h5_static_img/ZHMY/cardImage.png') no-repeat;
    background-size: auto 100%;
    background-position: right center;
    padding: 48px 32px;
    box-sizing: border-box;
}

.SelectGradeCardTitle {
    font-family: PingFang SC, PingFang SC;
    font-weight: 600;
    font-size: 40px;
    color: #3D2800;
}

.SelectGradeCardTisp {
    font-family: PingFang SC, PingFang SC;
    font-weight: 400;
    font-size: 26px;
    color: #875700;
}

.SelectGradeCardFlex {
    width: 100%;
    display: flex;
    align-items: center;
    margin-top: 24px;
}

.SelectGradeCardFlex span {
    display: inline-block;
    padding: 6px 14px;
    box-sizing: border-box;
    height: 40px;
    background: #FFF6D5;
    border-radius: 28px 28px 28px 28px;
}

.SelectGradeCard2 {
    width: 100%;
    height: 420px;
    background: #FFFFFF;
    border-radius: 32px 32px 32px 32px;
    padding: 48px 32px;
    box-sizing: border-box;
    margin-top: 32px;
    display: flex;
    flex-direction: column;
    justify-content: space-between;
}

.SelectGradeCard2Item {
    width: 100%;
    display: flex;
    justify-content: space-between;
}

.SelectGradeCard2ItemLeft {
    width: 44px;
    height: 44px;
    background: #FFD544;
    border-radius: 50%;
    font-family: Gabarito, Gabarito;
    font-weight: 600;
    font-size: 28px;
    color: #3D2800;
    line-height: 44px;
    text-align: center;
}

.SelectGradeCard2ItemRight {
    width: calc(100% - 68px);
    font-family: PingFang SC, PingFang SC;
    font-weight: 400;
    font-size: 28px;
    color: #1F2A44;
}

.pageBtnView {
    width: 100%;
    display: flex;
    justify-content: space-between;
    align-items: center;
    position: fixed;
    bottom: 68px;
    left: 0;
    right: 0;
    padding: 32px;
    box-sizing: border-box;
}

.pageBtnViewItem {
    width: 330px;
    height: 104px;
    border-radius: 80px 80px 80px 80px;
    text-align: center;
    line-height: 104px;
    font-family: PingFang SC, PingFang SC;
    font-weight: 500;
    font-size: 32px;
}

.pageBtnViewItemLeft {
    border: 4px solid #D8D8D8;
    color: #717070;
}

.pageBtnViewItemRight {
    background: #FFD544;
    color: #3D2800;
}
</style>