<template>
    <div class="groupPage">
        <div class="groupPageTop">
            <div :class="['tabsListItem', currentTab == index ? 'tabsListItemActive' : '']"
                v-for="(item, index) in tabsList" :key="index" @click="tabsListClick(index)">
                {{ item.name }}
            </div>
        </div>
        <div class="listView">
            <div class="listViewItem" v-for="(item, index) in pageList" :key="index">
                <img class="listViewItemStatus"
                    src="https://dyanyapi.elecottech.com/h5_static_img/XXQG/shenhezhongIcon.png" alt=""
                    v-if="item.status == 0">
                <img class="listViewItemStatus"
                    src="https://dyanyapi.elecottech.com/h5_static_img/XXQG/shenhechenggongIcon.png" alt=""
                    v-if="item.status == 1">
                <img class="listViewItemStatus"
                    src="https://dyanyapi.elecottech.com/h5_static_img/XXQG/shenheshibaiIcon.png" alt=""
                    v-if="item.status == 2">
                <img class="itemImg" :src="item.productImage" alt="">
                <div class="listViewItemTitle">
                    {{ item.productName }}
                </div>
                <div class="listViewItemUser">
                    <div class="listViewItemUserItem">{{ item.username }}</div>
                    <div class="listViewItemUserItem">{{ item.unit }}</div>
                </div>
                <div class="ReviewNotes" v-if="item.status == 2">原因：{{ item.remark }}</div>
                <div class="btn" @click="EditFn(item)" v-if="item.status == 2">
                    重新编辑
                </div>
            </div>

            <div class="emptyView" v-if="pageList.length == 0">
                <img class="emptyViewImage" src="https://dyanyapi.elecottech.com/h5_static_img/XXQG/emptyImg.png"
                    alt="">
                <div class="emptyViewText">暂无作品</div>
            </div>
        </div>
    </div>
</template>

<script setup lang="ts">
import { ref, reactive, watch, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { studyPowerProductList } from "@/api/index";
import { showToast } from 'vant';
const router = useRouter()

onMounted(() => {
    getPageList()
})

const tabsList = ref([
    { name: '全部', id: '' },
    { name: '审核中', id: 0 },
    { name: '审核成功', id: 1 },
    { name: '审核失败', id: 2 },
])
let currentTab = ref(0)
const tabsListClick = (index: number) => {
    currentTab.value = index
    pageList.value = []
    getPageList()
}

// 获取列表
let pageList = ref([])
const getPageList = () => {
    studyPowerProductList({
        userId: localStorage.getItem('XXQGSYDS_2026318_userId'),
        status: tabsList.value[currentTab.value].id,
    }).then(res => {
        pageList.value = res.data.response
    })
}

// 编辑
const EditFn = (item) => {
    router.replace({
        path: '/groupForm',
        query: {
            pageData: encodeURIComponent(JSON.stringify(item))
        }
    })

}

</script>

<style scoped>
.groupPage {
    width: 100%;
    min-height: 100vh;
    background: #F7FAFF;
    padding-bottom: 100px;
    box-sizing: border-box;
}

.groupPageTop {
    padding: 64px 32px 10px 32px;
    box-sizing: border-box;
    display: flex;
    align-items: flex-end;
    justify-content: space-between;
    position: sticky;
    top: 0;
    z-index: 9;
    background: #F7FAFF;
}

.tabsListItem {
    width: 158px;
    height: 60px;
    background: #FFFFFF;
    border-radius: 16px 16px 16px 16px;
    font-family: PingFang SC, PingFang SC;
    font-weight: 400;
    font-size: 24px;
    color: #5E6662;
    text-align: center;
    line-height: 60px;

}

.tabsListItemActive {
    font-family: PingFang SC, PingFang SC;
    font-weight: 600;
    font-size: 24px;
    color: #363A38;
}

.listView {
    width: 100%;
    padding: 0 32px;
    box-sizing: border-box;
}

.listViewItem {
    width: 100%;
    padding: 20px 20px 32px 20px;
    box-sizing: border-box;
    background: #FFFFFF;
    position: relative;
    margin-top: 24px;
    border-radius: 32px 32px 32px 32px;
}

.listViewItemStatus {
    width: 104px;
    height: 64px;
    position: absolute;
    top: 0;
    right: 24px;
}

.itemImg {
    width: 100%;
    height: 410px;
    border-radius: 32px 32px 32px 32px;
    object-fit: cover;
}

.listViewItemTitle {
    font-family: PingFang SC, PingFang SC;
    font-weight: 500;
    font-size: 32px;
    color: #131A17;
    margin-top: 32px;
}

.listViewItemUser {
    width: 100%;
    display: flex;
    align-items: center;
    justify-content: space-between;
    margin-top: 16px;
}

.listViewItemUserItem {
    font-family: PingFang SC, PingFang SC;
    font-weight: 400;
    font-size: 28px;
    color: #5E6662;
}

.ReviewNotes {
    width: 100%;
    background: #F7FAFF;
    border-radius: 24px 24px 24px 24px;
    padding: 24px 32px;
    box-sizing: border-box;
    font-family: PingFang SC, PingFang SC;
    font-weight: 500;
    font-size: 28px;
    color: #131A17;
    margin-top: 24px;
}

.emptyView {
    width: 100%;
    height: 50vh;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
}

.emptyViewImage {
    width: 356px;
    height: 292px;
}

.emptyViewText {
    font-family: PingFang SC, PingFang SC;
    font-weight: 400;
    font-size: 32px;
    color: #5E6662;
    margin-top: 20px;
}

.btn {
    width: 100%;
    height: 96px;
    background: #131A17;
    border-radius: 64px 64px 64px 64px;
    text-align: center;
    line-height: 96px;
    font-family: PingFang SC, PingFang SC;
    font-weight: 500;
    font-size: 32px;
    color: #9DF850;
    margin-top: 20px;
}
</style>