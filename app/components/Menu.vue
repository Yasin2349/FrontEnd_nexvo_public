<template>
  <nav
    class="bg-[var(--ui-menu)] rounded-[15px] fixed lg:w-[80%] w-[90%] m-auto z-20 top-2 right-0 left-0 border-b border-default absolute my-glass-menu backdrop-blur-md shadow-[0_4px_30px_rgba(0,0,0,0.1)]"
  >
    <div
      class="max-w-screen-xl flex flex-wrap items-center justify-between mx-auto p-3 pt-0 pb-0"
    >
      <!-- <a href="" class="flex items-center space-x-3 rtl:space-x-reverse h-full">
                <img src="@/public/kharazmi.png" class="h-[90px] w-25" alt="Flowbite Logo" /> 
                <span class="self-center text-xl text-heading font-semibold whitespace-nowrap">Flowbite</span>
            </a>     -->
      <div class="flex items-center justify-end px-0 py-0">
        <NuxtLink to="/">
          <div class="flex items-center gap-3">
            <img
              src="../public/img/s.png"
              alt="kharazmi Logo"
              class="h-22 w-35 rounded-lg object-contain"
            />
          </div>
        </NuxtLink>
      </div>
      <div class="div_ul_menu w-[40%]">
        <ul class="ul_menu flex">
          <li class="list-none m-auto">
            <NuxtLink to="/">ارتباط با ما</NuxtLink>
          </li>
          <li class="list-none m-auto"><NuxtLink to="/">بلاگ ها</NuxtLink></li>
          <li class="list-none m-auto">
            <NuxtLink to="/">پنل مدیریت پاسخگویی (دمو)</NuxtLink>
          </li>
        </ul>
      </div>
      <div class="flex mr-[53px] lg:mr-0">
        <NuxtLink to="#"><div class="order-2 sm:order-1 cursor-pointer px-4 py-2 bg-transparent border-2 border-[var(--ui-primary)]/60 hover:border-[ var(--ui-primary)] text-[var(--ui-primary)] font-bold rounded-xl transition-all duration-300 backdrop-blur-sm">ورود به پنل</div></NuxtLink>
        <div class="relative">
          <!-- دکمه نوتیفیکیشن -->

          <!-- باکس نوتیفیکیشن -->
          <div
            v-if="isOpen"
            class="absolute right-0 mt-2 w-60 bg-white dark:bg-gray-800 shadow-lg rounded-xl overflow-hidden z-50 border border-gray-200 dark:border-gray-700 text-right"
          >
            <!-- هدر -->
            <div
              class="px-4 py-2 border-b border-gray-200 dark:border-gray-700 font-semibold text-gray-800 dark:text-gray-100"
            >
              اعلان‌ها
            </div>

            <!-- لیست نوتیفیکیشن‌ها -->
            <div class="max-h-96 overflow-y-auto">
              <div
                v-for="(notification, index) in notifications"
                :key="index"
                class="px-4 py-3 hover:bg-gray-100 dark:hover:bg-gray-700 cursor-pointer border-b border-gray-200 dark:border-gray-700"
              >
                <div
                  class="font-medium text-gray-900 dark:text-gray-100 truncate"
                >
                  {{ notification.title }}
                </div>
                <div
                  class="text-gray-600 dark:text-gray-300 text-sm truncate dir-rtl"
                >
                  {{ notification.message }}
                </div>
              </div>
            </div>

            <!-- فوتر / مشاهده همه -->
            <div
              class="px-4 py-2 text-center bg-gray-50 dark:bg-gray-900 hover:bg-gray-100 dark:hover:bg-gray-700 cursor-pointer text-blue-600 dark:text-blue-400 font-medium"
            >
              مشاهده همه
            </div>
          </div>
        </div>
        <div
          class="w-[50px] h-[50px] flex justify-center items-center rounded-[50px] cursor-pointer mr-[2%] lg:mr-0 lg:hidden"
        >
          <i
            :class="[
              userStore.mode === 'dark'
                ? 'ri-shut-down-line'
                : 'ri-shut-down-line',
              'text-[24px] ',
            ]"
          ></i>
        </div>
      </div>
    </div>
  </nav>
</template>
<script setup>
import { useRoute } from "#app";
import { ref } from "vue";
import { useDataUserSave } from "~/stores/DataUser";

const userStore = useDataUserSave();
const route = useRoute;

// Toggle box open/close
const isOpen = ref(false);
const toggleOpen = () => {
  isOpen.value = !isOpen.value;
};

// Sample notifications
const notifications = ref([
  { title: "پیام جدید", message: "شما یک پیام جدید از محمد دریافت کرده‌اید." },
  {
    title: "به‌روزرسانی سرور",
    message: "سرور امشب ساعت ۱۱ به‌روزرسانی خواهد شد.",
  },
  {
    title: "پرداخت موفق",
    message: "پرداخت شما به مبلغ ۲۵۰ دلار با موفقیت انجام شد.",
  },
  { title: "یادآوری", message: "جلسه فردا ساعت ۹ صبح را فراموش نکنید." },
  { title: "گزارش هفتگی", message: "گزارش هفتگی شما آماده مشاهده است..." },
]);

function switchDL() {
  const htmlEl = document.documentElement;

  if (userStore.mode === "dark") {
    userStore.mode = "light";
    // mode.value = 'Light'
    htmlEl.classList.remove("dark");
    htmlEl.classList.add("light");
  } else {
    userStore.mode = "dark";
    // mode.value = 'Dark'
    htmlEl.classList.remove("light");
    htmlEl.classList.add("dark");
  }
}
</script>
<style>
.dir-rtl {
  direction: rtl;
}
</style>
