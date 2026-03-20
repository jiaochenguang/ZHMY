<template>
    <div class="page">

        <!-- 顶部区域 -->
        <div class="header">
            <!-- 挂绳图片 -->
            <img class="top-icon"
                :src="pageId == 1 ? 'https://dyanyapi.elecottech.com/h5_static_img/XXQG/FormTopIcon.png' : 'https://dyanyapi.elecottech.com/h5_static_img/XXQG/FormTopIcon1.png'" />
            <div class="group">
                <div class="group-title">{{ pageId == 1 ? '社会组' : '青少年组' }}</div>
                <div class="group-desc">{{ pageId == 1 ? '广大摄影爱好者' : '2008年4月（包含4月）之后出生的青少年' }}</div>
            </div>
        </div>

        <div class="content">

            <!-- 基础信息 -->
            <div class="card">
                <div class="card-title">基础信息</div>
                <div class="form-item">
                    <div class="label">真实姓名 <span>*</span></div>
                    <input v-model="form.username" class="input" placeholder="作为获奖证书署名，请勿填写昵称">
                </div>

                <div class="form-item">
                    <div class="label">联系电话 <span>*</span></div>
                    <input v-model="form.phone" type="number" class="input" placeholder="用于接收获奖通知、证书对接信息">
                </div>

                <div class="form-item">
                    <div class="label">
                        所在地 <span>*</span>
                        <span class="tip">（关联城市级赛事评选，请准确填写）</span>
                    </div>

                    <div :class="['select', form.areaName ? 'select1' : '']" @click="chooseRegion">
                        <span>{{ form.areaName ? form.provinceName + '/' + form.cityName + '/' + form.areaName :
                            '请选择所在地区'
                        }}</span>
                        <img class="arrow" src="https://dyanyapi.elecottech.com/h5_static_img/XXQG/FormDownArrow.png">
                    </div>
                </div>

            </div>


            <!-- 补充信息 -->
            <div class="card" v-if="pageId == 1">
                <div class="card-title">补充信息</div>
                <div class="form-item">
                    <div class="label">工作单位/所属机构</div>
                    <input v-model="form.schoolName" class="input" placeholder="选填，同步展示在获奖证书">
                </div>

            </div>

            <!-- 专属信息 -->
            <div class="card" v-if="pageId == 2">
                <div class="card-title">专属信息</div>
                <div class="form-item">
                    <div class="label">学校<span>*</span></div>
                    <input v-model="form.schoolName" class="input" placeholder="请输入学校名称">
                </div>
                <div class="form-item">
                    <div class="label">监护人姓名<span>*</span></div>
                    <input v-model="form.guardianName" class="input" placeholder="请填写法定监护人姓名">
                </div>
                <div class="form-item">
                    <div class="label">监护人联系电话<span>*</span></div>
                    <input type="number" v-model="form.guardianPhone" class="input" placeholder="用于未成年人获奖权益确认">
                </div>

            </div>


            <!-- 参赛信息 -->
            <div class="card">
                <div class="card-title">参赛信息</div>
                <div class="form-item" v-if="pageId == 1">
                    <div class="label">
                        <!-- <span class="labelTsiap">（可多选，最多选3个）</span> -->
                        参赛单元 <span>*</span>
                    </div>
                    <div :class="['select', form.unit ? 'select1' : '']" @click="chooseGroup">
                        <span>{{ form.unit ? form.unit : '选择单元' }}</span>
                        <img class="arrow" src="https://dyanyapi.elecottech.com/h5_static_img/XXQG/FormDownArrow.png">
                    </div>
                </div>
                <div class="form-item" v-if="pageId == 2">
                    <div class="label">
                        参赛单元 <span>*</span>
                    </div>
                    <input style="background: #F4F4F4;" class="input" disabled value="青少年眼中的美丽中国"
                        placeholder="用于未成年人获奖权益确认">
                </div>

                <div class="form-item">
                    <div class="label">作品名称 <span>*</span></div>
                    <input v-model="form.productName" maxlength="10" class="input" placeholder="限10字内，与上传作品内容对应">
                </div>
                <!-- 上传作品 -->
                <div class="upload">
                    <img class="upload-icon" src="https://dyanyapi.elecottech.com/h5_static_img/XXQG/upLoadIcon1.png"
                        @click="uploadWork" v-if="!form.productImage">
                    <img class="upload-icon" :src="form.productImage" v-else>
                    <div class="chongxinUp" v-if="form.productImage" @click="uploadWork">重新上传</div>
                </div>

            </div>
            <!-- 协议 -->
            <div class="agree">
                <div class="agree-item" @click="agree1 = !agree1">
                    <img class="agree-icon" :src="agree1 ? agreeIcon : nAgreeIcon">
                    <div>本人已阅读并同意<span @click="BQXY">版权协议</span></div>
                </div>

                <div class="agree-item" @click="agree2 = !agree2">
                    <img class="agree-icon" :src="agree2 ? agreeIcon : nAgreeIcon">
                    <div>本人已阅读并同意<span @click="MZSM">免责声明</span></div>
                </div>
            </div>
            <!-- 提交 -->
            <button class="submit" @click="submitFn">
                提交报名
            </button>
        </div>
        <!-- height: '75vh', -->
        <van-popup v-model:show="showRegion" :round="true" position="bottom"
            :style="{ width: '100%', borderRadius: '32px 32px 0 0' }">
            <div class="RegionView">
                <van-cascader v-model="cascaderValue" :field-names="fieldNames" title="请选择所在地区" :options="options"
                    @close="showRegion = false" @change="onCascaderChange" @finish="onCascaderFinish" />
                <div class="RegionViewBottom"></div>
            </div>
        </van-popup>

        <van-popup v-model:show="showUnit" :round="true" position="bottom"
            :style="{ width: '100%', borderRadius: '32px 32px 0 0' }">
            <div class="UnitView">
                <div class="UnitViewTop">
                    <div class="UnitViewTopItem"></div>
                    <div class="UnitViewTopItem">选择单元</div>
                    <div class="UnitViewTopItem" @click="showUnit = false">
                        <img class="UnitViewTopItemClose"
                            src="https://dyanyapi.elecottech.com/h5_static_img/XXQG/PupopClose.png" alt="">
                    </div>
                </div>
                <div class="UnitViewMin">
                    <div class="UnitViewMinItem" v-for="(item, index) in unitList" :key="index"
                        @click="radioUnitFn(index)">
                        <div class="UnitViewMinItemLeft">
                            {{ item.title }}
                        </div>
                        <!-- item.check -->
                        <img class="UnitViewMinItemRight"
                            :src="index == unitIndex ? 'https://dyanyapi.elecottech.com/h5_static_img/XXQG/radioActive.png' : 'https://dyanyapi.elecottech.com/h5_static_img/XXQG/radioNIcon.png'"
                            alt="">
                    </div>
                </div>
                <div class="UnitViewBottom" @click="UnitConfirm">
                    确认
                </div>
            </div>
        </van-popup>
    </div>
</template>


<script setup lang="ts">
import { ref, onMounted, onActivated } from "vue"
import { useRouter, useRoute } from 'vue-router'
import { Icon, showToast, closeToast, showLoadingToast } from 'vant';
import { area, submit, upload, userInfo, edit } from "@/api/index";

// import { areaList } from '@vant/area-data';

const route = useRoute()


const router = useRouter()
let pageId = ref('')

const BQXY = () => {
    router.push('/copyright')
}
const MZSM = () => {
    router.push('/disclaimer')
}


// 地区选择
let showRegion = ref(false)

let cascaderValue = ref('')

const options = ref([

]);
const chooseRegion = () => {
    console.log("选择地区")
    showRegion.value = true
}
const getRegion = () => {
    area({
        parentId: parentId.value
    }).then(res => {

        if (parentId.value === 0) {
            options.value = res.data.response.map(item => {
                return {
                    id: item.id,
                    name: item.name,
                    children: []
                }
            })
        }
        if (parentId.value !== 0 && tabIndexs.value === 0) {
            let index = options.value.findIndex(item => item.id === parentId.value)
            options.value[index].children = res.data.response.map(item => {
                return {
                    id: item.id,
                    name: item.name,
                    children: []
                }
            })
        }
        if (parentId.value !== 0 && tabIndexs.value === 1) {
            let index1 = options.value.findIndex(item => item.id === provinceInfo.value.id)
            let index2 = options.value[index1].children.findIndex(item => item.id === cityInfo.value.id)
            console.log(options.value[index1].children[index2].children)
            options.value[index1].children[index2].children = res.data.response.map(item => {
                return {
                    id: item.id,
                    name: item.name
                }
            })
        }


        closeToast();

        // console.log(options.value)
    })
}
// 获取地区数据
let tabIndexs = ref(0)
let parentId = ref(0)
const fieldNames = {
    text: 'name',
    value: 'id',
    children: 'children',
};
let provinceInfo = ref({})
let cityInfo = ref({})
let areaInfo = ref({})
const onCascaderChange = async ({ value, tabIndex, selectedOptions }) => {
    showLoadingToast('加载中...')
    if (parentId.value == 0) {
        provinceInfo.value = selectedOptions[0]
        parentId.value = value
        tabIndexs.value = tabIndex
        getRegion()


    } else if (tabIndexs.value == 0) {
        parentId.value = value
        tabIndexs.value = tabIndex
        cityInfo.value = selectedOptions[0].children.find(item => item.id == value)
        getRegion()

    } else {
        parentId.value = value
        tabIndexs.value = tabIndex
        selectedOptions[0].children.forEach(item => {
            if (item.children.length > 0) {
                const res = item.children.find(itemw => itemw.id === value);
                console.log(res)
                if (res) {
                    areaInfo.value = res
                    closeToast();
                    return false
                }
            }
        })
    }
};
const onCascaderFinish = ({ selectedOptions }) => {
    console.log(selectedOptions)
    form.value.provinceId = selectedOptions[0].id
    form.value.provinceName = selectedOptions[0].name
    form.value.cityId = selectedOptions[1].id
    form.value.cityName = selectedOptions[1].name
    form.value.areaId = selectedOptions[2].id
    form.value.areaName = selectedOptions[2].name
    showRegion.value = false;
    // form.value.provinceId = selectedOptions.map((option) => option.code).join('/')
    // if (filterIndex.value >= 0 && filterIndex.value < PXList.value.length) {
    //     PXList.value[filterIndex.value].title = selectedOptions.map((option) => option.name).join('/')
    // }
};



// 选择单元
let showUnit = ref(false)
const unitList = ref([])
let unitIndex = ref(-1)
let unitText = ref('')




const radioUnitFn = (index: number) => {
    // unitList.value[index].check = !unitList.value[index].check
    unitIndex.value = index
}
const UnitConfirm = () => {
    form.value.unit = unitList.value[unitIndex.value].title
    showUnit.value = false
    // form.value.unit = unitList.value.filter(i => i.check).map(i => i.title).join(',')
    // console.log(form.value.unit)
}
const chooseGroup = () => {
    console.log("选择单元")
    showUnit.value = true
}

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
        console.log('选择文件后触发', e)
        const file = e.target.files[0]
        if (!file) return
        console.log('选中的文件：', file)
        const formData = new FormData()
        formData.append('file', file)
        // ✅ 在这里写上传逻辑（axios / uni.uploadFile）
        upload(formData).then(res => {
            console.log('上传成功：', res)
            form.value.productImage = res.data.response
        })
    }
    // 3. 模拟点击，打开文件选择器
    input.click()
}

const agreeIcon =
    "https://dyanyapi.elecottech.com/h5_static_img/XXQG/agree.png"

const nAgreeIcon =
    "https://dyanyapi.elecottech.com/h5_static_img/XXQG/NAgree.png"

const agree1 = ref(false)
const agree2 = ref(false)

// 获取用户信息
// let userInfoData = ref({})
// const getUserInfo = () => {
//     userInfo({
//         userId: localStorage.getItem('XXQGSYDS_2026318_userId')
//     }).then(res => {
//         console.log(res)
//         userInfoData.value = res.data.response
//     })
// }



let form = ref({
    userId: '',
    username: "",
    phone: "",
    provinceId: '',
    provinceName: '',
    cityId: '',
    cityName: '',
    areaId: '',
    areaName: '',
    schoolName: "",

    // 学生组
    guardianName: "",
    guardianPhone: "",

    type: '',
    unit: "",
    productName: "",
    productImage: ""
})



const submitFn = () => {
    // if (userInfoData.value.isProduct) {
    //     showToast('您已提交作品，请勿重复提交')
    //     return
    // }
    form.value.userId = localStorage.getItem('XXQGSYDS_2026318_userId')
    form.value.type = pageId.value
    if (form.value.username == '') {
        showToast('请填写用户名')
        return false
    }
    if (form.value.phone == '') {
        showToast('请填写用户手机号')
        return false
    }
    if (form.value.areaName == '') {
        showToast('请选择所在地')
        return false
    }
    if (pageId.value == 2) {
        if (form.value.schoolName == '') {
            showToast('请填写学校名称')
            return false
        }
        if (form.value.guardianName == '') {
            showToast('请填写监护人姓名')
            return false
        }
        if (form.value.guardianPhone == '') {
            showToast('请填写监护人电话')
            return false
        }
    }
    if (pageId.value == 1) {
        if (form.value.unit == '') {
            showToast('请选择单元')
            return false
        }
    }

    if (form.value.productName == '') {
        showToast('请填写作品名称')
        return false
    }
    if (form.value.productImage == '') {
        showToast('请上传作品')
        return false
    }

    if (!agree1.value) {
        showToast('请阅读并同意 版权协议')
        return false
    }
    if (!agree2.value) {
        showToast('请阅读并同意 免责说明')
        return false
    }
    if (pageId.value == 2) {
        form.value.unit = '青少年眼中的美丽中国'
    }

    console.log('form.value.id', form.value.id)
    if (form.value.id) {
        edit(form.value).then(res => {
            console.log(res)
            router.push('/submission')
        })
    } else {
        submit(form.value).then(res => {
            console.log(res)
            router.push('/submission')
        })
    }
}


const setUnit = () => {
    let list
    if (pageId.value == 1) {
        list = [{
            id: 1,
            title: '百鸟欢鸣',
            check: false
        },
        {
            id: 2,
            title: '花开盛世',
            check: false
        },
        {
            id: 3,
            title: '神奇物种',
            check: false
        },
        ]

    } else if (pageId.value == 2) {
        list = [
            {
                id: 4,
                title: '青少年眼中的美丽中国',
                check: false
            }
        ]
    }
    unitList.value = list
}
onActivated(() => {
    // let userId = localStorage.getItem('XXQGSYDS_2026318_userId')
    // if (userId) {
    //     getUserInfo()
    // }
    if (route.query.id) {
        pageId.value = route.query.id
        setUnit()
    }
})
onMounted(() => {
    getRegion()
    if (route.query.pageData) {
        const pageData = JSON.parse(decodeURIComponent(route.query.pageData))
        pageId.value = pageData.type
        form.value = pageData
    } else {
        pageId.value = route.query.id
    }
    console.log(pageId.value, 'pageId.value')
    setUnit()
})
</script>


<style scoped>
.page {
    width: 100%;
    min-height: 100vh;
    margin: auto;
    padding-bottom: 50px;
    box-sizing: border-box;
    background: #f3f5f7;
    background: linear-gradient(180deg, #C5FFF4 0%, #F7FAFF 14.65%);
}

/* 头部 */
.header {
    position: relative;
    height: 300px;
    padding: 32px 32px 0 32px;
    box-sizing: border-box;
}

.nav {
    display: flex;
    align-items: center;
    justify-content: center;
    position: relative;
}

.back {
    position: absolute;
    left: 0;
    font-size: 40px;
}

.title {
    font-size: 32px;
    font-weight: 600;
}

.top-icon {
    position: absolute;
    right: 40px;
    top: 40px;
    width: 180px;
    height: 307px;
}

/* 组 */
.group {
    margin-top: 60px;
}

.group-title {
    font-family: PingFang SC, PingFang SC;
    font-weight: 600;
    font-size: 52px;
    color: #131A17;
}

.group-desc {
    margin-top: 10px;
    font-family: PingFang SC, PingFang SC;
    font-weight: 400;
    font-size: 24px;
    color: #5E6662;
}

/* 内容 */
.content {
    padding: 30px;
}

.card:first-child {
    margin-top: -50px;
}

/* 卡片 */
.card {
    background: #fff;
    border-radius: 24px;
    padding: 30px;
    margin-bottom: 26px;
    position: relative;
    z-index: 9;
}

.card-title {
    font-family: PingFang SC, PingFang SC;
    font-weight: 600;
    font-size: 32px;
    color: #131A17;
    margin-bottom: 24px;
}

/* 表单 */
.form-item {
    margin-bottom: 24px;
}

.label {
    font-family: PingFang SC, PingFang SC;
    font-weight: 400;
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
    color: #5E6662;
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
}

.select1 {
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

/* 协议 */
.agree {
    margin-top: 32px;
}

.agree-item {
    display: flex;
    align-items: center;
    justify-content: center;
    margin-bottom: 16px;
    font-family: PingFang SC, PingFang SC;
    font-weight: 400;
    font-size: 28px;
    color: #5E6662;
}

.agree-item div span {
    color: #131A17;
}

.agree-icon {
    width: 32px;
    height: 32px;
    margin-right: 16px;
}

/* 提交 */
.submit {
    width: 100%;
    height: 96px;
    border: none;
    border-radius: 60px;
    background: #131A17;
    color: #9DF850;
    margin-top: 52px;
    font-family: PingFang SC, PingFang SC;
    font-weight: 500;
    font-size: 32px;
    color: #9DF850;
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
</style>