<template>
    <div class="questionsPage">
        <div class="questionsPageContent">
            <div class="questionsPageContentProgress">
                <div class="questionsPageContentProgressTop">
                    <div class="questionsPageContentProgressTopLine">单选题</div>
                    <div class="questionsPageContentProgressTopLineText">
                        <span>第{{ questionIndex + 1 }}题</span>/共{{ questions.length }}题
                    </div>
                </div>
                <div class="ProgressView">
                    <div class="ProgressMin" :style="{ width: progress + '%' }"></div>
                </div>
            </div>
            <div class="questionsContent">
                <div class="questionsContentAudio" v-if="subject == 1">
                    <div class="questionsContentAudioTop">
                        <div class="questionsContentAudioTopLeft">音乐听辨</div>
                        <div class="questionsContentAudioTopRight">暂停中</div>
                    </div>
                    <div class="questionsContentAudioBottom">
                        <img class="questionsContentAudioBottomIcon"
                            :src="isPlaying ? 'https://dyanyapi.elecottech.com/h5_static_img/ZHMY/pauseIcon.png' : 'https://dyanyapi.elecottech.com/h5_static_img/ZHMY/playIcon.png'"
                            alt="" @click="togglePlay">
                        <div class="waveform-container" ref="waveformRef"></div>
                        <div class="questionsContentAudioBottomTime">{{ formatTime(currentTime) }} / {{
                            formatTime(duration) }}</div>
                    </div>
                </div>
                <div>{{ questionsTitle }}</div>
                <img class="questionsContentImg" :src="linkUrl" alt="" v-if="subject == 2">
            </div>
            <div class="home_list_item_content_bottom">
                <div>
                    <div :class="[
                        'home_list_item_content_bottom_item',
                        item.is_answer
                            ? 'home_list_item_content_bottom_item_active'
                            : item.no_answer
                                ? 'home_list_item_content_bottom_item_no_answer'
                                : '',
                    ]" v-for="(item, index) in options" :key="index" @click="options_click(index)">
                        <div class="home_list_item_content_bottom_item_text" v-if="item.type == 1">
                            {{ xuanXiang[index] }}. {{ item.name }}
                        </div>
                        <div class="home_list_item_content_bottom_item_text" v-if="item.type == 2">
                            {{ xuanXiang[index] }}.
                            <img :src="item.name" alt="">
                        </div>
                        <img class="home_list_item_content_bottom_item_dui" src="../assets/dui.png" alt=""
                            v-if="item.is_answer" />
                        <img class="home_list_item_content_bottom_item_cuo" src="../assets/cuo.png" alt=""
                            v-if="item.no_answer" />
                    </div>
                </div>
            </div>
        </div>
        <!-- <div class="pageBtn">下一题</div> -->
        <div class="save_btn_view">
            <div class="save_btn save_btn_right" @click="Previous" v-if="questionIndex > 0">
                上一题
            </div>
            <div class="save_btn save_btn_left" @click="next" v-if="questionIndex != questions.length - 1">
                下一题
            </div>
            <div class="save_btn save_btn_left" @click="submitFn" v-else>
                完成答题
            </div>
        </div>
        <div class="loading_view_zhuanquan" v-if="is_loading">
            <div class="loading_view_zhuanquan_text">
                <van-loading size="22px" color="#fff" text-color="#fff" vertical>加载中...</van-loading>
            </div>
        </div>
    </div>
</template>
<script setup lang="ts">
import { question, submit } from "@/api/index";
import { ref, reactive, toRef, onMounted, watch, onActivated, computed, onUnmounted } from 'vue'
import { Icon, showToast, closeToast, showLoadingToast } from 'vant';
import { useRouter, useRoute } from 'vue-router';
import SearchSelector from '../components/SearchSelector.vue'
import WaveSurfer from "wavesurfer.js";
const router = useRouter()
const route = useRoute()
// let progress = ref(0)
let questions = ref([])
let questionIndex = ref(0)
let options = ref({})
let questionsTitle = ref('')
let linkUrl = ref('')
// let questionImg = ref('')
let isPlaying = ref(false)
let subject = ref('')
let xuanXiang = ref(['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H', 'I', 'J', 'K', 'L', 'M', 'N', 'O', 'P', 'Q', 'R', 'S', 'T', 'U', 'V', 'W', 'X', 'Y', 'Z'])
const waveformRef = ref<HTMLDivElement | null>(null)
const wavesurfer = ref<WaveSurfer | null>(null)
let timer = ref<NodeJS.Timeout | null>(null)
const currentTime = ref(0)
const duration = ref(0)
const audioSrc = ref('https://dyanyapi.elecottech.com/h5_static_img/ZHMY/XiangWang-LiJian.mp3')
const formatTime = (time: number) => {
    const minutes = Math.floor(time / 60)
    const seconds = Math.floor(time % 60)
    return `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`
}
const progress = computed(() => {
    console.log(questionIndex.value)
    return (questionIndex.value + 1) / questions.value.length * 100
})


const setAudio = () => {
    // if (!waveformRef.value) return
    // 先销毁旧的
    if (wavesurfer.value) {
        wavesurfer.value.destroy()
    }
    isPlaying.value = false
    currentTime.value = 0
    duration.value = 0

    if (!waveformRef.value || linkUrl.value) return
    wavesurfer.value = WaveSurfer.create({
        container: waveformRef.value,
        url: linkUrl.value,
        barGap: 1,// 波形条间的间距
        waveColor: '#e0e0e0', // 未播放部分颜色
        progressColor: '#ff3333', // 已播放部分颜色（和截图一致）
        // barWidth: 4, // 柱条宽度
        // barGap: 2, // 柱条间距
        // barRadius: 2, // 柱条圆角
        height: 30, // 波形高度
        cursorWidth: 0, // 隐藏光标线
    })

    wavesurfer.value.on('ready', () => {
        duration.value = wavesurfer.value!.getDuration()
    })

    wavesurfer.value.on('timeupdate', () => {
        currentTime.value = wavesurfer.value!.getCurrentTime()
    })

    wavesurfer.value.on('play', () => {
        isPlaying.value = true
    })

    wavesurfer.value.on('pause', () => {
        isPlaying.value = false
    })

    wavesurfer.value.on('finish', () => {
        isPlaying.value = false
    })
}
const togglePlay = () => {
    wavesurfer.value?.playPause()
}
const getlist = () => {
    question({
        userId: localStorage.getItem('ZHMY_2026422_userId'),
        subject: subject.value
    }).then((res) => {
        if (res.data.code == 0) {
            let list = res.data.response;
            if (list.length == 0) {
                showToast('暂无题目')
            } else {
                for (let i in list) {
                    list[i].is_answer = false;
                    list[i].options_index = -1;
                    list[i].dui = false;
                    for (let j in list[i].options) {
                        list[i].options[j].is_answer = false;
                        list[i].options[j].no_answer = false;
                        list[i].options[j].check = false;
                    }
                }
                questions.value = list;
                options.value = questions.value[questionIndex.value].options;
                questionsTitle.value = questions.value[questionIndex.value].name;
                linkUrl.value = questions.value[questionIndex.value].linkUrl;
                if (subject.value == 1) {
                    setAudio()
                }
            }
        } else {
            showToast(res.data.info);
        }
    });
}
const Previous = () => {
    if (questions.value.length == 0) {
        return false
    }
    questionIndex.value--;
    options.value = questions.value[questionIndex.value].options;
    questionsTitle.value = questions.value[questionIndex.value].name;
    if (subject.value == 1) {
        setAudio()
    }
}
const next = () => {
    if (questions.value.length == 0) {
        return false
    }
    questionIndex.value++;
    options.value = questions.value[questionIndex.value].options;
    questionsTitle.value = questions.value[questionIndex.value].name;
    if (subject.value == 1) {
        setAudio()
    }
}
const options_click = (index: number) => {
    if (questions.value[questionIndex.value].options_index != -1) {
        return false;
    }
    if (options.value[index].isRight == 1) {
        options.value[index].is_answer = true;
        questions.value[questionIndex.value].dui = true;
    } else {
        questions.value[questionIndex.value].dui = false;
        options.value[index].no_answer = true;
        for (let i in options.value) {
            if (options.value[i].isRight == 1) {
                options.value[i].is_answer = true;
            }
        }
    }
    questions.value[questionIndex.value].options_index = index;
    questions.value[questionIndex.value].is_answer = true;
    questions.value[questionIndex.value].options = options.value;
}
let score = ref(0);
let isSave = ref(false);
let is_loading = ref(false);
let recordId = ref(0);

const submitFn = () => {
    for (let i in questions.value) {
        if (questions.value[i].options_index == -1) {
            showToast(`请选择题目${parseInt(i) + 1}的答案`);
            return false;
        }
        if (questions.value[i].dui) {
            score.value += parseInt(questions.value[i].score)
        }
    }
    clearTimeout(timer.value)
    if (isSave.value) return false
    isSave.value = true
    timer.value = setTimeout(() => {
        isSave.value = false
    }, 1000)
    let userId = localStorage.getItem("ZHMY_2026422_userId");
    is_loading.value = true
    submit({
        userId: userId,
        score: score.value,
        id: recordId.value,
    }).then((res) => {
        is_loading.value = false
        router.replace({ path: '/achievement' })
    }).catch((error) => {
        console.error("保存失败:", error);
        showToast("保存失败，请稍后重试"); // 提示保存失败
    });
}
onMounted(() => {
    subject.value = route.query.subject
    recordId.value = route.query.recordId
    getlist()
})
onUnmounted(() => {
    wavesurfer.value?.destroy()
})
</script>
<style scoped>
.questionsPage {
    width: 100%;
    min-height: 100vh;
    background: #F5F9FF url('https://dyanyapi.elecottech.com/h5_static_img/ZHMY/questionsBG.png');
    background-size: 100% auto;
    background-position: center center;
    padding: 40px 32px 0px 32px;
    box-sizing: border-box;
}

.questionsPageContent {
    width: 100%;
    height: 82vh;
    overflow-y: scroll;
    background: #FFFFFF;
    border-radius: 48px 48px 48px 48px;
    padding: 0 32px 32px 32px;
    box-sizing: border-box;
    position: relative;
}

.questionsPageContentProgress {
    padding: 32px 0;
    background: #fff;
    position: sticky;
    top: 0;
}

.questionsPageContentProgressTop {
    width: 100%;
    display: flex;
    align-items: center;
}

.questionsPageContentProgressTopLine {
    width: 108px;
    height: 40px;
    background: #FFD544;
    border-radius: 12px 12px 12px 12px;
    text-align: center;
    line-height: 40px;
    font-family: PingFang SC, PingFang SC;
    font-weight: 500;
    font-size: 24px;
    color: #3D2800;
    margin-right: 16px;
}

.questionsPageContentProgressTopLineText {
    font-family: PingFang SC, PingFang SC;
    font-weight: 400;
    font-size: 28px;
    color: #1F2937;
}

.ProgressView {
    width: 100%;
    height: 24px;
    background: #F3F3F3;
    border-radius: 13px 13px 13px 13px;
    margin-top: 28px;
}

.ProgressMin {
    height: 24px;
    background: linear-gradient(90deg, #FFA100 0%, #FFCC79 100%);
    border-radius: 26px 26px 26px 26px;
}

.questionsContent {
    font-family: PingFang SC, PingFang SC;
    font-weight: 600;
    font-size: 32px;
    color: #1F2937;
    line-height: 52px;
    /* margin-top: 48px; */
}

.questionsContentImg {
    width: 100%;
    height: 280px;
    border-radius: 26px 26px 26px 26px;
    color: #ccc;
    margin-top: 4px;
    object-fit: contain;
}

.pageBtn {
    width: 100%;
    height: 104px;
    background: #FFD544;
    border-radius: 192px 192px 192px 192px;
    margin-top: 46px;
    text-align: center;
    line-height: 104px;
    font-family: PingFang SC, PingFang SC;
    font-weight: 600;
    font-size: 32px;
    color: #3D2800;
}

.questionsContentAudio {
    width: 100%;
    /* height: 148px; */
    background: #F3F3F3;
    border-radius: 24px 24px 24px 24px;
    padding: 24px;
    box-sizing: border-box;
    margin-bottom: 10px;
}

.questionsContentAudioTop {
    width: 100%;
    display: flex;
    justify-content: space-between;
    align-items: center;
}

.questionsContentAudioTopLeft {
    font-family: PingFang SC, PingFang SC;
    font-weight: 600;
    font-size: 32px;
    color: #1F2937;
}

.questionsContentAudioTopRight {
    font-family: PingFang SC, PingFang SC;
    font-weight: 400;
    font-size: 24px;
    color: #1F2937;
}

.questionsContentAudioBottom {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-top: 12px;
}

.questionsContentAudioBottomIcon {
    width: 36px;
    height: 36px;
}

.waveform-container {
    flex: 1;
    height: 48px;
    margin: 0 10px;
}

.questionsContentAudioBottomTime {
    font-family: PingFang SC, PingFang SC;
    font-weight: 400;
    font-size: 24px;
    color: #767A80;
}



.save_btn_view {
    width: 100%;
    padding: 18px;
    box-sizing: border-box;
    display: flex;
    align-items: center;
    justify-content: space-between;
    margin: 0 auto;
    margin-top: 20px;
    height: 120px;
    margin-top: 46px;
    /* position: fixed;
    bottom: 0;
    left: 0;
    right: 0;
    box-shadow: 0px 0px 10px rgba(0, 0, 0, 0.2);
    background: #6CE07A;
    z-index: 99; */
}

.save_btn_left {
    flex: 1;
    background: #FDBE1F;
}

.save_btn {
    height: 104px;
    line-height: 104px;
    text-align: center;
    border-radius: 192px 192px 192px 192px;
    font-family: PingFang SC, PingFang SC;
    font-weight: 600;
    font-size: 32px;
    color: #3D2800;
}

.save_btn_right {
    width: 311px;
    background: #FFFFFF;
}

.home_list_item_content_bottom_item:first-child {
    margin-top: 32px;
}

/* .home_list_item_content_bottom_item img {
    width: 21px;
    height: 21px;
} */

.home_list_item_content_bottom_item_dui {
    width: 64px !important;
    height: 64px !important;
}

.home_list_item_content_bottom_item_cuo {
    width: 64px !important;
    height: 64px !important;
    position: relative;
    left: 1.5px;
}

.home_list_item_content_bottom_item {
    width: 100%;
    padding: 32px;
    box-sizing: border-box;
    background: #f1f4f5;
    border-radius: 60px 60px 60px 60px;
    margin-top: 24px;
    font-family: PingFang SC, PingFang SC;
    font-weight: 400;
    font-size: 32px;
    color: #1F2937;
    display: flex;
    justify-content: space-between;
    align-items: center;
}

.home_list_item_content_bottom_item_active {
    background: #EAFFF5;
    border: 1px solid #19C472;
}

.home_list_item_content_bottom_item_no_answer {
    background: #FFEAEA;
    border: 1px solid #FF6363;
}

.home_list_item_content_bottom_item_text {
    width: 90%;
    display: flex;
}

.home_list_item_content_bottom_item_text img {
    width: 80px;
    height: 80px;
    display: inline-block;
    margin-left: 40px;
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