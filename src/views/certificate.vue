<template>
    <div class="certificate-container">
        <div class="certificateContainerTop">
            领取证书
            <img class="certificateContainerTopImg"
                src="https://dyanyapi.elecottech.com/h5_static_img/XXQG/zhengshuIcon.png" alt="">
        </div>
        <div class="certificateContainerContent">
            <!-- v-for="(item, index) in certificateList" :key="item.name" -->
            <div class="certificateContainerContentItem">
                <img class="certificateContainerContentItemImg" :src="certificateUrl" alt="">
                <div class="certificateContainerContentBtn" @click="goAdress">{{ orderDesc.orderStatus ==
                    1 ? '查看订单' : '领取纸质证书' }}</div>
                <div class="certificateContainerContenttisp">长按保存到本地</div>
            </div>
        </div>
    </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import { getorderpayindex } from '../api/address'

const router = useRouter()
const route = useRoute()
onMounted(() => {
    certificateUrl.value = route.query.url
})
let certificateUrl = ref('')
// const certificateList = ref([
//     {
//         name: 'certificate1',
//         img: 'https://dyanyapi.elecottech.com/h5_static_img/XXQG/zhengshu1.png',
//     },
//     // {
//     //     name: 'certificate2',
//     //     img: 'https://dyanyapi.elecottech.com/h5_static_img/XXQG/zhengshu2.png',
//     // }
// ])

const goAdress = () => {
    if (orderDesc.value.orderStatus == 1) {
        router.push('/orderView')
    } else {
        router.push('/adress')
    }
}
let orderDesc = ref('')
const getorderdescFn = () => {
    getorderpayindex({
        userid: localStorage.getItem('XXQGSYDS_2026318_userId'),
        goodsId: '58dac08d229411f18f087c8c0905d5aa',
    }).then(res => {
        console.log(res)
        orderDesc.value = res.data.response
    })
}
onMounted(() => {
    getorderdescFn()
})

</script>

<style scoped>
.certificate-container {
    width: 750px;
    min-height: 100vh;
    background: linear-gradient(180deg, #C5FFF4 0%, #F7FAFF 14.65%);
    padding: 60px 32px 132px 32px;
    box-sizing: border-box;
}

.certificateContainerTop {
    width: 100%;
    display: flex;
    align-items: center;
    justify-content: space-between;
    font-family: PingFang SC, PingFang SC;
    font-weight: 600;
    font-size: 52px;
    color: #131A17;
}

.certificateContainerTop img {
    width: 268px;
    height: 224px;
}

.certificateContainerContent {
    width: 100%;
    position: relative;
    z-index: 90;
    margin-top: -40px;
}

.certificateContainerContentItem:first-child {
    margin-top: 0px;
}

.certificateContainerContentItem {
    width: 100%;
    background: #FFFFFF;
    border-radius: 32px 32px 32px 32px;
    padding: 22px 20px;
    box-sizing: border-box;
    margin-top: 24px;
}

.certificateContainerContentItemImg {
    width: 646px;
    height: 456px;
}

.certificateContainerContentBtn {
    width: 540px;
    height: 112px;
    background: #9DF850;
    border-radius: 56px 56px 56px 56px;
    margin: 32px auto;
    font-family: PingFang SC, PingFang SC;
    font-weight: 500;
    font-size: 36px;
    color: #000000;
    text-align: center;
    line-height: 112px;
}

.certificateContainerContenttisp {
    font-family: PingFang SC, PingFang SC;
    font-weight: 500;
    font-size: 32px;
    color: #5E6662;
    text-align: center;
}
</style>