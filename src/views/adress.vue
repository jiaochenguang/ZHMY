<template>
    <div class="adressPage">
        <img class="adressPageZhengshu" :src="pageDate.certlink" alt="">
        <div class="adressPageTitle">{{ pageDate.title }}</div>
        <div class="adressPageContent">
            <div class="form-item">
                <div class="label">真实姓名 <span>*</span></div>
                <input v-model="form.username" disabled class="input" placeholder="请输入您的姓名">
                <div class="zhu">注：收货人姓名须和证书姓名保持一致</div>
            </div>
            <div class="form-item">
                <div class="label">手机号 <span>*</span></div>
                <input type="number" v-model="form.phone" class="input" placeholder="请输入您的手机号">
            </div>
            <div class="form-item">
                <div class="label">
                    省份 <span>*</span>
                    <span class="tip"></span>
                </div>
                <div :class="['select', form.provice ? 'select1' : '']" @click="chooseProvince('province')">
                    <span>{{ form.provice ? form.provice : '请选择您的省份' }}</span>
                    <img class="arrow" src="https://dyanyapi.elecottech.com/h5_static_img/XXQG/FormDownArrow.png">
                </div>
            </div>
            <div class="form-item">
                <div class="label">
                    城市 <span>*</span>
                    <span class="tip"></span>
                </div>
                <div :class="['select', form.city ? 'select1' : '']" @click="chooseCity('city')">
                    <span>{{ form.city ? form.city : '请选择您的城市' }}</span>
                    <img class="arrow" src="https://dyanyapi.elecottech.com/h5_static_img/XXQG/FormDownArrow.png">
                </div>
            </div>
            <div class="form-item">
                <div class="label">
                    区县 <span>*</span>
                    <span class="tip"></span>
                </div>
                <div :class="['select', form.area ? 'select1' : '']" @click="chooseArea('area')">
                    <span>{{ form.area ? form.area : '请选择您的区县' }}</span>
                    <img class="arrow" src="https://dyanyapi.elecottech.com/h5_static_img/XXQG/FormDownArrow.png">
                </div>
            </div>
            <div class="form-item">
                <div class="label">收货地址 <span>*</span></div>
                <input v-model="form.address" class="input" placeholder="请输入您的地址">
            </div>
            <div class="form-item">
                <div class="label">物流 <span>*</span></div>
                <div class="wuliu">
                    <img src="https://dyanyapi.elecottech.com/h5_static_img/XXQG/checkIcon.png" alt="">
                    顺丰快递
                </div>
            </div>

            <div class="btn" @click="isConfirmVisible = true">我要邮寄到家</div>
        </div>

        <van-popup v-model:show="showPicker" :round="true" position="bottom"
            :style="{ width: '100%', height: '40%', borderRadius: '32px 32px 0 0' }">
            <van-picker :columns-field-names="customFieldName" :model-value="pickerValue" :columns="columns"
                @cancel="showPicker = false" @confirm="onPickerConfirm" />
        </van-popup>

        <van-popup v-model:show="isConfirmVisible" :round="true" position="bottom"
            :style="{ width: '100%', borderRadius: '32px 32px 0 0' }">
            <div class="confirmBox">
                <span class="confirmTop"></span>
                <img class="confirmImg" src="https://dyanyapi.elecottech.com/mini_comm_img/teachersdy/confirmImg.png"
                    alt="">
                <span class="confirmTitle">请确认您的邮寄地址</span>
                <div class="confirmContent">
                    <div class="flex">
                        <div>姓名：</div>
                        <div class="flex-item">{{ form.username }}</div>
                    </div>
                    <div class="flex">
                        <div>手机号：</div>
                        <div class="flex-item">{{ form.phone }}</div>
                    </div>
                    <div class="flex">
                        <div>省、市、区：</div>
                        <div class="flex-item">{{ form.provice }}/{{ form.city }}/{{ form.area }}</div>
                    </div>
                    <div class="flex">
                        <div>收货地址：</div>
                        <div class="flex-item">{{ form.address }}</div>
                    </div>
                    <div class="flex">
                        <div>物流：</div>
                        <div class="flex-item">顺丰快递</div>
                    </div>
                </div>
                <span class="confirmAnnotation">请仔细核对上述信息，确认无误后点击“确认”</span>
                <div class="youji" @click="confirmYes">确认并支付邮费</div>
                <div class="dingdan" @click="isConfirmVisible = false">返回修改</div>
            </div>
        </van-popup>
    </div>
</template>

<script setup lang="ts">
import { ref, reactive, watch, onMounted } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import { area } from "@/api/index";
import { getorderpayindex, getuseraddress } from "@/api/address";
import { showToast } from 'vant';

// import { showToast } from 'vant';
const router = useRouter()
const route = useRoute()

onMounted(() => {
    form.value.userid = localStorage.getItem('XXQGSYDS_2026318_userId')
    getorderpayindexFn()
})

// 获取page数据
let pageDate = ref('')
const getorderpayindexFn = () => {
    getorderpayindex({
        userid: form.value.userid,
        goodsId: '58dac08d229411f18f087c8c0905d5aa'
    }).then(res => {
        console.log(res)
        pageDate.value = res.data.response
        form.value.username = pageDate.value.username
    })
}

// 获取省市区
const getArea = () => {
    area({
        parentId: parentId.value
    }).then(res => {
        console.log(res)
        columns.value = res.data.response
    })
}

let certificateUrl = ref('')
let parentId = ref(0)

let isConfirmVisible = ref(false)
const pickerValue = ref<Numeric[]>([]);
let showPicker = ref(false)
const customFieldName = {
    text: 'name',
    value: 'id',
};

const columns = ref([]);
const onPickerConfirm = ({ selectedOptions }) => {
    console.log(selectedOptions)
    if (pickerType.value == 'province') {
        form.value.provice = selectedOptions[0].name
        form.value.proviceId = selectedOptions[0].id
    }
    if (pickerType.value == 'city') {
        form.value.city = selectedOptions[0].name
        form.value.cityId = selectedOptions[0].id
    }
    if (pickerType.value == 'area') {
        form.value.area = selectedOptions[0].name
        form.value.areaId = selectedOptions[0].id

    }
    console.log(form.value)
    parentId.value = selectedOptions[0].id
    showPicker.value = false;
    // getArea()
};
const form = ref({
    userid: '',
    username: '',
    phone: '',
    provice: '',
    proviceId: '',
    city: '',
    cityId: '',
    area: '',
    areaId: '',
    address: '',
    goodsId: '58dac08d229411f18f087c8c0905d5aa'
})
let pickerType = ref('')

const chooseProvince = (str) => {
    parentId.value = 0
    getArea()
    pickerType.value = str
    setTimeout(() => {
        showPicker.value = true
    }, 500)

}
const chooseCity = (str) => {
    pickerType.value = str
    if (form.value.provice) {
        parentId.value = form.value.proviceId
        getArea()
        setTimeout(() => {
            showPicker.value = true
        }, 500)

    } else {
        showToast('请选择省份')
    }

}
const chooseArea = (str) => {
    pickerType.value = str
    if (!form.value.provice) {
        showToast('请选择省份')
        return false
    } else if (!form.value.city) {
        showToast('请选择城市')
        return false
    } else {
        parentId.value = form.value.cityId
        getArea()
        setTimeout(() => {
            showPicker.value = true
        }, 500)
    }

}
const confirmYes = () => {

    getuseraddress(form.value).then(res => {
        console.log(res)
        router.replace({
            path: '/payment',
        })
    })

}
</script>

<style scoped>
.adressPage {
    width: 100%;
    min-height: 100vh;
    background: linear-gradient(180deg, #C5FFF4 0%, #F7FAFF 14.65%);
    padding: 114px 32px 132px 32px;
    box-sizing: border-box;
}

.adressPageZhengshu {
    width: 100%;
    height: 484px;
    border-radius: 32px;
}

.adressPageTitle {
    font-family: PingFang SC, PingFang SC;
    font-weight: 500;
    font-size: 40px;
    color: #050505;
    margin-top: 48px;
    text-align: center;
}

.adressPageContent {
    width: 100%;
    background: #FFFFFF;
    border-radius: 32px 32px 32px 32px;
    padding: 32px 38px;
    box-sizing: border-box;
    margin-top: 22px;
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

.select1 {
    color: #000 !important;
}

.arrow {
    width: 28px;
}

.zhu {
    font-family: PingFang SC, PingFang SC;
    font-weight: 400;
    font-size: 24px;
    color: #FF4040;
    margin-top: 16px;
}

.wuliu {
    width: 204px;
    height: 80px;
    border-radius: 80px 80px 80px 80px;
    border: 2px solid #D1D5DB;
    display: flex;
    align-items: center;
    justify-content: center;
    font-family: PingFang SC, PingFang SC;
    font-weight: 600;
    font-size: 28px;
    color: #2D3A4E;
    margin-top: 16px;
}

.wuliu img {
    width: 40px;
    height: 40px;
    margin-right: 8px;
}

.btn {
    width: 100%;
    height: 96px;
    background: #131A17;
    border-radius: 64px 64px 64px 64px;
    margin-top: 26px;
    text-align: center;
    line-height: 96px;
    font-family: PingFang SC, PingFang SC;
    font-weight: 600;
    font-size: 32px;
    color: #9DF850;
}













.confirmBox {
    width: 100%;
    padding: 32px;
    box-sizing: border-box;
}

.confirmTips.show .confirmBox {
    transform: translateY(0);
}

.confirmTop {
    display: block;
    width: 128px;
    height: 10px;
    background: #E5E7EB;
    border-radius: 50px;
    margin: 24px auto 70px;
}

.confirmImg {
    display: block;
    width: 256px;
    height: 186px;
    margin: 0 auto 50px;
}

.confirmTitle {
    display: block;
    font-weight: 500;
    font-size: 40px;
    color: #191B32;
    text-align: center;
    margin-bottom: 22px;
}

.confirmContent {
    margin: 0 50px 24px;
    padding: 18px 24px;
    background: #FBFBFB;
    border-radius: 32px 32px 32px 32px;
    border: 2px solid #EEEEEE;
}

.confirmContent div {
    line-height: 50px;
    font-size: 28px;
    color: #2D3A4E;
    align-items: flex-start;

}

.flex {
    display: flex;
    font-family: PingFang SC, PingFang SC;
    font-weight: 400;
    font-size: 28px;
    color: #2D3A4E;
}

.confirmContent .flex div:nth-child(1) {
    width: 182px;
    min-width: 182px;
    text-align: right;
}

.confirmAnnotation {
    display: block;
    text-align: center;
    font-family: PingFang SC, PingFang SC;
    font-weight: 400;
    font-size: 24px;
    color: #FF0000;
    margin-bottom: 32px;
}



.youji {
    height: 104px;
    line-height: 104px;
    background: #131A17;
    font-family: PingFang SC, PingFang SC;
    font-weight: 600;
    font-size: 32px;
    color: #9DF850;
    margin-bottom: 24px;
    border-radius: 50px;
    text-align: center;
}

.dingdan {
    height: 104px;
    line-height: 104px;
    border: 2px solid #131A17;
    font-family: PingFang SC, PingFang SC;
    font-weight: 600;
    font-size: 32px;
    color: #131A17;
    margin-bottom: 24px;
    border-radius: 50px;
    background: #fff;
    text-align: center;
}
</style>