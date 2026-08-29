import { useNavigate } from "react-router-dom";

function EmployerSettings() {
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
        <aside className="hidden w-[220px] shrink-0 border-l border-[#e4e8f0] bg-[#eef2ff] md:flex md:flex-col">

          {/* معلومات الشركة */}
          <div className="px-4 pt-5">

            <div className="mx-auto flex h-[58px] w-[58px] items-center justify-center rounded-full border border-[#e5e9f2] bg-white shadow-sm">
              <svg
                className="h-7 w-7 text-[#cfd5df]"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
              >
                <circle cx="12" cy="8" r="3" />
                <path d="M5 20c.7-3.2 3-5 7-5s6.3 1.8 7 5" />
              </svg>
            </div>

            <h2 className="mt-3 text-center text-[13px] font-bold text-[#1765b5]">
              شركة التقنية الحديثة
            </h2>

            <p className="mt-1 text-center text-[8px] text-[#697586]">
              مسؤول التوظيف
            </p>

          </div>

          {/* القائمة */}
          <nav className="mt-7 space-y-1 px-2">

            {/* لوحة التحكم */}
            <button
              type="button"
              onClick={() => navigate("/employer-dashboard")}
              className="flex h-[37px] w-full items-center justify-between rounded-[6px] px-3 text-[10px] text-[#4f5968] transition hover:bg-white/60"
            >
              <span>لوحة التحكم</span>

              <svg
                className="h-4 w-4"
                viewBox="0 0 24 24"
                fill="currentColor"
              >
                <rect x="3" y="3" width="7" height="7" rx="1" />
                <rect x="14" y="3" width="7" height="7" rx="1" />
                <rect x="3" y="14" width="7" height="7" rx="1" />
                <rect x="14" y="14" width="7" height="7" rx="1" />
              </svg>
            </button>

            {/* الوظائف */}
            <button
              type="button"
              onClick={() => navigate("/employer-jobs")}
              className="flex h-[37px] w-full items-center justify-between rounded-[6px] px-3 text-[10px] text-[#4f5968] transition hover:bg-white/60"
            >
              <span>وظائف</span>

              <svg
                className="h-4 w-4"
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
              className="flex h-[37px] w-full items-center justify-between rounded-[6px] px-3 text-[10px] text-[#4f5968] transition hover:bg-white/60"
            >
              <span className="flex items-center gap-2">
                المتقدمين

                <span className="rounded-full bg-[#dbeaff] px-2 py-[2px] text-[6px] font-semibold text-[#1765b5]">
                  12 جديد
                </span>
              </span>

              <svg
                className="h-4 w-4"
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
              className="flex h-[37px] w-full items-center justify-between rounded-[6px] px-3 text-[10px] text-[#4f5968] transition hover:bg-white/60"
            >
              <span>الرسائل</span>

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

            {/* الملف الشخصي */}
            <button
              type="button"
              onClick={() => navigate("/employer-profile")}
              className="flex h-[37px] w-full items-center justify-between rounded-[6px] px-3 text-[10px] text-[#4f5968] transition hover:bg-white/60"
            >
              <span>الملف الشخصي</span>

              <svg
                className="h-4 w-4"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
              >
                <circle cx="12" cy="8" r="3" />
                <path d="M5 20c.7-3.2 3-5 7-5s6.3 1.8 7 5" />
              </svg>
            </button>

            {/* الإعدادات - Active */}
            <button
              type="button"
              onClick={() => navigate("/employer-settings")}
              className="flex h-[37px] w-full items-center justify-between rounded-[6px] bg-[#b8d1f2] px-3 text-[10px] font-bold text-[#1765b5] shadow-sm"
            >
              <span>الإعدادات</span>

              <svg
                className="h-4 w-4"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
              >
                <circle cx="12" cy="12" r="3" />
                <path d="M19.4 15a1.7 1.7 0 0 0 .3 1.9l.1.1-1.8 1.8-.1-.1a1.7 1.7 0 0 0-1.9-.3 1.7 1.7 0 0 0-1 1.5V20h-2.6v-.1a1.7 1.7 0 0 0-1-1.5 1.7 1.7 0 0 0-1.9.3l-.1.1-1.8-1.8.1-.1a1.7 1.7 0 0 0 .3-1.9 1.7 1.7 0 0 0-1.5-1H5v-2.6h.1a1.7 1.7 0 0 0 1.5-1 1.7 1.7 0 0 0-.3-1.9l-.1-.1L8 6.6l.1.1a1.7 1.7 0 0 0 1.9.3 1.7 1.7 0 0 0 1-1.5V5h2.6v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.9-.3l.1-.1 1.8 1.8-.1.1a1.7 1.7 0 0 0-.3 1.9 1.7 1.7 0 0 0 1.5 1h.1v2.6h-.1a1.7 1.7 0 0 0-1.5 1.4Z" />
              </svg>
            </button>

          </nav>

          {/* الجزء السفلي */}
          <div className="mt-auto px-2 pb-4">

            <button
              type="button"
              onClick={() => navigate("/post-job")}
              className="flex h-[38px] w-full items-center justify-center gap-2 rounded-[6px] bg-[#0768bd] text-[9px] font-semibold text-white shadow-sm transition hover:bg-[#075ba4]"
            >
              <span className="text-[15px] leading-none">
                +
              </span>

              إضافة وظيفة جديدة
            </button>

            <button
              type="button"
              onClick={() => navigate("/signin")}
              className="mt-4 flex w-full items-center justify-center gap-2 text-[9px] text-[#a06464] transition hover:text-[#8b3e3e]"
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

          {/* الشريط العلوي */}
          <header className="flex h-[58px] items-center justify-between border-b border-[#e8eaf1] bg-[#fbfbff] px-5">

            {/* الجهة اليسرى */}
            <div className="flex items-center gap-4">

              <div className="flex items-center gap-2 text-[8px] text-[#596575]">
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

              <div className="flex h-[29px] w-[29px] items-center justify-center rounded-full border border-white bg-[#dbe6f5]">
                <svg
                  className="h-5 w-5 text-[#8293a8]"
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
                className="text-[#637083]"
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
                className="relative text-[#637083]"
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
            <div className="hidden h-[32px] w-[290px] items-center rounded-[5px] border border-[#e5e8f0] bg-white px-3 md:flex">

              <input
                type="text"
                placeholder="البحث..."
                className="w-full bg-transparent text-right text-[8px] text-[#53606f] outline-none placeholder:text-[#a1a8b3]"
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

          {/* =====================================================
              محتوى الإعدادات
          ====================================================== */}
          <div className="px-5 py-6 lg:px-7">

            {/* العنوان */}
            <div className="mb-5">

              <h1 className="text-[21px] font-bold text-[#202b39]">
                إعدادات الحساب
              </h1>

              <p className="mt-2 text-[9px] text-[#858e9b]">
                إدارة تفضيلات حسابك، معلومات الشركة، وإعدادات الأمان.
              </p>

            </div>

            <div className="max-w-[760px]">

              {/* =================================================
                  المعلومات الشخصية
              ================================================== */}
              <section className="rounded-[8px] border border-[#edf0f5] bg-white px-4 py-4 shadow-[0_3px_12px_rgba(35,55,80,0.04)]">

                <h2 className="flex items-center gap-2 text-[11px] font-bold text-[#303b48]">

                  <svg
                    className="h-4 w-4 text-[#1768bd]"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.8"
                  >
                    <circle cx="12" cy="8" r="3" />
                    <path d="M5 20c.7-3.2 3-5 7-5s6.3 1.8 7 5" />
                  </svg>

                  المعلومات الشخصية

                </h2>

                <div className="mt-3 border-t border-[#edf0f5] pt-3">

                  <div className="grid grid-cols-1 gap-3 md:grid-cols-2">

                    <div>
                      <label className="mb-1 block text-right text-[8px] text-[#596575]">
                        الاسم الكامل
                      </label>

                      <input
                        type="text"
                        defaultValue="أحمد محمد"
                        className="h-[34px] w-full rounded-[5px] border border-[#e2e6ee] bg-[#fafaff] px-3 text-right text-[8px] text-[#4e5968] outline-none focus:border-[#1768bd]"
                      />
                    </div>

                    <div>
                      <label className="mb-1 block text-right text-[8px] text-[#596575]">
                        المسمى الوظيفي
                      </label>

                      <input
                        type="text"
                        defaultValue="مدير الموارد البشرية"
                        className="h-[34px] w-full rounded-[5px] border border-[#e2e6ee] bg-[#fafaff] px-3 text-right text-[8px] text-[#4e5968] outline-none focus:border-[#1768bd]"
                      />
                    </div>

                    <div>
                      <label className="mb-1 block text-right text-[8px] text-[#596575]">
                        البريد الإلكتروني
                      </label>

                      <input
                        type="email"
                        defaultValue="ahmed@techcompany.com"
                        dir="ltr"
                        className="h-[34px] w-full rounded-[5px] border border-[#e2e6ee] bg-[#fafaff] px-3 text-left text-[8px] text-[#4e5968] outline-none focus:border-[#1768bd]"
                      />
                    </div>

                    <div>
                      <label className="mb-1 block text-right text-[8px] text-[#596575]">
                        رقم الهاتف
                      </label>

                      <input
                        type="text"
                        defaultValue="+966 50 123 4567"
                        dir="ltr"
                        className="h-[34px] w-full rounded-[5px] border border-[#e2e6ee] bg-[#fafaff] px-3 text-left text-[8px] text-[#4e5968] outline-none focus:border-[#1768bd]"
                      />
                    </div>

                  </div>

                </div>

              </section>

              {/* =================================================
                  بيانات الشركة
              ================================================== */}
              <section className="mt-4 rounded-[8px] border border-[#edf0f5] bg-white px-4 py-4 shadow-[0_3px_12px_rgba(35,55,80,0.04)]">

                <h2 className="flex items-center gap-2 text-[11px] font-bold text-[#303b48]">

                  <svg
                    className="h-4 w-4 text-[#1768bd]"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.8"
                  >
                    <rect x="4" y="4" width="16" height="16" rx="2" />
                    <path d="M8 20v-5h8v5M8 8h2M14 8h2M8 11h2M14 11h2" />
                  </svg>

                  بيانات الشركة

                </h2>

                <div className="mt-3 border-t border-[#edf0f5] pt-3">

                  <div className="grid grid-cols-1 gap-3 md:grid-cols-2">

                    <div>
                      <label className="mb-1 block text-right text-[8px] text-[#596575]">
                        اسم الشركة
                      </label>

                      <input
                        type="text"
                        defaultValue="شركة التقنية المتقدمة"
                        className="h-[34px] w-full rounded-[5px] border border-[#e2e6ee] bg-[#fafaff] px-3 text-right text-[8px] text-[#4e5968] outline-none focus:border-[#1768bd]"
                      />
                    </div>

                    <div>
                      <label className="mb-1 block text-right text-[8px] text-[#596575]">
                        الموقع الإلكتروني
                      </label>

                      <input
                        type="text"
                        defaultValue="https://www.techcompany.com"
                        dir="ltr"
                        className="h-[34px] w-full rounded-[5px] border border-[#e2e6ee] bg-[#fafaff] px-3 text-left text-[8px] text-[#4e5968] outline-none focus:border-[#1768bd]"
                      />
                    </div>

                  </div>

                  <div className="mt-3">

                    <label className="mb-1 block text-right text-[8px] text-[#596575]">
                      نبذة عن الشركة
                    </label>

                    <textarea
                      rows="4"
                      defaultValue="نحن شركة رائدة في مجال تقديم الحلول التقنية المتقدمة."
                      className="w-full resize-none rounded-[5px] border border-[#e2e6ee] bg-[#fafaff] px-3 py-2 text-right text-[8px] leading-5 text-[#4e5968] outline-none focus:border-[#1768bd]"
                    />

                  </div>

                </div>

                {/* زر الحفظ */}
                <div className="mt-3 border-t border-[#edf0f5] pt-3">

                  <button
                    type="button"
                    className="flex h-[34px] items-center justify-center rounded-[5px] bg-[#0768bd] px-5 text-[9px] font-semibold text-white shadow-sm transition hover:bg-[#075ba4]"
                  >
                    حفظ التعديلات
                  </button>

                </div>

              </section>

              {/* =================================================
                  الأمان
              ================================================== */}
              <section className="mt-4 rounded-[8px] border border-[#edf0f5] bg-white px-4 py-4 shadow-[0_3px_12px_rgba(35,55,80,0.04)]">

                <h2 className="flex items-center gap-2 text-[11px] font-bold text-[#303b48]">

                  <svg
                    className="h-4 w-4 text-[#1768bd]"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.8"
                  >
                    <rect x="5" y="10" width="14" height="10" rx="2" />
                    <path d="M8 10V7a4 4 0 0 1 8 0v3" />
                  </svg>

                  الأمان

                </h2>

                <div className="mt-3 border-t border-[#edf0f5] pt-3">

                  <div>

                    <label className="mb-1 block text-right text-[8px] text-[#596575]">
                      كلمة المرور الحالية
                    </label>

                    <input
                      type="password"
                      className="h-[34px] w-full rounded-[5px] border border-[#e2e6ee] bg-[#fafaff] px-3 text-right text-[8px] outline-none focus:border-[#1768bd]"
                    />

                  </div>

                  <div className="mt-3">

                    <label className="mb-1 block text-right text-[8px] text-[#596575]">
                      كلمة المرور الجديدة
                    </label>

                    <input
                      type="password"
                      className="h-[34px] w-full rounded-[5px] border border-[#e2e6ee] bg-[#fafaff] px-3 text-right text-[8px] outline-none focus:border-[#1768bd]"
                    />

                  </div>

                  <div className="mt-3">

                    <label className="mb-1 block text-right text-[8px] text-[#596575]">
                      تأكيد كلمة المرور الجديدة
                    </label>

                    <input
                      type="password"
                      className="h-[34px] w-full rounded-[5px] border border-[#e2e6ee] bg-[#fafaff] px-3 text-right text-[8px] outline-none focus:border-[#1768bd]"
                    />

                  </div>

                  <div className="mt-3 flex justify-end">

                    <button
                      type="button"
                      className="h-[32px] rounded-[5px] bg-[#eaf1ff] px-4 text-[8px] font-semibold text-[#28629a] transition hover:bg-[#dce9ff]"
                    >
                      تحديث كلمة المرور
                    </button>

                  </div>

                </div>

              </section>

              {/* =================================================
                  الإشعارات
              ================================================== */}
              <section className="mt-4 rounded-[8px] border border-[#edf0f5] bg-white px-4 py-4 shadow-[0_3px_12px_rgba(35,55,80,0.04)]">

                <h2 className="flex items-center gap-2 text-[11px] font-bold text-[#303b48]">

                  <svg
                    className="h-4 w-4 text-[#1768bd]"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.8"
                  >
                    <path d="M18 9a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9" />
                    <path d="M10 21h4" />
                  </svg>

                  الإشعارات

                </h2>

                <div className="mt-3 border-t border-[#edf0f5] pt-3 space-y-4">

                  {/* إشعار 1 */}
                  <div className="flex items-center justify-between">

                    <div>
                      <p className="text-[8px] font-semibold text-[#394554]">
                        طلبات التوظيف الجديدة
                      </p>

                      <p className="mt-1 text-[7px] text-[#858e9b]">
                        تلقي إشعار عند تقديم مرشح جديد لوظيفة
                      </p>
                    </div>

                    <button
                      type="button"
                      className="relative h-[14px] w-[25px] rounded-full bg-[#0768bd]"
                    >
                      <span className="absolute right-[2px] top-[2px] h-[10px] w-[10px] rounded-full bg-white shadow-sm" />
                    </button>

                  </div>

                  {/* إشعار 2 */}
                  <div className="flex items-center justify-between">

                    <div>
                      <p className="text-[8px] font-semibold text-[#394554]">
                        الرسائل الجديدة
                      </p>

                      <p className="mt-1 text-[7px] text-[#858e9b]">
                        إشعار عند وصول رسالة جديدة أو رد من الدعم
                      </p>
                    </div>

                    <button
                      type="button"
                      className="relative h-[14px] w-[25px] rounded-full bg-[#0768bd]"
                    >
                      <span className="absolute right-[2px] top-[2px] h-[10px] w-[10px] rounded-full bg-white shadow-sm" />
                    </button>

                  </div>

                  {/* إشعار 3 */}
                  <div className="flex items-center justify-between">

                    <div>
                      <p className="text-[8px] font-semibold text-[#394554]">
                        تحديثات المنصة
                      </p>

                      <p className="mt-1 text-[7px] text-[#858e9b]">
                        أخبار حول الميزات الجديدة والتحسينات في المنصة
                      </p>
                    </div>

                    <button
                      type="button"
                      className="relative h-[14px] w-[25px] rounded-full bg-[#c4ccd8]"
                    >
                      <span className="absolute left-[2px] top-[2px] h-[10px] w-[10px] rounded-full bg-white shadow-sm" />
                    </button>

                  </div>

                </div>

              </section>

            </div>

          </div>

        </main>

      </div>
    </div>
  );
}

export default EmployerSettings;