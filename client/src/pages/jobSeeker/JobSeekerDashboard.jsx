import { useNavigate } from "react-router-dom";

function JobSeekerDashboard() {
  const navigate = useNavigate();

  return (
    <div
      dir="rtl"
      className="min-h-screen bg-[#f7f8fc] font-sans text-[#263447]"
    >
      <div className="flex min-h-screen">

        {/* =====================================================
            Sidebar
        ====================================================== */}
        <aside className="hidden w-[245px] shrink-0 border-l border-[#dfe4ec] bg-[#fbfbff] lg:flex lg:flex-col">

          {/* Logo */}
          <div className="border-b border-[#e3e7ee] px-[20px] py-[16px]">
            <div className="text-right">
              <h1 className="text-[17px] font-bold text-[#145da6]">
                Skill4Job
              </h1>

              <p className="mt-[1px] text-[9px] text-[#737d89]">
                منصة التوظيف الذكية
              </p>
            </div>
          </div>

          {/* Navigation */}
          <nav className="mt-[20px] px-[13px]">

            {/* Dashboard */}
            <button
              type="button"
              onClick={() => navigate("/job-seeker-dashboard")}
              className="flex h-[39px] w-full items-center justify-between rounded-[6px] bg-[#e3ecfa] px-[13px] text-[11px] font-bold text-[#145da6]"
            >
              <span>لوحة التحكم</span>

              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                className="h-[16px] w-[16px]"
              >
                <rect x="3" y="3" width="7" height="7" rx="1" />
                <rect x="14" y="3" width="7" height="7" rx="1" />
                <rect x="3" y="14" width="7" height="7" rx="1" />
                <rect x="14" y="14" width="7" height="7" rx="1" />
              </svg>
            </button>

            {/* Jobs */}
            <button
              type="button"
              onClick={() => navigate("/job-seeker-jobs")}
              className="mt-[7px] flex h-[39px] w-full items-center justify-between rounded-[6px] px-[13px] text-[11px] text-[#596575] transition hover:bg-[#eef3f9]"
            >
              <span>الوظائف</span>

              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                className="h-[16px] w-[16px]"
              >
                <rect x="4" y="5" width="16" height="15" rx="2" />
                <path d="M8 5V3h8v2" />
              </svg>
            </button>

            {/* CV Analysis */}
            <button
              type="button"
              onClick={() => navigate("/cv-analysis-package")}
              className="mt-[7px] flex h-[39px] w-full items-center justify-between rounded-[6px] px-[13px] text-[11px] text-[#596575] transition hover:bg-[#eef3f9]"
            >
              <span>تحليل السيرة الذاتية</span>

              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                className="h-[16px] w-[16px]"
              >
                <path d="M6 3h9l4 4v14H6z" />
                <path d="M14 3v5h5" />
                <path d="M9 13h6M9 16h5" />
              </svg>
            </button>

            {/* My Applications */}
            <button
              type="button"
              onClick={() => navigate("/my-applications")}
              className="mt-[7px] flex h-[39px] w-full items-center justify-between rounded-[6px] px-[13px] text-[11px] text-[#596575] transition hover:bg-[#eef3f9]"
            >
              <span>طلباتي</span>

              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                className="h-[16px] w-[16px]"
              >
                <rect x="5" y="3" width="14" height="18" rx="2" />
                <path d="M9 7h6M9 11h6M9 15h4" />
              </svg>
            </button>

            {/* Profile */}
            <button
              type="button"
              onClick={() => navigate("/job-seeker-profile")}
              className="mt-[7px] flex h-[39px] w-full items-center justify-between rounded-[6px] px-[13px] text-[11px] text-[#596575] transition hover:bg-[#eef3f9]"
            >
              <span>الملف الشخصي</span>

              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                className="h-[16px] w-[16px]"
              >
                <circle cx="12" cy="8" r="3" />
                <path d="M5 21c.8-4 3.1-6 7-6s6.2 2 7 6" />
              </svg>
            </button>

            {/* Messages */}
            <button
              type="button"
              onClick={() => navigate("/job-seeker-messages")}
              className="mt-[7px] flex h-[39px] w-full items-center justify-between rounded-[6px] px-[13px] text-[11px] text-[#596575] transition hover:bg-[#eef3f9]"
            >
              <span>الرسائل</span>

              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                className="h-[16px] w-[16px]"
              >
                <rect x="3" y="5" width="18" height="14" rx="2" />
                <path d="m4 7 8 6 8-6" />
              </svg>
            </button>

            {/* Settings */}
            <button
              type="button"
              onClick={() => navigate("/job-seeker-settings")}
              className="mt-[7px] flex h-[39px] w-full items-center justify-between rounded-[6px] px-[13px] text-[11px] text-[#596575] transition hover:bg-[#eef3f9]"
            >
              <span>الإعدادات</span>

              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                className="h-[16px] w-[16px]"
              >
                <circle cx="12" cy="12" r="3" />
                <path d="M19 12a7 7 0 0 0-.2-1.7l2-1.5-2-3.4-2.4 1a8 8 0 0 0-2.9-1.7L13.2 2H9.3l-.4 2.7A8 8 0 0 0 6 6.4l-2.4-1-2 3.4 2 1.5A7 7 0 0 0 3.5 12c0 .6.1 1.2.2 1.7l-2 1.5 2 3.4 2.4-1a8 8 0 0 0 2.9 1.7l.4 2.7h3.9l.4-2.7a8 8 0 0 0 2.9-1.7l2.4 1 2-3.4-2-1.5c.1-.5.2-1.1.2-1.7Z" />
              </svg>
            </button>
          </nav>

          {/* Bottom */}
          <div className="mt-auto border-t border-[#e1e5ed] px-[14px] py-[16px]">

            {/* Upgrade */}
            <button
              type="button"
              onClick={() => navigate("/cv-analysis-package")}
              className="flex h-[39px] w-full items-center justify-center gap-2 rounded-[6px] bg-[#a85c00] text-[11px] font-bold text-white shadow-[0_3px_8px_rgba(168,92,0,0.15)] transition hover:bg-[#934f00]"
            >
              <span>ترقية الباقة</span>

              <span className="text-[14px]">
                ✦
              </span>
            </button>

            {/* Logout */}
            <button
              type="button"
              onClick={() => navigate("/job-seeker-login")}
              className="mt-[10px] flex w-full items-center justify-center gap-2 py-[6px] text-[11px] text-[#a34b4b] transition hover:text-[#863b3b]"
            >
              <span>تسجيل الخروج</span>

              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                className="h-[15px] w-[15px]"
              >
                <path d="M10 17l5-5-5-5" />
                <path d="M15 12H3" />
                <path d="M3 5v14a2 2 0 0 0 2 2h7" />
              </svg>
            </button>
          </div>
        </aside>

        {/* =====================================================
            Main Content
        ====================================================== */}
        <main className="flex-1 px-5 py-[25px] md:px-8 lg:px-[42px]">

          {/* Top Bar */}
          <div className="mb-[17px] flex items-center justify-between">

            {/* Left Icons */}
            <div className="flex items-center gap-[17px] text-[#697483]">

              {/* Notification */}
              <button
                type="button"
                className="relative"
                aria-label="الإشعارات"
              >
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  className="h-[17px] w-[17px]"
                >
                  <path d="M18 8a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9" />
                  <path d="M10 21h4" />
                </svg>
              </button>

              {/* Help */}
              <button
                type="button"
                aria-label="المساعدة"
              >
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  className="h-[17px] w-[17px]"
                >
                  <circle cx="12" cy="12" r="9" />
                  <path d="M9.8 9a2.4 2.4 0 1 1 3.8 2c-1 .7-1.6 1.1-1.6 2.3" />
                  <path d="M12 17h.01" />
                </svg>
              </button>

              {/* Avatar */}
              <div className="flex h-[24px] w-[24px] items-center justify-center overflow-hidden rounded-full bg-[#d8e3ef] text-[9px] font-bold text-[#37658d]">
                أ
              </div>
            </div>

          </div>

          {/* Welcome */}
          <section className="mb-[20px] text-right">

            <h1 className="text-[25px] font-bold text-[#263447]">
              مرحباً أحمد 👋
            </h1>

            <p className="mt-[6px] text-[11px] text-[#7b8490]">
              إليك آخر مستجداتك وفرص العمل المناسبة لك.
            </p>

          </section>

          {/* =================================================
              Statistics
          ================================================== */}
          <section className="grid grid-cols-1 gap-[12px] sm:grid-cols-2 xl:grid-cols-4">

            {/* Suitable Jobs */}
            <div className="rounded-[8px] border border-[#e2e6ec] bg-white px-[14px] py-[13px] shadow-[0_3px_12px_rgba(39,57,82,0.04)]">

              <div className="flex items-start justify-between">

                <div>
                  <p className="text-[9px] text-[#667180]">
                    الوظائف المناسبة لك
                  </p>

                  <p className="mt-[5px] text-[22px] font-bold text-[#263447]">
                    12
                  </p>
                </div>

                <div className="flex h-[28px] w-[28px] items-center justify-center rounded-[6px] bg-[#eaf2fb] text-[#2870b6]">
                  ✦
                </div>

              </div>
            </div>

            {/* Submitted Applications */}
            <div className="rounded-[8px] border border-[#e2e6ec] bg-white px-[14px] py-[13px] shadow-[0_3px_12px_rgba(39,57,82,0.04)]">

              <div className="flex items-start justify-between">

                <div>
                  <p className="text-[9px] text-[#667180]">
                    الطلبات المرسلة
                  </p>

                  <p className="mt-[5px] text-[22px] font-bold text-[#263447]">
                    5
                  </p>
                </div>

                <div className="flex h-[28px] w-[28px] items-center justify-center rounded-[6px] bg-[#f8f0df] text-[#9a722e]">
                  ▣
                </div>

              </div>
            </div>

            {/* Under Review */}
            <div className="rounded-[8px] border border-[#e2e6ec] bg-white px-[14px] py-[13px] shadow-[0_3px_12px_rgba(39,57,82,0.04)]">

              <div className="flex items-start justify-between">

                <div>
                  <p className="text-[9px] text-[#667180]">
                    قيد المراجعة
                  </p>

                  <p className="mt-[5px] text-[22px] font-bold text-[#263447]">
                    2
                  </p>
                </div>

                <div className="flex h-[28px] w-[28px] items-center justify-center rounded-[6px] bg-[#f8f0df] text-[#9a722e]">
                  ⌛
                </div>

              </div>
            </div>

            {/* CV Status */}
            <div className="rounded-[8px] border border-[#e2e6ec] bg-white px-[14px] py-[13px] shadow-[0_3px_12px_rgba(39,57,82,0.04)]">

              <div className="flex items-start justify-between">

                <div>
                  <p className="text-[9px] text-[#667180]">
                    حالة السيرة الذاتية
                  </p>

                  <p className="mt-[5px] text-[12px] font-bold text-[#2d8b57]">
                    مكتملة
                  </p>
                </div>

                <div className="flex h-[28px] w-[28px] items-center justify-center rounded-[6px] bg-[#eaf2fb] text-[#2870b6]">
                  ▧
                </div>

              </div>
            </div>

          </section>

          {/* =================================================
              Middle Content
          ================================================== */}
          <section className="mt-[17px] grid grid-cols-1 gap-[15px] xl:grid-cols-[1fr_270px]">

            {/* Suggested Jobs */}
            <div className="rounded-[9px] border border-[#f0dca9] bg-[#fff8e8] p-[15px]">

              <div className="mb-[12px] flex items-center justify-between">

                <h2 className="text-[13px] font-bold text-[#354052]">
                  وظائف مقترحة لك
                </h2>

                <span className="text-[15px] text-[#b27616]">
                  ✦
                </span>

              </div>

              {/* Job 1 */}
              <div className="rounded-[7px] border border-[#e1e5eb] bg-white p-[10px]">

                <div className="flex items-start gap-[10px]">

                  {/* Match Circle */}
                  <div className="flex h-[34px] w-[34px] shrink-0 items-center justify-center rounded-full border-[3px] border-[#e5a72b] text-[8px] font-bold text-[#7a6b4c]">
                    90%
                  </div>

                  <div className="min-w-0 flex-1">

                    <div className="flex items-start justify-between gap-2">

                      <div>
                        <h3 className="text-[11px] font-bold text-[#145b93]">
                          Senior Frontend Developer
                        </h3>

                        <p className="mt-[2px] text-[8px] text-[#707b87]">
                          HighTech Corp. • الرياض
                        </p>
                      </div>

                    </div>

                    <div className="mt-[7px] rounded-[4px] bg-[#eef1fb] px-[8px] py-[6px] text-[8px] leading-4 text-[#68727f]">
                      تطابق بنسبة كبيرة مع مهاراتك في React وTypeScript. ننصحك بالتقدم على الوظيفة.
                    </div>

                  </div>
                </div>
              </div>

              {/* Job 2 */}
              <div className="mt-[9px] rounded-[7px] border border-[#e1e5eb] bg-white p-[10px]">

                <div className="flex items-start gap-[10px]">

                  {/* Match Circle */}
                  <div className="flex h-[34px] w-[34px] shrink-0 items-center justify-center rounded-full border-[3px] border-[#e5a72b] text-[8px] font-bold text-[#7a6b4c]">
                    85%
                  </div>

                  <div className="min-w-0 flex-1">

                    <h3 className="text-[11px] font-bold text-[#145b93]">
                      UI/UX Designer
                    </h3>

                    <p className="mt-[2px] text-[8px] text-[#707b87]">
                      CreativeMinds • الرياض
                    </p>

                    <div className="mt-[7px] rounded-[4px] bg-[#eef1fb] px-[8px] py-[6px] text-[8px] leading-4 text-[#68727f]">
                      نوصي بهذه الفرصة لخبرتك في تصميم واجهات المستخدم والعمل مع المشاريع الرقمية.
                    </div>

                  </div>
                </div>
              </div>

            </div>

            {/* Quick Actions */}
            <div className="rounded-[9px] border border-[#e1e5eb] bg-white p-[15px] shadow-[0_3px_12px_rgba(39,57,82,0.04)]">

              <h2 className="text-[13px] font-bold text-[#263447]">
                إجراءات سريعة
              </h2>

              {/* CV */}
              <button
                type="button"
                onClick={() => navigate("/cv")}
                className="mt-[13px] flex h-[36px] w-full items-center justify-between rounded-[5px] bg-[#0969bd] px-[10px] text-[9px] font-bold text-white transition hover:bg-[#075ca7]"
              >
                <span>رفع السيرة الذاتية</span>

                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  className="h-[14px] w-[14px]"
                >
                  <path d="M12 16V4" />
                  <path d="m7 9 5-5 5 5" />
                  <path d="M5 20h14" />
                </svg>
              </button>

              {/* Search Jobs */}
              <button
                type="button"
                onClick={() => navigate("/job-seeker-jobs")}
                className="mt-[7px] flex h-[36px] w-full items-center justify-between rounded-[5px] border border-[#d9e1eb] bg-[#f8fbff] px-[10px] text-[9px] font-bold text-[#2e6798] transition hover:bg-[#eef5fc]"
              >
                <span>البحث عن وظيفة</span>

                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  className="h-[14px] w-[14px]"
                >
                  <circle cx="10.5" cy="10.5" r="6" />
                  <path d="m16 16 4 4" />
                </svg>
              </button>

              {/* Analyze CV */}
              <button
                type="button"
                onClick={() => navigate("/cv-analysis-package")}
                className="mt-[7px] flex h-[36px] w-full items-center justify-between rounded-[5px] bg-[#f28a00] px-[10px] text-[9px] font-bold text-white transition hover:bg-[#d97800]"
              >
                <span>تحليل السيرة الذاتية</span>

                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  className="h-[14px] w-[14px]"
                >
                  <path d="M12 3a7 7 0 0 0-7 7c0 2.3 1.1 4.4 2.8 5.7L7 21l5-2 5 2-0.8-5.3A7 7 0 0 0 19 10a7 7 0 0 0-7-7Z" />
                  <path d="M12 7v3" />
                  <path d="M12 13h.01" />
                </svg>
              </button>

            </div>

          </section>

          {/* =================================================
              Recent Applications
          ================================================== */}
          <section className="mt-[17px] rounded-[9px] border border-[#e1e5eb] bg-white p-[15px] shadow-[0_3px_12px_rgba(39,57,82,0.04)]">

            <div className="mb-[10px] flex items-center justify-between">

              <h2 className="text-[13px] font-bold text-[#263447]">
                طلباتك الأخيرة
              </h2>

              <button
                type="button"
                onClick={() => navigate("/my-applications")}
                className="text-[9px] text-[#55728d] hover:text-[#145da6]"
              >
                عرض الكل
              </button>

            </div>

            {/* Table */}
            <div className="overflow-x-auto">

              <table className="w-full min-w-[570px] text-right text-[8px]">

                <thead>
                  <tr className="border-b border-[#e5e8ed] text-[#737d89]">
                    <th className="px-[8px] py-[7px] font-semibold">
                      المسمى الوظيفي
                    </th>

                    <th className="px-[8px] py-[7px] font-semibold">
                      الشركة
                    </th>

                    <th className="px-[8px] py-[7px] font-semibold">
                      التاريخ
                    </th>

                    <th className="px-[8px] py-[7px] font-semibold">
                      الحالة
                    </th>
                  </tr>
                </thead>

                <tbody>

                  <tr className="border-b border-[#eef0f3]">
                    <td className="px-[8px] py-[9px] font-semibold text-[#465361]">
                      Full Stack Developer
                    </td>

                    <td className="px-[8px] py-[9px] text-[#65717e]">
                      Innovate Solutions
                    </td>

                    <td className="px-[8px] py-[9px] text-[#65717e]">
                      12 أكتوبر 2023
                    </td>

                    <td className="px-[8px] py-[9px]">
                      <span className="rounded-full bg-[#f8e8d2] px-[8px] py-[3px] text-[7px] font-bold text-[#a06a22]">
                        قيد المراجعة
                      </span>
                    </td>
                  </tr>

                  <tr>
                    <td className="px-[8px] py-[9px] font-semibold text-[#465361]">
                      Product Manager
                    </td>

                    <td className="px-[8px] py-[9px] text-[#65717e]">
                      Future Horizons
                    </td>

                    <td className="px-[8px] py-[9px] text-[#65717e]">
                      05 أكتوبر 2023
                    </td>

                    <td className="px-[8px] py-[9px]">
                      <span className="rounded-full bg-[#e7eef8] px-[8px] py-[3px] text-[7px] font-bold text-[#5c7190]">
                        تم التقديم
                      </span>
                    </td>
                  </tr>

                </tbody>
              </table>

            </div>
          </section>

        </main>
      </div>
    </div>
  );
}

export default JobSeekerDashboard;