<template>
    <div class="groupPage">
        <div class="myWork" @click="goMyWork">我的作品</div>
        <div class="groupPageTop">
            <div class="groupPageTopLeft">
                请选择参赛组别
                <div class="groupPageTopLeftText">按实际年龄选择，一经提交不可修改</div>
            </div>
            <div class="groupPageTopRight" @click="goRule">活动启事</div>
        </div>
        <div class="groupPageMin">
            <div :class="['groupPageMinItem', item.id == 0 ? 'groupPageMinItem1' : 'groupPageMinItem2']"
                v-for="(item, index) in groupPage" :key="item.id">
                <img class="groupPageMinItemJB"
                    :src="item.id == 1 ? 'https://dyanyapi.elecottech.com/h5_static_img/XXQG/societyIcon.png' : 'https://dyanyapi.elecottech.com/h5_static_img/XXQG/teenagerIcon.png'"
                    alt="">
                <ul class="groupPageMinItemText">
                    <li class="groupPageMinItemText1">{{ item.text1 }}</li>
                    <li class="groupPageMinItemText1">{{ item.text2 }}</li>
                </ul>
                <div class="groupPageMinZhu">{{ item.tisp }}</div>
                <div class="groupPageMinitemBtn" @click="GroupForm(item.id)">立即报名</div>
            </div>
        </div>
        <img class="groupPageBottom" src="https://dyanyapi.elecottech.com/h5_static_img/XXQG/notice.png" alt="">
    </div>
</template>

<script setup lang="ts">
import { ref, reactive, watch, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { userInfo } from "@/api/index";
import { showToast } from 'vant';

// import { showToast } from 'vant';


onMounted(() => {
    getUserInfo()
})

const router = useRouter()
// 获取用户信息
let userInfoData = ref({})
const getUserInfo = () => {
    userInfo({
        userId: localStorage.getItem('XXQGSYDS_2026318_userId')
    }).then(res => {
        console.log(res)
        userInfoData.value = res.data.response
    })
}

// 规则
const goRule = () => {
    router.push({
        path: '/ruleView'
    })
}
// 我的作品
const goMyWork = () => {
    router.push({
        path: '/myWork'
    })
}

const groupPage = ref([
    {
        id: 1,
        text1: '可选参赛单元：百鸟欢鸣、花开盛世、神奇物种',
        text2: '最多可投3个单元，1个单元限制投稿1次，1次投稿1幅作品',
        tisp: '注：可填写工作单位，证书将同步展示',
    },
    {
        id: 2,
        text1: '专属参赛单元：青少年眼中的美丽中国',
        text2: '限投1个单元，手机拍摄即可参与',
        tisp: '注：需监护人协助填写信息，全程参与',
    }
])
const GroupForm = (id: number) => {
    if (userInfoData.value.productType == 0) {
        router.push({
            path: '/groupForm',
            query: {
                id: id
            }
        })
    } else {
        if (id != userInfoData.value.productType) {
            showToast('您已提交过作品')
            return false
        } else {
            if (userInfoData.value.isProduct) {
                showToast('您已提交过作品')
                return false
            }
            router.push({
                path: '/groupForm',
                query: {
                    id: id
                }
            })
        }
    }
}
</script>

<style scoped>
.groupPage {
    width: 750px;
    min-height: 100vh;
    background: linear-gradient(180deg, #C5FFF4 0%, #F7FAFF 14.65%);
    padding: 64px 32px;
    box-sizing: border-box;
}

.groupPageTop {
    width: 100%;
    display: flex;
    justify-content: space-between;
    margin-top: 48px;
}

.groupPageTopLeft {
    font-family: PingFang SC, PingFang SC;
    font-weight: 600;
    font-size: 52px;
    color: #131A17;
}

.groupPageTopLeftText {
    font-family: PingFang SC, PingFang SC;
    font-weight: 400;
    font-size: 28px;
    color: #5E6662;
    margin-top: 4px;
}

.groupPageTopRight {
    width: 80px;
    height: 80px;
    line-height: 30px;
    background: #364A40;
    border-radius: 24px 24px 24px 24px;
    border: 2px solid rgba(255, 255, 255, 0.74);
    font-family: PingFang SC, PingFang SC;
    font-weight: 500;
    font-size: 24px;
    color: #FFFFFF;
    text-align: center;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    padding: 10px;
    box-sizing: border-box;
}

.groupPageMin {
    width: 100%;
    margin-top: 16px;
}

.groupPageMinItem {
    width: 100%;
    padding: 106px 24px 32px 24px;
    box-sizing: border-box;
    border-radius: 52px;
    position: relative;
    margin-top: 32px;
}

.groupPageMinItem1 {
    border: 4px solid #9DF850;
}

.groupPageMinItem2 {
    border: 4px solid #FF9F3E;
}

.groupPageMinItemJB {
    width: 288px;
    height: 80px;
    position: absolute;
    top: 0;
    left: 0;
}

.groupPageMinItemText {
    width: 100%;
    background: #F5F7F6;
    border-radius: 32px 32px 32px 32px;
    padding: 32px;
    box-sizing: border-box;
}

.groupPageMinItemText1:first-child {
    margin-top: 0;
}

.groupPageMinItemText1 {
    position: relative;
    /* 确保伪元素定位相对于li */
    padding-left: 35px;
    /* 留出空间给圆点 */
    font-family: PingFang SC, PingFang SC;
    font-weight: 400;
    font-size: 28px;
    color: #5E6662;
    margin-top: 10px;
}

.groupPageMinItemText1::before {
    content: '';
    /* 必须设置 */
    position: absolute;
    left: 0;
    top: 50%;
    /* 垂直居中 */
    transform: translateY(-50%);
    /* 确保圆点垂直居中 */
    width: 10px;
    /* 圆点宽度 */
    height: 10px;
    /* 圆点高度 */
    background-color: #5E6662;
    /* 圆点颜色 */
    border-radius: 50%;
    /* 使圆点变圆 */
}

.groupPageMinZhu {
    font-family: PingFang SC, PingFang SC;
    font-weight: 400;
    font-size: 24px;
    color: #FF0000;
    margin-top: 16px;
    text-align: center;
}

.groupPageMinitemBtn {
    width: 100%;
    height: 96px;
    background: #131A17;
    border-radius: 64px 64px 64px 64px;
    text-align: center;
    line-height: 96px;
    font-family: PingFang SC, PingFang SC;
    font-weight: 500;
    font-size: 32px;
    color: #FFFFFF;
    margin-top: 24px;
}

.groupPageBottom {
    width: 100%;
    margin-top: 48px;
}

.myWork {
    width: 100%;
    height: 108px;
    background: #FF9F3E;
    border-radius: 54px 54px 54px 54px;
    border: 4px solid #131A17;
    text-align: center;
    line-height: 108px;
    font-family: PingFang SC, PingFang SC;
    font-weight: 600;
    font-size: 32px;
    color: #131A17;
}
</style>