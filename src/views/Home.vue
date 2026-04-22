<template>
    <div class="HomePage">
        <!-- <img class="HomePageTop" src="https://dyanyapi.elecottech.com/h5_static_img/ZHMY/ZHMYHomeTop.png" alt=""> -->
        <div class="HomePageTop"></div>
        <div class="HomePageContent">
            <div class="form-item">
                <div class="label">
                    区县
                </div>
                <div :class="['select', form.area ? 'select1' : 'select2']" @click="chooseRegion(1)">
                    <span style="display: flex;" v-if="form.area">
                        {{ form.area }}
                    </span>
                    <span v-else>请选择您的区县</span>
                    <img class="arrow" src="https://dyanyapi.elecottech.com/h5_static_img/XXQG/FormDownArrow.png">
                </div>
            </div>
            <div class="form-item">
                <div class="label">
                    学校
                </div>
                <div :class="['select', form.schoolName ? 'select1' : 'select2']" @click="chooseRegion(2)">
                    <span style="display: flex;" v-if="form.schoolName">
                        {{ form.schoolName }}
                    </span>
                    <span v-else>请选择您的学校</span>
                    <img class="arrow" src="https://dyanyapi.elecottech.com/h5_static_img/XXQG/FormDownArrow.png">
                </div>
            </div>
            <div class="form-item">
                <div class="label">姓名</div>
                <input v-model="form.name" class="input" placeholder="请填写您的姓名">
            </div>
            <div class="formBtn" @click="nextFn">下一步</div>
        </div>
        <van-popup v-model:show="showSearch" closeable :style="{ height: '100%' }" position="bottom">
            <div class="searchView">
                <SearchSelector :type="searchType" :district="form.area" @select="onConfirm" />
            </div>
        </van-popup>
    </div>
</template>
<script setup lang="ts">
import { user } from "@/api/index";
import { ref, reactive, toRef, onMounted, watch, onActivated, computed } from 'vue'
import { Icon, showToast, closeToast, showLoadingToast } from 'vant';
import { useRouter } from 'vue-router';
import SearchSelector from '../components/SearchSelector.vue'
const router = useRouter()
// 地区选择
// let showRegion = ref(false)
let searchType = ref(1)
let showSearch = ref(false)
let form = ref({
    area: '',
    schoolName: '',
    name: '',
})
const chooseRegion = (num: number) => {
    searchType.value = num
    if (num == 2) {
        if (!form.value.area) {
            showToast('请先选择区县')
            return
        }
    }
    showSearch.value = true
}
const onConfirm = (data: any) => {
    // console.log('选中:', data);
    if (data.type == 'district') {
        form.value.area = data.value
        form.value.schoolName = ''
    }
    if (data.type == 'school') {
        form.value.schoolName = data.value
    }
    showSearch.value = false
}
const nextFn = () => {
    router.push({
        path: '/selectGrade',
        query: {
            form: encodeURIComponent(JSON.stringify(form.value))
        }
    })
}
const getUserInfo = (id) => {
    user({
        userId: id
    }).then(res => {
        console.log(res)
        if (res.data.response.name && res.data.response.grade) {
            router.push('/discipline')
        }
    })
}
onMounted(() => {
    let userId = localStorage.getItem('ZHMY_2026422_userId')
    if (userId) {
        getUserInfo(userId)
    }
})
</script>
<style scoped>
.HomePage {
    width: 100%;
    min-height: 100vh;
    background: #F5F9FF;
}

.HomePageTop {
    width: 100%;
    height: 414px;
    background: url('https://dyanyapi.elecottech.com/h5_static_img/ZHMY/ZHMYHomeTop.png') no-repeat;
    background-size: cover;
    background-position: bottom center;
}

.HomePageContent {
    width: 686px;
    padding: 32px;
    box-sizing: border-box;
    background: #fff;
    margin: -50px auto 0px auto;
    position: relative;
    z-index: 9;
    border-radius: 30px 30px 0 0;
}

/* 表单 */
.form-item {
    margin-bottom: 24px;
}

.label {
    font-family: PingFang SC, PingFang SC;
    font-weight: 500;
    font-size: 28px;
    color: #131A17;
    margin-top: 24px;
}

.label span {
    color: #ff4d4f;
}

.tip {
    color: #999;
    font-size: 22px;
}

input::placeholder {
    color: #B0B0B0;
}

/* 输入框 */
.input {
    font-family: PingFang SC, PingFang SC;
    font-weight: 400;
    font-size: 28px;
    width: 622px;
    height: 80px;
    border-radius: 24px 24px 24px 24px;
    border: 2px solid #EEEEEE;
    padding: 0 24px;
    box-sizing: border-box;
    color: #000;
    outline: none;
    margin-top: 16px;
}

/* 选择 */
.select {
    width: 100%;
    height: 80px;
    border-radius: 24px 24px 24px 24px;
    border: 2px solid #EEEEEE;
    padding: 0 20px;
    box-sizing: border-box;
    display: flex;
    align-items: center;
    justify-content: space-between;
    font-family: PingFang SC, PingFang SC;
    font-weight: 400;
    font-size: 28px;
    margin-top: 16px;
    color: #5E6662;
}

.select span {
    display: -webkit-box;
    -webkit-box-orient: vertical;
    -webkit-line-clamp: 1;
    overflow: hidden;
    text-overflow: ellipsis;
    color: #B0B0B0;
}

.select1 span {
    color: #000 !important;
}

.arrow {
    width: 28px;
}

.formBtn {
    width: 570px;
    height: 104px;
    background: #FFD544;
    border-radius: 80px 80px 80px 80px;
    text-align: center;
    line-height: 104px;
    margin: 64px auto 0 auto;
    font-family: PingFang SC, PingFang SC;
    font-weight: 500;
    font-size: 32px;
    color: #3D2800;
}

.searchView {
    padding-top: 90px;
}
</style>