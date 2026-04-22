<template>
    <div class="search-container">
        <div class="search-containerContent">
            <img class="searchContainerContentTop" src="https://dyanyapi.elecottech.com/h5_static_img/ZHMY/TispTC.png"
                alt="">
            <div class="searchContainerContentTopText">练习次数已用完</div>
            <div class="searchContainerContentTopTisp">3次机会已用完，无法继续答题</div>
            <div class="search-container-btn" @click="back" v-if="type == 2">返回首页</div>
            <div class="search-container-btn" @click="close" v-if="type == 1">我知道了</div>
        </div>
    </div>
</template>

<script setup>
import { ref, computed, onMounted, watch } from 'vue';
import { useRouter } from 'vue-router';
const router = useRouter();
// Props
const props = defineProps({
    type: {
        type: Number,
        default: 1  // 1:Discipline , 2: Achievement
    }
});

// // Emits
const emit = defineEmits(['select']);
const close = () => emit('close');
const back = () => {
    router.replace({ path: '/discipline' })
}

</script>

<style scoped>
.search-container {
    width: 100%;
    height: 100vh;
    background: rgba(0, 0, 0, 0.5);
    position: fixed;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    z-index: 9999;
}

.search-containerContent {
    width: 600px;
    height: 594px;
    background: linear-gradient(180deg, #FFD8AB 0%, #FFF5D3 22.12%, #FFFFFF 44.38%);
    border-radius: 48px 48px 48px 48px;
    position: absolute;
    top: 50%;
    left: 50%;
    transform: translate(-50%, -50%);
    display: flex;
    flex-direction: column;
    align-items: center;
}

.searchContainerContentTop {
    width: 328px;
    height: 210px;
    display: block;
    margin-top: -30px;
}

.searchContainerContentTopText {
    font-family: PingFang SC, PingFang SC;
    font-weight: 600;
    font-size: 44px;
    color: #1F2A44;
    margin-top: 48px;
}

.searchContainerContentTopTisp {
    font-family: PingFang SC, PingFang SC;
    font-weight: 400;
    font-size: 32px;
    color: #6B7A99;
    margin-top: 28px;
}

.search-container-btn {
    width: 240px;
    height: 96px;
    background: #FFD544;
    border-radius: 92px 92px 92px 92px;
    margin-top: 64px;
    text-align: center;
    line-height: 96px;
    font-family: PingFang SC, PingFang SC;
    font-weight: 500;
    font-size: 28px;
    color: #3D2800;
}
</style>
