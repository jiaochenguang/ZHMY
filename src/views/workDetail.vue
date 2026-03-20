<template>
    <div class="workPage">
        <img class="workPageImg" :src="productDetailinfo.productImage" alt="" @click="preview">
        <div class="workPageinfo">
            <div class="workPageinfounit">参赛单元： {{ productDetailinfo.unit }}</div>
            <div class="workPageinfoTitle">{{ productDetailinfo.productName }}</div>
            <div class="workPageinfoName">
                <div>{{ productDetailinfo.username }}</div>
                <div class="workPageinfoNameLine"></div>
                <div>{{ productDetailinfo.type == 1 ? '社会组' : '青少年组' }}</div>
            </div>
            <div class="adress"> {{ productDetailinfo.provinceName }}-{{ productDetailinfo.cityName }}-{{
                productDetailinfo.areaName
            }} {{ productDetailinfo.type == 2 ? productDetailinfo.schoolName : '' }}</div>
            <div class="workPageheart">
                <img class="workPageheartIcon" src="https://dyanyapi.elecottech.com/h5_static_img/XXQG/heartIcon.png"
                    alt="">
                {{ productDetailinfo.voteCount }}
            </div>
        </div>

        <div class="PageBottom">
            <div class="PageBottomItem PageBottomItemleft" @click="showShare = true">
                <img src="https://dyanyapi.elecottech.com/h5_static_img/XXQG/shareIcon.png" alt="">
                分享
            </div>
            <div :class="['PageBottomItem PageBottomItemRight', productDetailinfo.isVote ? 'transparency' : '']"
                @click="showLike">
                <img :src="productDetailinfo.isVote ? 'https://dyanyapi.elecottech.com/h5_static_img/XXQG/heartSX.png' : 'https://dyanyapi.elecottech.com/h5_static_img/XXQG/heartTwo.png'"
                    alt="">
                {{ !productDetailinfo.isVote ? '为TA点赞' : '已点赞' }}
            </div>
        </div>
        <van-popup v-model:show="showSuccess" :round="true" position="center"
            :style="{ width: '100%', height: '100vh', background: 'transparent', padding: '0px' }">
            <div class="SuccessView">
                <img class="SuccessViewImg" src="https://dyanyapi.elecottech.com/h5_static_img/XXQG/likeSuccess.png"
                    alt="" @click="showSuccess = false;">
            </div>
        </van-popup>
        <van-popup v-model:show="showShare" :round="true" position="center"
            :style="{ width: '100%', height: '100vh', background: 'transparent', padding: '0px' }">
            <div class="shareView">
                <img class="shareImg" :src="productDetailinfo.shareUrl" alt="">
                <div class="shareViewTisp">长按保存海报，转发至微信聊天或朋友圈 获取亲友支持！</div>
                <img class="shareViewClose" src="https://dyanyapi.elecottech.com/h5_static_img/XXQG/shareCloseIcon.png"
                    alt="" @click="showShare = false">
            </div>
        </van-popup>
        <van-popup v-model:show="previewshow" position="center" :style="{
            width: '100%', maxWidth: '750px', height: '100%', background: '#000', padding: '0px',
            margin: '0px'
        }">
            <div class="previewView">
                <img class="previewViewcolse" @click="previewshow = false"
                    src="https://dyanyapi.elecottech.com/h5_static_img/XXQG/colsePreview2.png" alt="">
                <img class="previewViewImg" :src="productDetailinfo.productImage" alt="">
            </div>
        </van-popup>
        <!-- <div class=""></div> -->
    </div>
</template>

<script setup lang="ts">
import { ref, reactive, watch, onMounted } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import { vote, productDetail, userInfo, login } from "@/api/index";
import { useStore } from '@/stores/index'
const storeF = useStore()
import { showToast } from 'vant';
// import { showToast } from 'vant';
const router = useRouter()
const route = useRoute()


let showSuccess = ref(false)
let showShare = ref(false)

/// 获取用户信息
let userInfoData = ref({})
const getUserInfo = () => {
    userInfo({
        userId: userId.value
    }).then(res => {
        console.log(res)
        userInfoData.value = res.data.response
    })
}



// 获取详情
let productDetailinfo = ref('')
const getDetail = () => {
    productDetail({
        productId: route.query.id,
        userId: userId.value
    }).then(res => {
        console.log(res)
        productDetailinfo.value = res.data.response
    })
}
const showLike = () => {
    if (userInfoData.value.isVote) {
        showToast('您已点赞过')
        return false
    }
    if (productDetailinfo.value.isVote) {
        showToast('您已点赞过')
        return false
    } else {
        vote({
            productId: route.query.id,
            userId: userId.value
        }).then(res => {
            productDetailinfo.value.isVote = true
            showSuccess.value = true
            storeF.updateLikeStatus(route.query.id)
        })
    }
}
// 预览
let previewshow = ref(false)
const preview = () => {
    previewshow.value = true
}

// 登录
let userId = ref('')
const loginFn = () => {
    login().then(res => {
        localStorage.setItem('XXQGSYDS_2026318_userId', res.data.response)
        userId.value = res.data.response
        getDetail()
        getUserInfo()
    })
}


onMounted(() => {
    userId.value = localStorage.getItem('XXQGSYDS_2026318_userId')
    if (userId.value) {
        getDetail()
        getUserInfo()
    } else {
        loginFn()
    }
})

</script>

<style scoped>
.workPage {
    width: 100%;
    min-height: 100vh;
    background: #F7FAFF;
}

.workPageImg {
    height: 600px;
    /* 高度强制 600px */
    max-width: 100%;
    /* 宽度绝不超出容器 */
    width: auto;
    /* 自动适配比例 */
    object-fit: scale-down;
    display: block;
    margin: 0 auto;

    /* 关键：宽图自动缩小，完全显示 */
    /* width: 100%; */
    /* height: 600px;
    display: block;
    margin: 0 auto; */
    /* object-fit: cover; */
}

.workPageinfo {
    width: 100%;
    padding: 32px;
    background: #FFFFFF;
    box-sizing: border-box;
}

.workPageinfounit {
    font-family: PingFang SC, PingFang SC;
    font-weight: 400;
    font-size: 32px;
    color: #4B5563;
}

.workPageinfoTitle {
    font-family: PingFang SC, PingFang SC;
    font-weight: 600;
    font-size: 48px;
    color: #1F2937;
    margin-top: 32px;
}

.workPageinfoName {
    font-family: PingFang SC, PingFang SC;
    font-weight: 500;
    font-size: 28px;
    color: #1F2937;
    display: flex;
    align-items: center;
    margin: 16px 0px;
}

.workPageinfoNameLine {
    width: 8px;
    height: 8px;
    background: #D1D5DB;
    border-radius: 50%;
    margin: 0 24px;
}

.adress {
    font-family: PingFang SC, PingFang SC;
    font-weight: 400;
    font-size: 32px;
    color: #4B5563;
}

.workPageheart {
    display: flex;
    align-items: center;
    font-family: DIN Black, DIN Black;
    font-weight: 600;
    font-size: 44px;
    color: #1F2937;
}

.workPageheartIcon {
    width: 40px;
    height: 40px;
    display: block;
    margin-right: 12px;
}

.PageBottom {
    width: 100%;
    height: 232px;
    background: #FFFFFF;
    padding: 32px;
    box-sizing: border-box;
    display: flex;
    justify-content: space-between;
    position: fixed;
    bottom: 0;
    left: 0;
    right: 0;
}

.PageBottomItem {
    width: 330px;
    height: 112px;
    border-radius: 56px 56px 56px 56px;
    display: flex;
    align-items: center;
    justify-content: center;
    font-family: PingFang SC, PingFang SC;
    font-weight: 500;
    font-size: 36px;
    color: #000000;

}

.PageBottomItem img {
    width: 32px;
    height: 32px;
    margin-right: 10px;
}

.PageBottomItemleft {
    border: 4px solid #000000;
}

.PageBottomItemRight {
    background: #9DF850;
}

.SuccessView {
    width: 100%;
    height: 900px;
    position: absolute;
    top: 50%;
    left: 50%;
    transform: translate(-50%, -50%);
}

.SuccessViewImg {
    width: 100%;
    height: 900px;
    object-fit: cover;

}

.shareView {
    width: 100%;
    height: 100vh;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
}

.shareImg {
    width: 680px;
    height: 886px;
    background: #FFFFFF;
    border-radius: 52px 52px 52px 52px;
}

.shareViewTisp {
    width: 514px;
    font-family: PingFang SC, PingFang SC;
    font-weight: 400;
    font-size: 28px;
    color: #FFFFFF;
    text-align: center;
    margin: 32px auto 48px auto;
}

.shareViewClose {
    width: 72px;
    height: 72px;
    display: block;
}

.transparency {
    opacity: 0.5;
}

.previewView {
    width: 100%;
    max-width: 750px;
    height: 100vh;
    position: relative;
}

.previewViewcolse {
    width: 72px;
    height: 72px;
    display: block;
    position: absolute;
    top: 132px;
    right: 32px;
    z-index: 999;
}

.previewViewImg {
    width: 100vw;
    /* height: 80vh; */
    /* 高度强制 600px */
    max-width: 100%;
    /* 宽度绝不超出容器 */
    /* width: auto; */
    /* 自动适配比例 */
    object-fit: scale-down;
    /* 关键：宽图自动缩小，完全显示 */
    /* width: 100%; */
    /* max-width: 750px; */
    /* object-fit: cover; */
    position: absolute;
    top: 50%;
    left: 50%;
    transform: translate(-50%, -50%);
}
</style>