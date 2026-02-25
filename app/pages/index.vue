<template>
  <div class="min-h-screen bg-[var(--ui-bg)] text-[var(--ui-text)] font-vazir dir-rtl">
    <!-- Hero Section -->
    <section class="relative min-h-screen flex items-center background overflow-hidden">
      <div class="absolute inset-0 bg-gradient-to-l from-black/50 via-black/30 to-black/60"></div>

      <div class="relative container mx-auto px-6 lg:px-12">
        <div class="grid lg:grid-cols-2 gap-12 items-center">
          <!-- متن (راست) -->
          <div class="space-y-8 lg:space-y-10 text-right">
            <div class="inline-flex items-center px-5 py-2 bg-[var(--ui-primary)]/20 backdrop-blur-md rounded-full text-[var(--ui-primary)] font-medium border border-[var(--ui-primary)]/30">
              هوش مصنوعی · پشتیبانی ۲۴/۷
            </div>

            <h1 class="text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-extrabold leading-tight tracking-tight">
              نسل بعدی پشتیبانی مشتریان<br />
              <span class="text-transparent bg-clip-text bg-gradient-to-l from-[var(--ui-primary)] to-[var(--ui-secondary)]">
                با Nexvo AI
              </span>
            </h1>

            <p class="text-xl sm:text-2xl text-[var(--ui-muted)] leading-relaxed">
              محتوای سایت شما را یاد می‌گیرد،<br class="hidden sm:block" />
              به زبان طبیعی و دقیق پاسخ می‌دهد — سریع، شبانه‌روزی، بدون خستگی.
            </p>

            <div class="flex flex-col sm:flex-row gap-6 justify-end pt-8">
              <button
                class="order-1 sm:order-2 px-10 py-5 bg-gradient-to-l from-[var(--ui-primary)] to-[var(--ui-secondary)] hover:brightness-110 text-black font-bold rounded-xl shadow-2xl shadow-[var(--ui-primary)]/40 transition-all duration-300 transform hover:scale-105"
              >
                شروع رایگان ۱۴ روزه
              </button>
              <button
                class="order-2 sm:order-1 px-10 py-5 bg-transparent border-2 border-[var(--ui-primary)]/60 hover:border-[var(--ui-primary)] text-[var(--ui-primary)] font-bold rounded-xl transition-all duration-300 backdrop-blur-sm"
              >
                دمو زنده ببینید
              </button>
            </div>

            <div class="pt-10 flex flex-wrap justify-end gap-8 text-sm text-[var(--ui-muted)]">
              <div class="flex items-center gap-2"><span class="text-[var(--ui-primary)]">✓</span> پشتیبانی +۱۵ زبان</div>
              <div class="flex items-center gap-2"><span class="text-[var(--ui-primary)]">✓</span> بدون نیاز به کدنویسی</div>
              <div class="flex items-center gap-2"><span class="text-[var(--ui-primary)]">✓</span> نصب در ۵ دقیقه</div>
            </div>
          </div>

          <!-- تصویر (چپ) -->
          <div class="relative mt-16 lg:mt-0 order-first lg:order-last">
            <div class="relative z-10 rounded-3xl overflow-hidden shadow-2xl shadow-[var(--ui-primary)]/30 border border-[var(--ui-border)] bg-[var(--ui-card-c1)]/40 backdrop-blur-lg">
              <div class="aspect-[4/3] bg-gradient-to-br from-[var(--ui-card-c1)] to-[var(--ui-card-c3)] flex items-center justify-center text-center p-8">
                <p class="text-2xl font-medium text-[var(--ui-primary)]/70">
                  mockup ویجت چت یا داشبورد Nexvo AI
                </p>
              </div>
            </div>
            <div class="absolute -top-20 -left-20 w-64 h-64 bg-[var(--ui-primary)]/10 rounded-full blur-3xl"></div>
            <div class="absolute -bottom-32 -right-32 w-96 h-96 bg-[var(--ui-secondary)]/10 rounded-full blur-3xl"></div>
          </div>
        </div>
      </div>
    </section>

    <!-- ویژگی‌های کلیدی -->
    <section class="py-24 md:py-32 bg-gradient-to-t from-[var(--ui-bg)] to-[var(--ui-card-c1)]/30">
      <div class="container mx-auto px-6 lg:px-12">
        <div class="text-center mb-16 md:mb-20">
          <h2 class="text-4xl md:text-5xl font-bold mb-6">
            چرا <span class="text-[var(--ui-primary)]">Nexvo AI</span> انتخاب هوشمندانه است؟
          </h2>
          <p class="text-xl text-[var(--ui-muted)] max-w-4xl mx-auto">
            ابزارهای قدیمی را کنار بگذارید — اینجا هوش مصنوعی واقعاً سایت شما را می‌فهمد.
          </p>
        </div>

        <div class="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          <div v-for="i in 4" :key="i" class="group bg-[var(--ui-card-c1)]/40 backdrop-blur-xl border border-[var(--ui-border)] rounded-2xl p-8 transition-all duration-300 hover:border-[var(--ui-primary)]/60 hover:shadow-xl hover:shadow-[var(--ui-primary)]/20 hover:-translate-y-3 text-right">
            <div class="w-16 h-16 mb-6 rounded-xl bg-gradient-to-br from-[var(--ui-primary)]/20 to-[var(--ui-secondary)]/20 flex items-center justify-center text-4xl mx-auto lg:mx-0">
              {{ ['⚡','🧠','🌐','📈'][i-1] }}
            </div>
            <h3 class="text-2xl font-bold mb-4">{{ ['پاسخ‌دهی زیر ۲ ثانیه','یادگیری محتوای سایت شما','پشتیبانی چندزبانه پیشرفته','گزارش و بهبود خودکار'][i-1] }}</h3>
            <p class="text-[var(--ui-muted)] leading-relaxed">
              {{ ['بدون تاخیر حتی در ساعات شلوغ','دقت بالا بدون جواب‌های کلی','فارسی + انگلیسی + ۱۳ زبان دیگر','تحلیل رفتار کاربر و پیشنهاد بهبود مداوم'][i-1] }}
            </p>
          </div>
        </div>
      </div>
    </section>

    <!-- چگونه کار می‌کند -->
    <section class="py-24 md:py-32 bg-[var(--ui-card-c2)]/30">
      <div class="container mx-auto px-6 lg:px-12">
        <div class="text-center mb-16">
          <h2 class="text-4xl md:text-5xl font-bold mb-6">فقط در ۳ قدم ساده</h2>
        </div>

        <div class="grid md:grid-cols-3 gap-12 max-w-6xl mx-auto">
          <div class="text-right space-y-6">
            <div class="w-20 h-20 rounded-full bg-[var(--ui-primary)]/20 flex items-center justify-center text-4xl font-bold text-[var(--ui-primary)] border-4 border-[var(--ui-primary)]/30 mx-auto lg:mx-0">۱</div>
            <h3 class="text-3xl font-bold">اتصال سریع سایت</h3>
            <p class="text-[var(--ui-muted)] text-lg">یک اسکریپت کوچک یا اتصال API — همین!</p>
          </div>
          <div class="text-right space-y-6">
            <div class="w-20 h-20 rounded-full bg-[var(--ui-primary)]/20 flex items-center justify-center text-4xl font-bold text-[var(--ui-primary)] border-4 border-[var(--ui-primary)]/30 mx-auto lg:mx-0">۲</div>
            <h3 class="text-3xl font-bold">آموزش هوش مصنوعی</h3>
            <p class="text-[var(--ui-muted)] text-lg">محتوا، محصولات و دانش کسب‌وکارتان را به آن بدهید.</p>
          </div>
          <div class="text-right space-y-6">
            <div class="w-20 h-20 rounded-full bg-[var(--ui-primary)]/20 flex items-center justify-center text-4xl font-bold text-[var(--ui-primary)] border-4 border-[var(--ui-primary)]/30 mx-auto lg:mx-0">۳</div>
            <h3 class="text-3xl font-bold">فعال و پاسخ‌گو</h3>
            <p class="text-[var(--ui-muted)] text-lg">ویجت چت ۲۴ ساعته روشن می‌شود و شروع به کار می‌کند.</p>
          </div>
        </div>
      </div>
    </section>

    <!-- آمار و مزایا -->
    <section class="py-24 md:py-32">
      <div class="container mx-auto px-6 lg:px-12">
        <div class="grid lg:grid-cols-2 gap-16 items-center">
          <div class="space-y-10 text-right order-last lg:order-first">
            <h2 class="text-4xl md:text-5xl font-bold">
              نتایجی که مشتریان ما دیدند
            </h2>
            <div class="grid grid-cols-2 gap-8">
              <div class="text-center lg:text-right">
                <div class="text-5xl font-extrabold text-[var(--ui-primary)]">+۸۵%</div>
                <p class="text-[var(--ui-muted)] mt-3">کاهش زمان پاسخ</p>
              </div>
              <div class="text-center lg:text-right">
                <div class="text-5xl font-extrabold text-[var(--ui-primary)]">۹۲%</div>
                <p class="text-[var(--ui-muted)] mt-3">رضایت مشتری</p>
              </div>
              <div class="text-center lg:text-right">
                <div class="text-5xl font-extrabold text-[var(--ui-primary)]">-۶۳%</div>
                <p class="text-[var(--ui-muted)] mt-3">هزینه پشتیبانی</p>
              </div>
              <div class="text-center lg:text-right">
                <div class="text-5xl font-extrabold text-[var(--ui-primary)]">۲۴/۷</div>
                <p class="text-[var(--ui-muted)] mt-3">پوشش کامل</p>
              </div>
            </div>
          </div>

          <div class="relative rounded-3xl overflow-hidden border border-[var(--ui-border)] shadow-2xl shadow-[var(--ui-primary)]/20 order-first lg:order-last">
            <div class="aspect-video bg-gradient-to-br from-[var(--ui-card-c1)] to-[var(--ui-card-c3)] flex items-center justify-center">
              <p class="text-2xl text-[var(--ui-primary)]/60 font-medium">تصویر داشبورد و گزارش‌های Nexvo</p>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- بخش مشتریان / لوگوها (placeholder) -->
    <section class="py-20 bg-[var(--ui-card-c1)]/20">
      <div class="container mx-auto px-6 lg:px-12 text-center">
        <h2 class="text-3xl md:text-4xl font-bold mb-12">
          مورد اعتماد کسب‌وکارهای پیشرو
        </h2>
        <div class="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-8 opacity-80">
          <div v-for="i in 6" :key="i" class="h-16 bg-[var(--ui-card-c3)]/40 rounded-xl flex items-center justify-center backdrop-blur-sm border border-[var(--ui-border)]">
            <span class="text-[var(--ui-muted)] text-sm">لوگوی مشتری {{ i }}</span>
          </div>
        </div>
      </div>
    </section>

    <!-- CTA نهایی قوی -->
    <section class="py-32 bg-gradient-to-l from-[var(--ui-card-c1)] via-[var(--ui-bg)] to-[var(--ui-card-c1)] text-center">
      <div class="container mx-auto px-6 max-w-5xl">
        <h2 class="text-4xl md:text-6xl font-bold mb-8 leading-tight">
          آماده‌اید پشتیبانی‌تان را <br class="hidden sm:block" />
          <span class="text-[var(--ui-primary)]">هوشمند و ۲۴ ساعته</span> کنید؟
        </h2>
        <p class="text-2xl text-[var(--ui-muted)] mb-12 max-w-3xl mx-auto">
          بدون هیچ ریسکی — ۱۴ روز تست کاملاً رایگان
        </p>
        <button
          class="px-12 py-6 bg-gradient-to-l from-[var(--ui-primary)] to-[var(--ui-secondary)] hover:brightness-110 text-black text-xl font-bold rounded-2xl shadow-2xl shadow-[var(--ui-primary)]/50 transition-all duration-300 transform hover:scale-105"
        >
          همین حالا شروع کنید — رایگان
        </button>
      </div>
    </section>

    <!-- Footer -->
    <footer class="py-16 bg-[var(--ui-footer)] text-center text-[var(--ui-muted)] border-t border-[var(--ui-border)]">
      <p>© ۱۴۰۴–۱۴۰۵ Nexvo AI — همه حقوق محفوظ است</p>
      <div class="mt-4 flex justify-center gap-8 text-sm">
        <a href="#" class="hover:text-[var(--ui-primary)] transition">حریم خصوصی</a>
        <a href="#" class="hover:text-[var(--ui-primary)] transition">شرایط استفاده</a>
        <a href="#" class="hover:text-[var(--ui-primary)] transition">تماس با ما</a>
      </div>
    </footer>
  </div>
</template>

<script setup>
// چیزی لازم نیست
</script>

<style>
.background {
  background-image: url(../public/img/back-hero.jpg);
  background-position: center;
  background-size: cover;
  background-attachment: fixed;
}

/* اگر فونت وزیر یا ایران‌سنس استفاده می‌کنی */
@font-face {
  font-family: 'Vazir';
  src: url('/fonts/Vazir.woff2') format('woff2');
  font-weight: normal;
  font-style: normal;
}
</style>