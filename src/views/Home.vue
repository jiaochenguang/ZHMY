<template>
    <div class="HomePage">
        <img class="ImgTW" src="https://dyanyapi.elecottech.com/h5_static_img/XXQG/QHSX2.png" alt="">
        <img class="infoImg" src="https://dyanyapi.elecottech.com/h5_static_img/XXQG/QHSXINFO.png" alt="">
        <div class="HomePageContent">
            <div class="form-item">
                <div class="label">
                    地、市、区县
                </div>
                <div :class="['select', form.provinceName ? 'select1' : 'select2']" @click="chooseRegion">
                    <span style="display: flex;" v-if="form.provinceName || form.cityName || form.areaName">
                        <span v-if="form.provinceName">{{ form.provinceName }}</span>
                        <span v-if="form.cityName">/{{ form.cityName }}</span>
                        <span v-if="form.areaName">/{{ form.areaName }}</span>
                    </span>
                    <span v-else>请选择所在地区</span>
                    <img class="arrow" src="https://dyanyapi.elecottech.com/h5_static_img/XXQG/FormDownArrow.png">
                </div>
            </div>
            <div class="form-item">
                <div class="label">学校 (全称)</div>
                <input v-model="form.schoolName" class="input" placeholder="请输入学校 (全称)">
            </div>
            <div class="form-item">
                <div class="label">作者姓名</div>
                <input v-model="form.name" class="input" placeholder="请输入作者姓名">
            </div>
            <div class="form-item">
                <div class="label">性别</div>
                <input v-model="form.sex" class="input" placeholder="请输入性别">
            </div>
            <div class="form-item">
                <div class="label">年龄</div>
                <input v-model="form.age" class="input" placeholder="请输入年龄">
            </div>
            <div class="form-item">
                <div class="label">联系方式</div>
                <input v-model="form.phone" type="number" class="input" placeholder="请输入联系方式">
            </div>
            <div class="form-item">
                <div class="label">指导教师</div>
                <input v-model="form.teacherName" class="input" placeholder="请输入指导老师">
            </div>
        </div>
        <img class="infoImg" src="https://dyanyapi.elecottech.com/h5_static_img/XXQG/QHSXINFO.png" alt="">
        <div class="HomePageContent">
            <div class="form-item">
                <div class="label">作品名称</div>
                <input v-model="form.productName" class="input" placeholder="请输入作者/团队姓名">
            </div>
            <div class="form-item">
                <div class="label">
                    活动组别
                </div>
                <div :class="['select', form.productGroup ? 'select1' : 'select2']" @click="choosePopup(1)">
                    <span style="display: flex;" v-if="form.productGroup">
                        {{ form.productGroup }}
                    </span>
                    <span v-else>请选择活动组别</span>
                    <img class="arrow" src="https://dyanyapi.elecottech.com/h5_static_img/XXQG/FormDownArrow.png">
                </div>
            </div>
            <div class="form-item">
                <div class="label">
                    作品类别
                </div>
                <div :class="['select', form.productType ? 'select1' : 'select2']" @click="choosePopup(2)">
                    <span style="display: flex;" v-if="form.productType">
                        {{ form.productType }}
                    </span>
                    <span v-else>请选择作品类别</span>
                    <img class="arrow" src="https://dyanyapi.elecottech.com/h5_static_img/XXQG/FormDownArrow.png">
                </div>
            </div>
            <div class="form-item">
                <div class="label">作品尺寸</div>
                <input v-model="form.productSize" class="input" placeholder="请输入作品尺寸">
            </div>
            <div class="form-item">
                <div class="label">上传作品</div>
                <div class="upload">
                    <img class="upload-icon" src="https://dyanyapi.elecottech.com/h5_static_img/XXQG/QHSWUpLoadIcon.png"
                        @click="uploadWork" v-if="!form.imageUrl">
                    <img class="upload-icon" :src="form.imageUrl" v-else>
                    <div class="chongxinUp" v-if="form.imageUrl" @click="uploadWork">重新上传</div>
                </div>
            </div>
            <div class="tisp">上传电子版图片JPG格式，清晰度300DPI<br /> 文件大小需大于3MB小于等于5MB</div>
            <div class="formItemBtn" @click="submitFn">立即提交</div>
        </div>
        <img class="ImgTW" src="https://dyanyapi.elecottech.com/h5_static_img/XXQG/QHSX1.png" alt="">
        <van-popup v-model:show="showRegion" :round="true" position="bottom"
            :style="{ width: '100%', borderRadius: '32px 32px 0 0' }">
            <div class="RegionView">
                <van-cascader v-model="cascaderValue" :field-names="fieldNames" title="请选择所在地区" :options="options"
                    @close="showRegion = false" @finish="onCascaderFinish" />
                <div class="RegionViewBottom"></div>
            </div>
        </van-popup>

        <van-popup v-model:show="showPopup" :round="true" position="bottom"
            :style="{ width: '100%', borderRadius: '32px 32px 0 0' }">
            <div class="UnitView">
                <div class="UnitViewTop">
                    <div class="UnitViewTopItem"></div>
                    <div class="UnitViewTopItem">{{ popupText }}</div>
                    <div class="UnitViewTopItem" @click="showPopup = false">
                        <img class="UnitViewTopItemClose"
                            src="https://dyanyapi.elecottech.com/h5_static_img/XXQG/PupopClose.png" alt="">
                    </div>
                </div>
                <div class="UnitViewMin">
                    <div class="UnitViewMinItem" v-for="(item, index) in PopupList" :key="index"
                        @click="radioUnitFn(index)">
                        <div class="UnitViewMinItemLeft">
                            {{ item }}
                        </div>
                        <img class="UnitViewMinItemRight"
                            :src="index == PopupIndex ? 'https://dyanyapi.elecottech.com/h5_static_img/XXQG/radioActive.png' : 'https://dyanyapi.elecottech.com/h5_static_img/XXQG/radioNIcon.png'"
                            alt="">
                    </div>
                </div>
                <div class="UnitViewBottom" @click="UnitConfirm">
                    确认
                </div>
            </div>
        </van-popup>
        <van-popup v-model:show="showTC" :closeOnClickOverlay="false" :round="true" position="center"
            :style="{ width: '100%', borderRadius: '32px 32px 0 0', background: 'transparent' }">
            <div class="RegionView1">
                <div class="RegionView1Content">
                    <img class="TCImage" src="https://dyanyapi.elecottech.com/h5_static_img/XXQG/QHSXTC1.png" alt="">
                    <div class="RegionView1Btn" @click="backLD">好的</div>
                </div>
            </div>
        </van-popup>
        <div class="loading_view_zhuanquan" v-if="is_loading">
            <div class="loading_view_zhuanquan_text">
                <van-loading size="44px" color="#fff" text-color="#fff" vertical>图片上传中...</van-loading>
            </div>
        </div>
    </div>
</template>
<script setup lang="ts">
import { login, save, upload, user } from "@/api/index";

import { storeToRefs } from 'pinia'
import { ref, reactive, toRef, onMounted, watch, onActivated, computed } from 'vue'
import { Icon, showToast, closeToast, showLoadingToast } from 'vant';

import city from '@/utils/city.json'
let userId = ref('')
let showTC = ref(false)
let is_loading = ref(false)
// 地区选择
let showRegion = ref(false)
let cascaderValue = ref('')
let popupText = ref('')
const options = ref([]);
let showPopup = ref(false)
let PopupList = ref([])
let PopupIndex = ref(-1)
let activityCategory = ref(['幼儿组4-6岁', '小学A组（7-9岁）', '小学B组（10-12岁）', '初中组13-15岁', '高中组16-18岁', '高校组19-23岁', '教师组24-60岁', '社会组（根据实际年龄填报）'])
let workCategory = ref(['美术类', '国画类', '硬笔书法类', '软笔书法类'])
let activityCategoryIndex = ref(-1)
let workCategoryIndex = ref(-1)
let popupTtype = ref(0)


let form = ref({
    provinceName: '',
    cityName: '',
    areaName: '',
    schoolName: '',
    name: '',
    sex: '',
    age: '',
    phone: '',
    teacherName: '',
    productName: '',
    productGroup: '',
    productType: '',
    productSize: '',
    imageUrl: '',
})
const fieldNames = {
    text: 'text',
    value: 'value',
    children: 'children',
};

const backLD = () => {
    window.location.href = 'https://ugditui.cn/h5/act_transfer?should_full_screen=1&hide_nav_bar=1&hide_status_bar=1&rid=7629303075538237415&magic_source=2653925805_1536181_0_7629303075651483623'
}
const radioUnitFn = (index: number) => {
    PopupIndex.value = index
}
const UnitConfirm = () => {
    if (popupTtype.value == 1) {
        activityCategoryIndex.value = PopupIndex.value
        form.value.productGroup = activityCategory.value[PopupIndex.value]
    } else {
        workCategoryIndex.value = PopupIndex.value
        form.value.productType = workCategory.value[PopupIndex.value]
    }
    showPopup.value = false
}
const chooseRegion = () => {
    showRegion.value = true
}

const choosePopup = (num: number) => {
    popupTtype.value = num
    if (num == 1) {
        PopupList.value = activityCategory.value
        PopupIndex.value = activityCategoryIndex.value
    } else {
        PopupList.value = workCategory.value
        PopupIndex.value = workCategoryIndex.value
    }
    showPopup.value = true
}
const onCascaderFinish = ({ selectedOptions }) => {
    form.value.provinceName = selectedOptions[0].text
    if (selectedOptions[1]) {
        form.value.cityName = selectedOptions[1].text
    } else {
        form.value.cityName = ''
    }
    if (selectedOptions[2]) {
        form.value.areaName = selectedOptions[2].text
    } else {
        form.value.areaName = ''
    }
    showRegion.value = false;
};

const uploadWork = () => {
    const input = document.createElement('input')
    input.type = 'file'
    input.accept = 'image/*' // 只选图片，要所有文件删掉这行

    // ✅ 全端强制：只选图片，禁止拍照
    input.setAttribute('capture', 'files')
    input.removeAttribute('capture') // 双重保险
    input.setAttribute('style', 'display:none;')

    // 2. 选择文件后触发
    input.onchange = (e) => {
        is_loading.value = true
        console.log('选择文件后触发', e)
        const file = e.target.files[0]
        if (!file) return
        console.log('选中的文件：', file)
        const formData = new FormData()
        formData.append('file', file)

        // ✅ 在这里写上传逻辑（axios / uni.uploadFile）
        upload(formData).then(res => {
            console.log('上传成功：', res)
            form.value.imageUrl = res.data.response
            is_loading.value = false
        })
    }
    // 3. 模拟点击，打开文件选择器
    input.click()
}

const loginFn = () => {
    login().then(res => {
        userId.value = res.data.response
        localStorage.setItem('QHSXJWWL_2026416_userId', res.data.response)
    })
}
const getUserInfo = () => {
    user({
        userId: userId.value
    }).then(res => {
        console.log(res)
        if (res.data.response.name) {
            showTC.value = true
        }
    })
}
const submitFn = () => {
    const requiredFields = [
        { field: 'provinceName', label: '所在地区', type: 'select' },
        { field: 'schoolName', label: '学校' },
        { field: 'name', label: '作者姓名' },
        { field: 'sex', label: '性别' },
        { field: 'age', label: '年龄' },
        { field: 'phone', label: '联系方式' },
        // { field: 'teacherName', label: '指导教师' },
        { field: 'productName', label: '作品名称' },
        { field: 'productGroup', label: '活动组别', type: 'select' },
        { field: 'productType', label: '作品类别', type: 'select' },
        { field: 'productSize', label: '作品尺寸' },
        { field: 'imageUrl', label: '作品图片', type: 'select' },
    ];

    for (const item of requiredFields) {
        if (item.field === 'provinceName') {
            if (!form.value.provinceName || !form.value.cityName || !form.value.areaName) {
                showToast('请选择所在地区');
                return;
            }
        } else if (!form.value[item.field]) {
            const msg = item.type === 'select' ? '请选择' : '请填写';
            showToast(`${msg}${item.label}`);
            return;
        }
    }

    form.value.id = userId.value
    save(form.value).then(res => {
        console.log(res)
        showTC.value = true
    })
}

onMounted(() => {
    options.value = city.response
    userId.value = localStorage.getItem('QHSXJWWL_2026416_userId')
    if (userId.value) {
        getUserInfo()
    } else {
        loginFn()
    }
})
</script>
<style scoped>
.HomePage {
    width: 100%;
    min-height: 100vh;
    overflow-y: scroll;
    background: #F9E4CC;
}

.ImgTW {
    width: 100%;
}

.infoImg {
    width: 468px;
    display: block;
    margin: 0 auto;
}

.HomePageContent {
    width: 686px;
    margin: 42px auto 52px auto;
    padding: 32px;
    box-sizing: border-box;
    border-radius: 32px 32px 32px 32px;
    background: #FFFFFF;
}

/* 表单 */
.form-item {
    margin-bottom: 24px;
}

.label {
    font-family: PingFang SC, PingFang SC;
    font-weight: 400;
    font-size: 28px;
    color: #930005;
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

/* 上传 */
.upload {
    width: 622px;
    height: 280px;
    border-radius: 20px 20px 20px 20px;
    overflow: hidden;
    position: relative;
    margin-top: 12px;

}

.chongxinUp {
    width: 622px;
    height: 72px;
    line-height: 72px;
    background: rgba(0, 0, 0, .6);
    position: absolute;
    bottom: 0;
    left: 0;
    right: 0;
    z-index: 9;
    font-family: PingFang SC, PingFang SC;
    font-weight: 500;
    font-size: 28px;
    color: #FFFFFF;
    text-align: center;
}

.upload-icon {
    width: 622px;
    height: 280px;
    object-fit: cover;
}

.upload-text {
    margin-top: 20px;
    font-size: 28px;
}

.upload-tip {
    margin-top: 10px;
    color: #999;
    font-size: 22px;
}

.tisp {
    font-family: Source Han Sans CN, Source Han Sans CN;
    font-weight: 400;
    font-size: 20px;
    color: #930005;
    line-height: 28px;
    margin-top: 16px;
}

.formItemBtn {
    width: 450px;
    height: 88px;
    background: #FF6833;
    border-radius: 80px 80px 80px 80px;
    text-align: center;
    line-height: 88px;
    font-family: PingFang SC, PingFang SC;
    font-weight: 500;
    font-size: 32px;
    color: #FFFFFF;
    margin: 0 auto;
    margin-top: 60px;
}

.UnitViewTopItemClose {
    width: 44px;
    height: 44px;
}

.UnitView {
    width: 100%;
    padding: 76px 32px;
    box-sizing: border-box;
}

.UnitViewTop {
    width: 100%;
    display: flex;
    align-items: center;
    justify-content: space-between;
}

.UnitViewTopItemClose {
    width: 44px;
    height: 44px;
}

.UnitViewTopItem {
    font-family: PingFang SC, PingFang SC;
    font-weight: 600;
    font-size: 32px;
    color: #131A17;
    text-align: center;
}

.UnitViewMin {
    width: 100%;
    margin-top: 54px;
}

.UnitViewMinItem:first-child {
    margin-top: 0px;
}

.UnitViewMinItem {
    width: 100%;
    height: 92px;
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 0 24px;
    box-sizing: border-box;
    background: #F9FAFB;
    border-radius: 28px 28px 28px 28px;
    border: 2px solid #E5E7EB;
    margin-top: 24px;
}

.UnitViewMinItemLeft {
    font-family: PingFang SC, PingFang SC;
    font-weight: 500;
    font-size: 32px;
    color: #131A17;
    display: flex;
    align-items: center;
}

.UnitViewMinItemRight {
    width: 40px;
    height: 40px;
}

.UnitViewBottom {
    width: 100%;
    height: 96px;
    background: #131A17;
    border-radius: 64px 64px 64px 64px;
    margin-top: 48px;
    text-align: center;
    line-height: 96px;
    font-family: PingFang SC, PingFang SC;
    font-weight: 500;
    font-size: 32px;
    color: #9DF850;
}

.RegionView {
    padding-top: 30px;
    box-sizing: border-box;
}

.UnitViewMinItemLeftIcon {
    width: 48px;
    height: 48px;
    display: block;
    margin-right: 10px;
}

input {
    border: 0;
    padding: 0;
    margin: 0;
    background: transparent;
    outline: 0;
}

.labelTsiap {
    font-family: PingFang SC, PingFang SC;
    font-weight: 400;
    font-size: 24px;
    color: #B0B0B0 !important;
    display: inline-block;
}

.RegionViewBottom {
    width: 100%;
    height: 30px;
}

.UnitViewMinItemDisabled {
    background: #EEEEEE;
}

.UnitViewMinItemLeftDisabled {
    color: #B0B0B0 !important;
}

.UnitViewMinItemRightdisabled {
    width: 60px;
    height: 60px;
    position: relative;
    left: 10px;
}

.Disclaimer {
    width: 100%;
    height: 100%;
}

.TCImage {
    width: 606px;
    /* height: 446px; */
}

.RegionView1Btn {
    width: 310px;
    height: 88px;
    background: #FDB20D;
    border-radius: 50px 50px 50px 50px;
    text-align: center;
    line-height: 88px;
    font-family: PingFang SC, PingFang SC;
    font-weight: 600;
    font-size: 32px;
    color: #FFFFFF;
    position: absolute;
    bottom: 60px;
    left: 50%;
    transform: translate(-50%, 0);
}

.RegionView1Content {
    width: 606px;
    position: relative;
}

.RegionView1 {
    display: flex;
    align-items: center;
    justify-content: center;
}

.loading_view_zhuanquan {
    width: 100%;
    height: 100vh;
    position: fixed;
    top: 0;
    left: 0;
    background: rgba(0, 0, 0, 0.8);
    z-index: 999;
}

.loading_view_zhuanquan_text {
    position: absolute;
    top: 50%;
    left: 50%;
    transform: translate(-50%, -50%);
}
</style>