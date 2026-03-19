<template>
  <div>

    <!-- <router-view /> -->
    <router-view v-slot="{ Component }">
      <keep-alive>
        <component :is="Component" :key="$route.name" v-if="$route.meta.KeepAlive">
        </component>
      </keep-alive>
      <component :is="Component" :key="$route.name" v-if="!$route.meta.KeepAlive">
      </component>
    </router-view>

    <div class="fdy" v-if="is_show" @touchmove.prevent>
      <div class="fdy_yy"></div>
      <div class="fdy_content">
        <div class="fdy_content_text">
          请移步抖音
          <div>扫码参加活动</div>
        </div>
      </div>
    </div>
  </div>
</template>
<script setup lang="ts">
import { ref, onMounted } from "vue"
const is_show = ref(false)
onMounted(() => {
  // const ua = window.navigator.userAgent.toLowerCase();
  // if (
  //   ua.match(/aweme/i) != "aweme" ||
  //   ua.match(/aweme_lite/i) == "aweme_lite" ||
  //   ua.match(/aweme_hotsoon/i) == "aweme_hotsoon"
  // ) {
  //   is_show.value = true;
  //   return;
  // }
})
</script>

<style scoped>
.fdy {
  width: 100%;
  height: 100vh;
  position: absolute;
  top: 0;
  right: 0;
  left: 0;
  bottom: 0;
  z-index: 9999;
}

.fdy_yy {
  width: 100%;
  height: 100vh;
  position: absolute;
  top: 0;
  right: 0;
  left: 0;
  bottom: 0;
  background: #000;
  opacity: 0.6;
}

.fdy_content {
  width: 100%;
  height: 100vh;
  background-image: url("./assets/WechatIMG17.jpg");
  background-repeat: no-repeat;
  background-size: 100% 100%;
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  padding-top: 300px;
  box-sizing: border-box;
}

.fdy_content_text {
  font-size: 72px;
  text-align: center;
  font-weight: 800;
}
</style>
