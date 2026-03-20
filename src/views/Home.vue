<template>
    <div class="HomePage" @scroll="scrollfun">
        <div class="HomePageTop">
            <div class="cansai" @click="cansai">
            </div>
            <div class="ruleView" @click="goRule">活动启事</div>
            <img @click="showKF = true" class="KeFu" src="https://dyanyapi.elecottech.com/h5_static_img/XXQG/KeFu.png"
                alt="">
        </div>
        <div class="HomePageContent">
            <div class="HomePageContentItem HomePageContentItemT1" @click="ViewCertificate">
                <div
                    :class="['HomePageContentItemBtn HomePageContentItemBtnT1', !userInfoData.certUrl ? 'zhihui' : '']">
                    查看证书
                </div>
            </div>
            <!-- <div class="HomePageContentItem HomePageContentItemT2" @click="ViewCertificate">
                <div class="HomePageContentItemBtn HomePageContentItemBtnT2">查看证书</div>
            </div> -->
            <div class="sticky">
                <div class="searchView">
                    <img class="searchViewIcon" src="https://dyanyapi.elecottech.com/h5_static_img/XXQG/searchIcon.png"
                        alt="">
                    <input class="searchViewInput" type="text" v-model="TitleTheWork" placeholder="搜索作品名称或作者名称">
                    <div class="searchBtn" @click="searchFn">搜索</div>
                </div>
                <div class="paixuView">
                    <div class="paixu">
                        <div class="paixuItme" v-for="(item, index) in PXList" :key="item.id"
                            @click="filterFn(item, index)">
                            <!-- {{ item.title }} -->
                            <div class="paixuItmeText">{{ item.id == 0 ? (sortIndex == 1 ? '点赞数升序' : '点赞数降序') :
                                item.title }}
                            </div>

                            <img class="paixuItmeArrow"
                                :src="sortIndex == 1 ? 'https://dyanyapi.elecottech.com/h5_static_img/XXQG/SxArrow.png' : 'https://dyanyapi.elecottech.com/h5_static_img/XXQG/JxArrow.png'"
                                alt="" v-if="item.id == 0">
                            <img class="paixuItmeArrow"
                                src="https://dyanyapi.elecottech.com/h5_static_img/XXQG/downArrow.png" alt=""
                                v-if="item.id != 0">
                        </div>
                    </div>
                    <div class="workNum">
                        <div class="paixuViewZPNum">共{{ productList.length }}个作品</div>
                        <div class="workNumChongzhi" @click="zhongzhiFn">重置筛选</div>
                    </div>
                </div>
            </div>
            <div class="listView">
                <div class="listViewItem" v-for="(item, index) in productList" :key="index"
                    @click="goDetail(index, item.id)">
                    <div class="listViewItemTop">
                        <img class="listViewItemTopImg" :src="item.productImage" alt="">
                        <div class="listViewItemNum">{{ item.id }}</div>
                        <div class="listViewItemTopTitle">{{ item.unit }}</div>
                    </div>
                    <div class="listViewItemBottom">
                        <div class="listViewItemTitle">
                            {{ item.productName }}
                        </div>
                        <div class="author">{{ item.username }}</div>
                        <div class="address">{{ item.provinceName }}-{{ item.cityName }}-{{ item.areaName }}</div>
                        <div class="heartnum">
                            <img class="heartnumIcon"
                                src="https://dyanyapi.elecottech.com/h5_static_img/XXQG/heartIcon.png" alt="">
                            {{ item.voteCount }}
                        </div>
                    </div>
                </div>
            </div>
            <div class="loadingView" v-if="isLoading">
                <van-loading size="20px" text-size="14px">加载中...</van-loading>
            </div>
        </div>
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
                        <img class="UnitViewMinItemRight"
                            :src="index == UnitIndex ? 'https://dyanyapi.elecottech.com/h5_static_img/XXQG/radioActive.png' : 'https://dyanyapi.elecottech.com/h5_static_img/XXQG/radioNIcon.png'"
                            alt="">
                    </div>
                </div>
                <div class="UnitViewBottom" @click="UnitConfirm">
                    确认
                </div>
            </div>
        </van-popup>
        <!-- height: '75vh', -->
        <van-popup v-model:show="showRegion" :round="true" position="bottom"
            :style="{ width: '100%', borderRadius: '32px 32px 0 0' }">
            <div class="RegionView">
                <van-cascader v-model="cascaderValue" :field-names="fieldNames" title="请选择所在地区" :options="options"
                    @close="showRegion = false" @change="onCascaderChange" @finish="onCascaderFinish" />
                <div class="RegionViewBottom"></div>
            </div>
        </van-popup>
        <van-popup v-model:show="showGroup" :round="true" position="bottom"
            :style="{ width: '100%', borderRadius: '32px 32px 0 0' }">
            <div class="UnitView">
                <div class="UnitViewTop">
                    <div class="UnitViewTopItem"></div>
                    <div class="UnitViewTopItem">选择组别</div>
                    <div class="UnitViewTopItem" @click="showGroup = false">
                        <img class="UnitViewTopItemClose"
                            src="https://dyanyapi.elecottech.com/h5_static_img/XXQG/PupopClose.png" alt="">
                    </div>
                </div>
                <div class="UnitViewMin">
                    <div class="UnitViewMinItem" v-for="(item, index) in groupList" :key="index"
                        @click="radioGroupFn(index)">
                        <div class="UnitViewMinItemLeft">
                            <img class="UnitViewMinItemLeftIcon" :src="item.icon" alt="">
                            {{ item.title }}
                        </div>
                        <img class="UnitViewMinItemRight"
                            :src="index == groupIndex ? 'https://dyanyapi.elecottech.com/h5_static_img/XXQG/radioActive.png' : 'https://dyanyapi.elecottech.com/h5_static_img/XXQG/radioNIcon.png'"
                            alt="">
                    </div>
                </div>
                <div class="UnitViewBottom" @click="GroupConfirm">
                    确认
                </div>
            </div>
        </van-popup>

        <van-popup v-model:show="showKF" position="center" :style="{ width: '100%', background: 'transparent' }">
            <div class="kefuView">
                <div class="kefuViewbtn" @click="callFn">立即拨打</div>
            </div>
        </van-popup>
    </div>
</template>
<script setup lang="ts">
import { area, login, product, userInfo } from "@/api/index";
import { storeToRefs } from 'pinia'
import { ref, reactive, toRef, onMounted, watch, onActivated } from 'vue'
import { Icon, showToast, closeToast, showLoadingToast } from 'vant';
import { useStore } from '@/stores/index'
const storeF = useStore()
import { useRouter } from 'vue-router'
const router = useRouter()

onMounted(() => {
    userId.value = localStorage.getItem('XXQGSYDS_2026318_userId')
    if (userId.value) {
        getProduct()
        getRegion()
        getUserInfo()
    } else {
        loginFn()
    }
})
onActivated(() => {
    const index = productList.value.findIndex(item => item.id == storeF.$state.isVoteId)
    if (index >= 0) {
        if (productList.value[index]) {
            productList.value[index].voteCount = parseInt(productList.value[index].voteCount) + 1
            storeF.updateLikeStatus('')
        }
    }
    userId.value = localStorage.getItem('XXQGSYDS_2026318_userId')
    if (userId.value) {
        getUserInfo()
    }
})

// 客服
let showKF = ref(false)
const callFn = () => {
    window.location.href = 'tel:12361';
}

// 登录
let userId = ref('')
const loginFn = () => {
    login().then(res => {
        console.log(res)
        localStorage.setItem('XXQGSYDS_2026318_userId', res.data.response)
        userId.value = res.data.response
        getProduct()
        getRegion()
        getUserInfo()
    })
}


// 获取用户信息
let userInfoData = ref({})
const getUserInfo = () => {
    userInfo({
        userId: userId.value
    }).then(res => {
        console.log(res)
        userInfoData.value = res.data.response
    })
}

// 获取作品
let pageNum = ref(1)
let provinceInfo = ref({})
let cityInfo = ref({})
let areaInfo = ref({})
let productList = ref([])
let totalpage = ref(0)

const getProduct = () => {
    showLoadingToast('加载中...')
    product({
        userId: userId.value,
        pageNum: pageNum.value,
        pageSize: 10,
        name: TitleTheWork.value,
        unit: UnitValue.value,
        type: groupIndex.value == -1 ? '' : (groupIndex.value + 1),
        sortType: sortIndex.value,
        provinceId: provinceInfo.value.id ? provinceInfo.value.id : '',
        cityId: cityInfo.value.id ? cityInfo.value.id : '',
        areaId: areaInfo.value.id ? areaInfo.value.id : ''
    }).then(res => {
        setTimeout(() => {
            closeToast()
        }, 500)
        isLoading.value = false
        productList.value = productList.value.concat(res.data.response)
        totalpage.value = res.data.totalpage
    })
}

// 规则
const goRule = () => {
    router.push({
        path: '/ruleView'
    })
}





// 排序列表
const PXList = ref([
    {
        title: '排序',
        id: 0
    },
    {
        title: '选择地区',
        id: 1
    },
    {
        title: '选择单元',
        id: 2
    },
    {
        title: '选择组别',
        id: 3
    }
])


// 参赛
const cansai = () => {
    if (userInfoData.value.isProduct) {
        router.push('/review')
    } else {
        router.push('/group')
    }

}
const goDetail = (index: number, id: string | number) => {
    router.push({
        path: '/workDetail',
        query: {
            id: id,
        }
    })
}
const ViewCertificate = () => {
    if (userInfoData.value.certUrl) {
        router.push({
            path: '/certificate',
            query: {
                url: userInfoData.value.certUrl
            }

        })
    } else {
        showToast('作品暂未满足条件')
    }


}

// 筛选 
const unitList = ref([
    {
        id: 0,
        title: '百鸟欢鸣'
    },
    {
        id: 1,
        title: '花开盛世'
    },
    {
        id: 2,
        title: '神奇物种'
    },
    {
        id: 3,
        title: '青少年眼中的美丽中国'
    },
])
let showUnit = ref(false)
let UnitValue = ref('')
let showRegion = ref(false)
let cascaderValue = ref('')
const options = ref([]);
let showGroup = ref(false)
let groupIndex = ref(-1)
let UnitIndex = ref(-1)
let filterIndex = ref(-1)
let sortIndex = ref(2)
let tabIndexs = ref(0)




// 获取省市数据
let parentId = ref(0)
const fieldNames = {
    text: 'name',
    value: 'id',
    children: 'children',
};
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
            console.log(options.value[index1].children)
            let index2 = options.value[index1].children.findIndex(item => item.id === cityInfo.value.id)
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

// 确定地区数据
const onCascaderChange = async ({ value, tabIndex, selectedOptions }) => {
    showLoadingToast('加载中...')
    console.log(tabIndex, 'tabIndex')
    console.log(selectedOptions, 'selectedOptions')
    console.log(options.value, 'options.value')
    if (parentId.value == 0) {
        provinceInfo.value = selectedOptions[0]
        parentId.value = value
        // tabIndexs.value = tabIndex
        getRegion()

    } else if (tabIndexs.value == 0) {
        parentId.value = value
        // tabIndexs.value = tabIndex
        cityInfo.value = selectedOptions[0].children.find(item => item.id == value)
        getRegion()

    } else {
        parentId.value = value
        // tabIndexs.value = tabIndex
        selectedOptions[0].children.forEach(item => {
            if (item.children.length > 0) {
                const res = item.children.find(itemw => itemw.id === value);
                console.log(res)
                if (res) {
                    areaInfo.value = res
                    return false
                }
            }
        })
    }
    tabIndexs.value = tabIndex
};

const onCascaderFinish = ({ selectedOptions }) => {
    console.log(selectedOptions)
    showRegion.value = false;
    if (filterIndex.value >= 0 && filterIndex.value < PXList.value.length) {
        PXList.value[filterIndex.value].title = selectedOptions.map((option) => option.name).join('/')
    }

    productList.value = []
    pageNum.value = 1
    getProduct()
};

const groupList = ref([
    {
        id: 0,
        icon: 'https://dyanyapi.elecottech.com/h5_static_img/XXQG/socialGroup.png',
        title: '社会组'
    },
    {
        id: 0,
        icon: 'https://dyanyapi.elecottech.com/h5_static_img/XXQG/studentGroup.png',
        title: '青少年组'
    }
])
const zhongzhiFn = () => {
    sortIndex.value = 2
    provinceInfo.value = ''
    cityInfo.value = ''
    areaInfo.value = ''
    UnitIndex.value = -1
    groupIndex.value = -1
    productList.value = []
    pageNum.value = 1
    UnitValue.value = ''
    PXList.value[1].title = '选择地区'
    PXList.value[2].title = '选择单元'
    PXList.value[3].title = '选择组别'
    getProduct()
}

// 筛选
const filterFn = (item: any, index: number) => {
    filterIndex.value = index
    // console.log(item.id)
    if (item.id == 0) {
        sortIndex.value = sortIndex.value == 1 ? 2 : 1
        productList.value = []
        pageNum.value = 1
        getProduct()
        // showToast(`${sortIndex.value == 1 ? '点赞数升序' : '点赞数降序'}`)
        console.log(sortIndex.value, 'sortIndex.value')
    }
    if (item.id == 1) {
        showRegion.value = true
    } else if (item.id == 2) {
        showUnit.value = true
    } else if (item.id == 3) {
        showGroup.value = true
    }
}

// 选择单元
const radioUnitFn = (index: number) => {
    if (UnitIndex.value == index) {
        UnitIndex.value = -1
    } else {
        UnitIndex.value = index
    }
    // getProduct()
}
// 选择组别
const radioGroupFn = (index: number) => {
    if (groupIndex.value == index) {
        groupIndex.value = -1
    } else {
        groupIndex.value = index
    }
    // getProduct()
}
const UnitConfirm = () => {
    if (UnitIndex.value == -1) return showToast('请选择单元')
    UnitValue.value = unitList.value[UnitIndex.value].title
    PXList.value[filterIndex.value].title = unitList.value[UnitIndex.value].title
    showUnit.value = false
    productList.value = []
    pageNum.value = 1
    getProduct()
}


const GroupConfirm = () => {
    if (filterIndex.value >= 0 && filterIndex.value < PXList.value.length) {
        PXList.value[filterIndex.value].title = groupList.value[groupIndex.value].title
    }
    showGroup.value = false

    productList.value = []
    pageNum.value = 1
    getProduct()
}
let timer = ref(null)
// 搜索
let TitleTheWork = ref('')
watch(TitleTheWork, (val) => {
    if (!val) {
        productList.value = []
        pageNum.value = 1
        getProduct()
    }
})
const searchFn = () => {
    productList.value = []
    pageNum.value = 1
    getProduct()
}
// isLoading
let isLoading = ref(false)
const scrollfun = (e: any) => {
    const { scrollTop, clientHeight, scrollHeight } = e.target;
    if (scrollTop + clientHeight >= scrollHeight) {
        console.log('上滑加载')
        clearTimeout(timer.value);
        timer.value = setTimeout(() => {
            if (pageNum.value < totalpage.value) {
                pageNum.value += 1
                isLoading.value = true
                getProduct()
            }
        }, 150);
    }
}
</script>
<style scoped>
.HomePage {
    width: 100%;
    height: 100vh;
    overflow-y: scroll;
    background: #F7FAFF;
    padding-bottom: 100px;
    box-sizing: border-box;
}

.HomePageTop {
    width: 100%;
    height: 836px;
    background: url('https://dyanyapi.elecottech.com/h5_static_img/XXQG/hometopBg22.png') no-repeat;
    background-size: 100% auto;
    position: relative;
}

.cansai {
    width: 260px;
    height: 88px;
    position: absolute;
    top: 498px;
    left: 50%;
    transform: translateX(-50%);

    /* border: #000 solid 1px; */
}

.HomePageTopImg {
    width: 100%;
}

.HomePageContent {
    width: 100%;
    padding: 32px;
    box-sizing: border-box;
}

.HomePageContentItem:first-child {
    margin-top: 0;
}

.HomePageContentItem {
    width: 100%;
    height: 172px;
    border-radius: 32rpx 32rpx 32rpx 32rpx;
    margin-top: 32px;
    padding: 24px;
    box-sizing: border-box;
    display: flex;
    align-items: center;
    justify-content: flex-end;
    font-family: PingFang SC, PingFang SC;
    font-weight: 500;
    font-size: 24px;
    color: #FFFFFF;
}

.HomePageContentItemT1 {
    background: url('https://dyanyapi.elecottech.com/h5_static_img/XXQG/DQ_zhengshu1.png') no-repeat;
    background-size: 100% 100%;
}

.HomePageContentItemT2 {
    background: url('https://dyanyapi.elecottech.com/h5_static_img/XXQG/YXZP_zhengshu.png') no-repeat;
    background-size: 100% 100%;
}

.HomePageContentItemBtn {
    width: 144px;
    height: 68px;
    border-radius: 34px 34px 34px 34px;
    text-align: center;
    line-height: 68px;
}

.HomePageContentItemBtnT1 {
    background: #0DA1DE;
}

.HomePageContentItemBtnT2 {
    background: #FF9E31;

}

.sticky {
    width: 101%;
    margin-left: -2px;
    padding: 10px 0 0 0;
    box-sizing: border-box;
    position: sticky;
    top: 0;
    background: #F7FAFF;
    z-index: 90;
}

.searchView {
    width: 100%;
    height: 96px;
    background: #FFFFFF;
    border-radius: 48px 48px 48px 48px;
    border: 2px solid #131A17;
    margin-top: 32px;
    padding: 0 12px 0 32px;
    box-sizing: border-box;
    display: flex;
    align-items: center;
    justify-content: space-between;
}

.searchViewIcon {
    width: 44px;
    height: 44px;
}

.searchViewInput::placeholder {
    color: #5E6662;
}

.searchViewInput {
    width: calc(100% - 244px);
    height: 88px;
    font-family: PingFang SC, PingFang SC;
    font-weight: 400;
    font-size: 28px;
    color: #000;
    border: 0;
    outline: none;
    background: transparent;


}

.searchBtn {
    width: 136px;
    height: 72px;
    background: #131A17;
    border-radius: 36px 36px 36px 36px;
    font-family: PingFang SC, PingFang SC;
    font-weight: 500;
    font-size: 28px;
    color: #9DF850;
    text-align: center;
    line-height: 72px;
}

.paixuView {
    width: 100%;
    padding: 10px 0;
    box-sizing: border-box;


}

.paixu {
    width: 100%;
    display: flex;
    align-items: center;
    justify-content: space-between;
    margin-top: 32px;
}

.paixuItme {
    height: 56px;
    max-width: 230px;
    background: #FFFFFF;
    border-radius: 16px 16px 16px 16px;
    display: inline-flex;
    padding: 8px 16px;
    box-sizing: border-box;
    align-items: center;

}

.paixuItmeText {
    display: -webkit-box;
    -webkit-box-orient: vertical;
    -webkit-line-clamp: 1;
    overflow: hidden;
    text-overflow: ellipsis;
}

.paixuItmeArrow {
    width: 28px;
    height: 28px;
}

.workNum {
    width: 100%;
    margin-top: 32px;
    display: flex;
    align-items: center;
    justify-content: space-between;
}

.paixuViewZPNum {
    font-family: PingFang SC, PingFang SC;
    font-weight: 400;
    font-size: 24px;
    color: #5E6662;
}

.workNumChongzhi {
    width: 124px;
    height: 48px;
    background: #DEF5FF;
    border-radius: 16px 16px 16px 16px;
    text-align: center;
    line-height: 48px;
    font-family: PingFang SC, PingFang SC;
    font-weight: 400;
    font-size: 24px;
    color: #5E6662;
}

.listView {
    width: 100%;
    display: flex;
    flex-wrap: wrap;
    justify-content: space-between;
    align-items: center;
}

.listViewItem {
    width: 330px;
    border-radius: 32px;
    background: #FFFFFF;
    margin-top: 24px;
}

.listViewItemTop {
    width: 100%;
    height: 260px;
    border-radius: 32px 32px 0 0;
    position: relative;
}

.listViewItemTopImg {
    width: 100%;
    height: 260px;
    border-radius: 32px 32px 0 0;
    background: #5E6662;
    object-fit: cover;
}

.listViewItemNum {
    padding: 0 8px;
    box-sizing: border-box;
    display: inline-block;
    height: 36px;
    background: #FEEB0D;
    border-radius: 16px 16px 16px 16px;
    line-height: 36px;
    font-family: Arial, Arial;
    font-weight: bold;
    font-size: 24px;
    color: #786F00;
    position: absolute;
    top: 16px;
    left: 16px;
}

.listViewItemTopTitle {
    width: 100%;
    height: 44px;
    line-height: 44px;
    background: rgba(0, 0, 0, .5);
    border-radius: 0px 0px 0px 0px;
    font-family: PingFang SC, PingFang SC;
    font-weight: 400;
    font-size: 24px;
    color: #FFFFFF;
    position: absolute;
    bottom: 0;
    left: 0;
    right: 0;
    text-align: center;
    padding: 0 10px;
    box-sizing: border-box;
    display: -webkit-box;
    -webkit-box-orient: vertical;
    -webkit-line-clamp: 1;
    overflow: hidden;
    text-overflow: ellipsis;
}

.listViewItemBottom {
    width: 100%;
    padding: 24px 16px;
    box-sizing: border-box;
}

.listViewItemTitle {
    font-family: PingFang SC, PingFang SC;
    font-weight: 500;
    font-size: 28px;
    color: #131A17;
    /* 核心样式 */
    display: -webkit-box;
    -webkit-box-orient: vertical;
    -webkit-line-clamp: 1;
    overflow: hidden;
    text-overflow: ellipsis;
}

.author {
    font-family: PingFang SC, PingFang SC;
    font-weight: 400;
    font-size: 28px;
    color: #5E6662;
    margin-top: 10px;
}

.address {
    font-family: PingFang SC, PingFang SC;
    font-weight: 400;
    font-size: 28px;
    color: #5E6662;
    margin-top: 4px;
}

.heartnum {
    display: flex;
    align-items: center;
    justify-content: flex-start;
    font-family: Manrope, Manrope;
    font-weight: 600;
    font-size: 28px;
    color: #5E6662;
    margin-top: 24px;
}

.heartnumIcon {
    width: 40px;
    height: 40px;
    display: block;
    margin-right: 8px;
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

.loadingView {
    width: 100%;
    display: flex;
    align-items: center;
    justify-content: center;
    margin-top: 30px;
}

.zhihui {
    /* opacity: .6; */
    background: #7ED3F6;
    color: #56A6C8;
}

.ruleView {
    width: 80px;
    height: 80px;
    background: rgba(0, 0, 0, 0.25);
    border-radius: 24px 24px 24px 24px;
    border: 2px solid rgba(255, 255, 255, 0.1);
    text-align: center;
    font-family: PingFang SC, PingFang SC;
    font-weight: 500;
    font-size: 24px;
    color: #FFFFFF;
    padding: 10px;
    box-sizing: border-box;
    line-height: 30px;
    position: absolute;
    top: 200px;
    right: 32px;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
}

.RegionViewBottom {
    width: 100%;
    height: 30px;
}

.KeFu {
    width: 148px;
    height: 168px;
    object-fit: cover;
    position: absolute;
    top: 628px;
    right: 32px;
}

.kefuView {
    width: 100%;
    height: 592px;
    background: url('https://dyanyapi.elecottech.com/h5_static_img/XXQG/kefuBG.png') no-repeat;
    background-size: 100% 100%;
    position: relative;
}

.kefuViewbtn {
    width: 330px;
    height: 108px;
    background: #131A17;
    border-radius: 54px 54px 54px 54px;
    position: absolute;
    top: 422px;
    left: 50%;
    transform: translateX(-50%);
    text-align: center;
    line-height: 108px;
    font-family: PingFang SC, PingFang SC;
    font-weight: 600;
    font-size: 32px;
    color: #9DF850;
}
</style>