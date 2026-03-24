<template>
    <div class="copyright-wrapper">
        <div class="copyright-box">
            <h2 class="title">作品版权许可与使用说明</h2>

            <div class="paragraph">
                投稿者一旦勾选“同意”并提交投稿作品，即视为已完全知晓、充分理解并自愿接受本活动与版权相关的全部条款，自愿将约定范围内的作品版权许可给主办单位使用。其他本说明未尽事宜，按照《中华人民共和国著作权法》及相关法律法规规定执行。
            </div>

            <div class="section">
                <h3 class="section-title">一、版权归属基础约定</h3>
                <p>1. 本次活动不改变作品的原始版权归属，作品的著作权仍归投稿者所有。</p>
                <p>2.
                    投稿者自愿将作品版权长期许可给主办单位及本活动指导单位、合作平台免费使用。主办单位有权基于公益目的进行转授权，并有权以自身名义进行维权。若涉及商业性使用及开发，主办单位需与投稿者另行签订专项协议约定事宜。
                </p>
            </div>

            <div class="section">
                <h3 class="section-title">二、版权许可与使用范围</h3>
                <p class="sub-title">（一）非商业性许可</p>
                <p>
                    投稿者提交作品即视为永久、免费、不可撤销地许可主办单位享有在全球范围内对作品进行非商业性使用的权利（包括但不限于复制权、展览权、信息网络传播权、汇编权、放映权等）及其转授权，使用范围包括但不限于：
                </p>
                <p>1. 本次活动相关的公益宣传、推广、展示、评审及公益性质的作品汇编、传播；</p>
                <p>2. 制作与本次活动直接相关的公益宣传材料、证书、奖杯、纪念品等；</p>
                <p>3. 主办单位为总结、存档目的进行的内部使用。</p>

                <p class="sub-title">（二）商业性许可</p>
                <p>1. 如主办单位拟将投稿作品用于商业目的，必须事先与投稿者另行签署书面授权使用协议。</p>
                <p>2. 双方应本着诚信、公平的原则就商业使用的具体条款进行协商。该协商无论能否达成一致并签署书面协议，均不影响本说明项下非商业性许可的效力。</p>
            </div>

            <div class="section">
                <h3 class="section-title">三、争议解决</h3>
                <p>双方因本次活动产生的任何争议，应首先友好协商解决；协商不成的，任何一方均有权向主办单位所在地有管辖权的人民法院提起诉讼。</p>
            </div>

            <div class="section">
                <h3 class="section-title">四、其他说明</h3>
                <p>1. 投稿者投稿时预留的姓名、联系方式等，视为有效联系方式，若信息发生变更，投稿者需及时书面通知主办单位，否则因此产生的一切责任由投稿者自行承担；</p>
                <p>2. 若本说明中的任何条款被认定为无效或可撤销，不影响其他条款的法律效力，其他条款仍继续有效，双方需按有效条款履行义务；</p>
                <p>3. 主办单位对本次活动的流程、规则、技术标准等操作细节拥有技术性解释权。</p>
            </div>
        </div>
        <div class="closeView">
            <div class="closeViewBtn" @click="colseFn">关闭</div>
        </div>
    </div>
</template>

<script setup>
import { ref, onMounted, defineExpose, nextTick, onActivated, watch } from 'vue'
// 接收父组件的显示状态
const props = defineProps({
    show: Boolean
})

// 监听 show 变化 → 每次显示都自动滚动到顶部
watch(
    () => props.show,
    (newVal) => {
        console.log('监听 show 改变')
        if (newVal) {
            // 显示时 → 滚动到顶部
            nextTick(() => {
                const el = document.querySelector('.copyright-wrapper')
                console.log('el', el)
                el?.scrollTo(0, 0)
            })
        }
    },
    { immediate: true } // 第一次加载也执行
)
const emit = defineEmits({
    'close': () => { },
})

const colseFn = () => {
    emit('close')
}


</script>

<style scoped>
.copyright-wrapper {
    width: 100%;
    height: 100vh;
    overflow-y: scroll;
    margin: 0 auto;
    padding: 20px 20px 350px 20px;
    box-sizing: border-box;
}

.copyright-box {
    background: #ffffff;
    padding: 32px 28px;
    border-radius: 12px;
    font-size: 27px;
    line-height: 1.8;
    color: #333;
    text-align: justify;
}

.title {
    font-size: 32px;
    font-weight: 600;
    text-align: center;
    margin: 0 0 24px;
    color: #222;
}

.paragraph {
    margin-bottom: 24px;
    color: #444;
}

.section {
    margin-bottom: 28px;
}

.section-title {
    font-size: 28px;
    font-weight: 600;
    margin: 0 0 12px;
    color: #222;
}

.sub-title {
    font-weight: 500;
    margin: 12px 0 8px !important;
    color: #222;
}

.section p {
    margin: 0 0 8px;
    padding-left: 4px;
}


.closeView {
    width: 100%;
    height: 200px;
    position: fixed;
    bottom: 0;
    left: 0;
    right: 0;
    background: #fff;
    box-shadow: 1px 0 10px rgba(0, 0, 0, 0.1);
    padding: 32px;
    box-sizing: border-box;
}

.closeViewBtn {
    width: 100%;
    height: 96px;
    background: #131A17;
    border-radius: 64px 64px 64px 64px;
    font-family: PingFang SC, PingFang SC;
    font-weight: 600;
    font-size: 32px;
    color: #9DF850;
    text-align: center;
    line-height: 96px;
}
</style>