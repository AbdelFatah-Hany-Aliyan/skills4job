import { useNavigate } from "react-router-dom";

function PostJob() {
  const navigate = useNavigate();

  return (
    <div
      dir="rtl"
      className="min-h-screen bg-[#f8f8ff] font-sans text-[#263447]"
    >
      <div className="flex min-h-screen">

        {/* =====================================================
            القائمة الجانبية - اليمين
        ====================================================== */}
        <aside className="hidden w-[240px] shrink-0 border-l border-[#e5e7ef] bg-[#fafaff] md:flex md:flex-col">

          {/* معلومات الشركة */}
          <div className="px-5 pt-5">

            <div className="mx-auto flex h-[58px] w-[58px] items-center justify-center rounded-full border border-[#e8ebf1] bg-white shadow-sm">
              <svg
                className="h-7 w-7 text-[#d0d5de]"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
              >
                <circle cx="12" cy="8" r="3" />
                <path d="M5 20c.7-3.2 3-5 7-5s6.3 1.8 7 5" />
              </svg>
            </div>

            <h2 className="mt-3 text-center text-[14px] font-bold text-[#1765b5]">
              شركة التقنية الحديثة
            </h2>

            <p className="mt-1 text-center text-[9px] text-[#697586]">
              مسؤول التوظيف
            </p>

          </div>

          {/* =================================================
              روابط القائمة
          ================================================== */}
          <nav className="mt-8 space-y-1 px-3">

            {/* لوحة التحكم */}
            <button
              type="button"
              onClick={() => navigate("/employer-dashboard")}
              className="flex h-[39px] w-full items-center justify-between rounded-[6px] px-4 text-[11px] text-[#4f5968] transition hover:bg-[#eef4ff]"
            >
              <span>لوحة التحكم</span>

              <svg
                className="h-[17px] w-[17px]"
                viewBox="0 0 24 24"
                fill="currentColor"
              >
                <rect x="3" y="3" width="7" height="7" rx="1" />
                <rect x="14" y="3" width="7" height="7" rx="1" />
                <rect x="3" y="14" width="7" height="7" rx="1" />
                <rect x="14" y="14" width="7" height="7" rx="1" />
              </svg>
            </button>

            {/* وظائف - Active */}
            <button
              type="button"
              onClick={() => navigate("/employer-jobs")}
              className="flex h-[39px] w-full items-center justify-between rounded-[6px] bg-[#b9d3f5] px-4 text-[11px] font-bold text-[#1765b5] shadow-sm"
            >
              <span>وظائف</span>

              <svg
                className="h-[17px] w-[17px]"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
              >
                <rect x="3" y="7" width="18" height="13" rx="2" />
                <path d="M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />
              </svg>
            </button>

            {/* المتقدمين */}
            <button
              type="button"
              onClick={() => navigate("/applicants")}
              className="flex h-[39px] w-full items-center justify-between rounded-[6px] px-4 text-[11px] text-[#4f5968] transition hover:bg-[#eef4ff]"
            >
              <span className="flex items-center gap-2">
                المتقدمين

                <span className="rounded-full bg-[#dbeaff] px-2 py-[2px] text-[7px] font-semibold text-[#1765b5]">
                  12 جديد
                </span>
              </span>

              <svg
                className="h-[17px] w-[17px]"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
              >
                <circle cx="9" cy="8" r="3" />
                <path d="M3.5 20c.5-3.2 2.5-5 5.5-5s5 1.8 5.5 5" />
                <circle cx="17" cy="9" r="2.3" />
                <path d="M15 15c2.5.2 4.2 1.8 4.6 4" />
              </svg>
            </button>

            {/* الرسائل */}
            <button
              type="button"
              onClick={() => navigate("/employer-messages")}
              className="flex h-[39px] w-full items-center justify-between rounded-[6px] px-4 text-[11px] text-[#4f5968] transition hover:bg-[#eef4ff]"
            >
              <span>الرسائل</span>

              <svg
                className="h-[17px] w-[17px]"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
              >
                <rect x="3" y="5" width="18" height="14" rx="2" />
                <path d="m4 7 8 6 8-6" />
              </svg>
            </button>

            {/* الملف الشخصي */}
            <button
              type="button"
              onClick={() => navigate("/employer-profile")}
              className="flex h-[39px] w-full items-center justify-between rounded-[6px] px-4 text-[11px] text-[#4f5968] transition hover:bg-[#eef4ff]"
            >
              <span>الملف الشخصي</span>

              <svg
                className="h-[17px] w-[17px]"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
              >
                <circle cx="12" cy="8" r="3" />
                <path d="M5 20c.7-3.2 3-5 7-5s6.3 1.8 7 5" />
              </svg>
            </button>

            {/* الإعدادات */}
            <button
              type="button"
              onClick={() => navigate("/employer-settings")}
              className="flex h-[39px] w-full items-center justify-between rounded-[6px] px-4 text-[11px] text-[#4f5968] transition hover:bg-[#eef4ff]"
            >
              <span>الإعدادات</span>

              <svg
                className="h-[17px] w-[17px]"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
              >
                <circle cx="12" cy="12" r="3" />

                <path d="M19.4 15a1.7 1.7 0 0 0 .3 1.9l.1.1-1.8 1.8-.1-.1a1.7 1.7 0 0 0-1.9-.3 1.7 1.7 0 0 0-1 1.5V20h-2.6v-.1a1.7 1.7 0 0 0-1-1.5 1.7 1.7 0 0 0-1.9.3l-.1.1-1.8-1.8.1-.1a1.7 1.7 0 0 0 .3-1.9 1.7 1.7 0 0 0-1.5-1H5v-2.6h.1a1.7 1.7 0 0 0 1.5-1 1.7 1.7 0 0 0-.3-1.9l-.1-.1L8 6.6l.1.1a1.7 1.7 0 0 0 1.9.3 1.7 1.7 0 0 0 1-1.5V5h2.6v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.9-.3l.1-.1 1.8 1.8-.1.1a1.7 1.7 0 0 0-.3 1.9 1.7 1.7 0 0 0 1.5 1h.1v2.6h-.1a1.7 1.7 0 0 0-1.5 1.4Z" />
              </svg>
            </button>

          </nav>

          {/* =================================================
              الجزء السفلي
          ================================================== */}
          <div className="mt-auto px-3 pb-4">

            <button
              type="button"
              onClick={() => navigate("/post-job")}
              className="flex h-[40px] w-full items-center justify-center gap-2 rounded-[6px] bg-[#0768bd] text-[10px] font-semibold text-white shadow-sm transition hover:bg-[#075ba4]"
            >
              <span className="flex h-[17px] w-[17px] items-center justify-center rounded-full bg-white text-[13px] font-bold text-[#0768bd]">
                +
              </span>

              إضافة وظيفة جديدة
            </button>

            <button
              type="button"
              onClick={() => navigate("/signin")}
              className="mt-4 flex w-full items-center justify-center gap-2 text-[10px] text-[#a06464] transition hover:text-[#8b3e3e]"
            >
              <svg
                className="h-4 w-4"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
              >
                <path d="M10 17 15 12 10 7" />
                <path d="M15 12H3" />
                <path d="M21 19V5a2 2 0 0 0-2-2h-6" />
              </svg>

              تسجيل الخروج
            </button>

          </div>

        </aside>

        {/* =====================================================
            المنطقة الرئيسية
        ====================================================== */}
        <main className="min-w-0 flex-1">

          {/* =================================================
              الشريط العلوي
          ================================================== */}
          <header className="flex h-[62px] items-center justify-between border-b border-[#e8eaf1] bg-[#fbfbff] px-5">

            <div className="flex items-center gap-4">

              <div className="flex items-center gap-2 text-[9px] text-[#4e5968]">
                <span>شركة التقنية الحديثة</span>

                <svg
                  className="h-3 w-3"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                >
                  <path d="m7 10 5 5 5-5" />
                </svg>
              </div>

              <div className="h-[30px] w-[30px] overflow-hidden rounded-full border border-white bg-[#dbe6f5]">
                <svg
                  className="h-full w-full p-1 text-[#7e91a8]"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                >
                  <circle cx="12" cy="8" r="3" />
                  <path d="M5 20c.7-3.2 3-5 7-5s6.3 1.8 7 5" />
                </svg>
              </div>

              {/* الرسائل */}
              <button
                type="button"
                onClick={() => navigate("/employer-messages")}
                className="text-[#5d6877]"
              >
                <svg
                  className="h-4 w-4"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                >
                  <rect x="3" y="5" width="18" height="14" rx="2" />
                  <path d="m4 7 8 6 8-6" />
                </svg>
              </button>

              {/* التنبيهات */}
              <button
                type="button"
                className="relative text-[#5d6877]"
              >
                <svg
                  className="h-4 w-4"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                >
                  <path d="M18 9a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9" />
                  <path d="M10 21h4" />
                </svg>

                <span className="absolute -right-1 -top-1 h-[5px] w-[5px] rounded-full bg-[#d35a5a]" />
              </button>

            </div>

            {/* البحث */}
            <div className="hidden h-[36px] w-[310px] items-center rounded-[5px] border border-[#e5e8f0] bg-white px-3 md:flex">

              <input
                type="text"
                placeholder="البحث عن متقدمين، وظائف..."
                className="w-full bg-transparent text-right text-[9px] text-[#53606f] outline-none placeholder:text-[#a1a8b3]"
              />

              <svg
                className="h-4 w-4 shrink-0 text-[#7f8a98]"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
              >
                <circle cx="11" cy="11" r="7" />
                <path d="m20 20-4-4" />
              </svg>

            </div>

          </header>

          {/* =================================================
              محتوى نشر الوظيفة
          ================================================== */}
          <div className="px-5 py-6 lg:px-7">

            {/* العنوان */}
            <div className="mb-5">

              <h1 className="text-[23px] font-bold text-[#202b39]">
                نشر وظيفة جديدة
              </h1>

              <p className="mt-2 text-[10px] text-[#858e9b]">
                يرجى تعبئة تفاصيل الوظيفة بدقة لضمان أفضل النتائج.
              </p>

            </div>

            {/* =================================================
                بطاقة نموذج الوظيفة
            ================================================== */}
            <section className="mx-auto max-w-[760px] rounded-[8px] border border-[#edf0f5] bg-white px-5 py-5 shadow-[0_3px_12px_rgba(35,55,80,0.05)]">

              {/* الصف الأول */}
              <div className="grid grid-cols-1 gap-5 md:grid-cols-2">

                {/* اسم الوظيفة */}
                <div>

                  <label className="mb-2 block text-right text-[10px] font-semibold text-[#303b48]">
                    اسم الوظيفة / المسمى الوظيفي
                    <span className="text-[#d35a5a]"> *</span>
                  </label>

                  <input
                    type="text"
                    placeholder="مثال: مهندس برمجيات أول"
                    className="h-[36px] w-full rounded-[4px] border border-[#dce1e9] bg-white px-3 text-right text-[9px] text-[#4e5968] outline-none transition focus:border-[#1768bd]"
                  />

                </div>

                {/* التخصص / القسم */}
                <div>

                  <label className="mb-2 block text-right text-[10px] font-semibold text-[#303b48]">
                    التخصص / القسم
                    <span className="text-[#d35a5a]"> *</span>
                  </label>

                  <input
                    type="text"
                    placeholder="مثال: هندسة البرمجيات"
                    className="h-[36px] w-full rounded-[4px] border border-[#dce1e9] bg-white px-3 text-right text-[9px] text-[#4e5968] outline-none transition focus:border-[#1768bd]"
                  />

                </div>

              </div>

              {/* الصف الثاني */}
              <div className="mt-5 grid grid-cols-1 gap-5 md:grid-cols-2">

                {/* الموقع */}
                <div>

                  <label className="mb-2 block text-right text-[10px] font-semibold text-[#303b48]">
                    الموقع
                    <span className="text-[#d35a5a]"> *</span>
                  </label>

                  <div className="relative">

                    <select
                      defaultValue=""
                      className="h-[36px] w-full appearance-none rounded-[4px] border border-[#dce1e9] bg-white px-3 pl-9 text-right text-[9px] text-[#737d8b] outline-none transition focus:border-[#1768bd]"
                    >
                      <option value="" disabled>
                        اختر الموقع
                      </option>

                      <option value="غزة">
                        غزة، فلسطين
                      </option>

                      <option value="الرياض">
                        الرياض، السعودية
                      </option>

                      <option value="جدة">
                        جدة، السعودية
                      </option>

                      <option value="دبي">
                        دبي، الإمارات
                      </option>
                    </select>

                    <svg
                      className="pointer-events-none absolute left-3 top-1/2 h-3 w-3 -translate-y-1/2 text-[#667384]"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.8"
                    >
                      <path d="m7 10 5 5 5-5" />
                    </svg>

                  </div>

                </div>

                {/* نوع العمل */}
                <div>

                  <label className="mb-2 block text-right text-[10px] font-semibold text-[#303b48]">
                    نوع العمل
                    <span className="text-[#d35a5a]"> *</span>
                  </label>

                  <div className="flex h-[36px] items-center gap-4 text-[9px] text-[#596575]">

                    <label className="flex cursor-pointer items-center gap-1.5">
                      <input
                        type="radio"
                        name="jobType"
                        value="full-time"
                        className="accent-[#1768bd]"
                      />
                      دوام كامل
                    </label>

                    <label className="flex cursor-pointer items-center gap-1.5">
                      <input
                        type="radio"
                        name="jobType"
                        value="part-time"
                        className="accent-[#1768bd]"
                      />
                      دوام جزئي
                    </label>

                    <label className="flex cursor-pointer items-center gap-1.5">
                      <input
                        type="radio"
                        name="jobType"
                        value="remote"
                        className="accent-[#1768bd]"
                      />
                      العمل عن بعد
                    </label>

                  </div>

                </div>

              </div>

              {/* الوصف الوظيفي */}
              <div className="mt-5">

                <label className="mb-2 block text-right text-[10px] font-semibold text-[#303b48]">
                  الوصف الوظيفي
                  <span className="text-[#d35a5a]"> *</span>
                </label>

                <textarea
                  rows="5"
                  placeholder="اكتب وصفاً شاملاً للمهام والمسؤوليات..."
                  className="w-full resize-none rounded-[4px] border border-[#dce1e9] bg-white px-3 py-3 text-right text-[9px] leading-5 text-[#4e5968] outline-none transition focus:border-[#1768bd]"
                />

              </div>

              {/* المتطلبات والمهارات */}
              <div className="mt-5">

                <label className="mb-2 block text-right text-[10px] font-semibold text-[#303b48]">
                  المتطلبات والمهارات
                  <span className="text-[#d35a5a]"> *</span>
                </label>

                <textarea
                  rows="5"
                  placeholder="المهارات والخبرات المطلوبة للوظيفة..."
                  className="w-full resize-none rounded-[4px] border border-[#dce1e9] bg-white px-3 py-3 text-right text-[9px] leading-5 text-[#4e5968] outline-none transition focus:border-[#1768bd]"
                />

              </div>

              {/* الخط الفاصل */}
              <div className="mt-5 border-t border-[#edf0f5]" />

              {/* الأزرار */}
              <div className="mt-5 flex items-center justify-start gap-3">

                {/* نشر الوظيفة الآن */}
                <button
                  type="button"
                  onClick={() => navigate("/employer-jobs")}
                  className="flex h-[34px] items-center justify-center rounded-[5px] bg-[#0768bd] px-5 text-[9px] font-semibold text-white shadow-sm transition hover:bg-[#075ba4]"
                >
                  نشر الوظيفة الآن
                </button>

                {/* حفظ كمسودة */}
                <button
                  type="button"
                  onClick={() => navigate("/employer-jobs")}
                  className="flex h-[34px] items-center justify-center rounded-[5px] bg-[#b9d3f5] px-5 text-[9px] font-semibold text-[#28629a] transition hover:bg-[#a9c8ed]"
                >
                  حفظ كمسودة
                </button>

              </div>

            </section>

          </div>

        </main>

      </div>
    </div>
  );
}

export default PostJob;