import { useNavigate } from "react-router-dom";

function JobSeekerJobs() {
  const navigate = useNavigate();

  const jobs = [
    {
      id: 1,
      title: "مطور برمجيات Full Stack",
      company: "TechCorp Inc.",
      location: "غزة، فلسطين",
      type: "دوام كامل",
      match: "87%",
      skills: ["React", "Node.js", "SQL", "TypeScript"],
      description:
        "نبحث عن مطور برمجيات Full Stack للانضمام إلى فريقنا وتطوير حلول تقنية مبتكرة.",
    },
    {
      id: 2,
      title: "مصمم واجهات المستخدم (UI/UX)",
      company: "شركة إبداع الرقمية",
      location: "رام الله، فلسطين",
      type: "دوام جزئي",
      match: "65%",
      skills: ["Figma", "Adobe XD", "Prototyping"],
      description:
        "نبحث عن مصمم واجهات مستخدم مبدع لتصميم تجارب رقمية سهلة وجذابة.",
    },
    {
      id: 3,
      title: "مطور برمجيات",
      company: "شركة التقنية الحديثة",
      location: "الضفة الغربية",
      type: "دوام كامل",
      match: "82%",
      skills: ["JavaScript", "React", "Git"],
      description:
        "انضم إلى فريقنا التقني وساهم في تطوير منتجات رقمية حديثة.",
    },
  ];

  return (
    <div
      dir="rtl"
      className="min-h-screen bg-[#f7f8fc] font-sans text-[#263447]"
    >
      <div className="flex min-h-screen">

        {/* ================= Sidebar ================= */}
        <aside className="hidden w-[230px] shrink-0 border-l border-[#d9dfeb] bg-[#f8f8fd] lg:flex lg:flex-col">

          {/* Logo */}
          <div className="border-b border-[#e0e5ee] px-[22px] py-[14px]">
            <div className="text-right">
              <h2 className="text-[15px] font-bold text-[#195a9e]">
                Skill4Job
              </h2>

              <p className="mt-[2px] text-[8px] text-[#6f7885]">
                منصة التوظيف الذكية
              </p>
            </div>
          </div>

          {/* Navigation */}
          <nav className="mt-[16px] px-[12px]">

            {/* Dashboard */}
            <button
              type="button"
              onClick={() => navigate("/job-seeker-dashboard")}
              className="flex h-[37px] w-full items-center justify-between rounded-[6px] px-[13px] text-[10px] font-medium text-[#566273] transition hover:bg-[#edf2f8]"
            >
              <span>لوحة التحكم</span>

              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                className="h-[16px] w-[16px]"
              >
                <rect x="3" y="3" width="7" height="7" />
                <rect x="14" y="3" width="7" height="7" />
                <rect x="3" y="14" width="7" height="7" />
                <rect x="14" y="14" width="7" height="7" />
              </svg>
            </button>

            {/* Jobs - Active */}
            <button
              type="button"
              onClick={() => navigate("/job-seeker-jobs")}
              className="mt-[5px] flex h-[37px] w-full items-center justify-between rounded-[6px] bg-[#dceaff] px-[13px] text-[10px] font-bold text-[#155ca5]"
            >
              <span>الوظائف</span>

              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                className="h-[16px] w-[16px]"
              >
                <rect x="3" y="7" width="18" height="13" rx="2" />
                <path d="M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />
                <path d="M3 12h18" />
              </svg>
            </button>

            {/* Resume Analysis */}
            <button
              type="button"
              onClick={() => navigate("/resume-analysis-package")}
              className="mt-[5px] flex h-[37px] w-full items-center justify-between rounded-[6px] px-[13px] text-[10px] font-medium text-[#566273] transition hover:bg-[#edf2f8]"
            >
              <span>تحليل السيرة الذاتية</span>

              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                className="h-[16px] w-[16px]"
              >
                <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8Z" />
                <path d="M14 2v6h6" />
                <path d="M8 13h8M8 17h6" />
              </svg>
            </button>

            {/* Applications */}
            <button
              type="button"
              onClick={() => navigate("/job-seeker-applications")}
              className="mt-[5px] flex h-[37px] w-full items-center justify-between rounded-[6px] px-[13px] text-[10px] font-medium text-[#566273] transition hover:bg-[#edf2f8]"
            >
              <span>طلباتي</span>

              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                className="h-[16px] w-[16px]"
              >
                <path d="M7 3h10v18H7z" />
                <path d="M9 7h6M9 11h6M9 15h4" />
              </svg>
            </button>

            {/* Messages */}
            <button
              type="button"
              onClick={() => navigate("/job-seeker-messages")}
              className="mt-[5px] flex h-[37px] w-full items-center justify-between rounded-[6px] px-[13px] text-[10px] font-medium text-[#566273] transition hover:bg-[#edf2f8]"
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
                <path d="m3 7 9 6 9-6" />
              </svg>
            </button>

            {/* Profile */}
            <button
              type="button"
              onClick={() => navigate("/job-seeker-profile")}
              className="mt-[5px] flex h-[37px] w-full items-center justify-between rounded-[6px] px-[13px] text-[10px] font-medium text-[#566273] transition hover:bg-[#edf2f8]"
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
                <path d="M5 20c.7-3.2 3-5 7-5s6.3 1.8 7 5" />
              </svg>
            </button>

            {/* Settings */}
            <button
              type="button"
              onClick={() => navigate("/job-seeker-settings")}
              className="mt-[5px] flex h-[37px] w-full items-center justify-between rounded-[6px] px-[13px] text-[10px] font-medium text-[#566273] transition hover:bg-[#edf2f8]"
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
                <path d="M19.4 15a1.7 1.7 0 0 0 .3 1.9l.1.1-2 2-.1-.1a1.7 1.7 0 0 0-1.9-.3 1.7 1.7 0 0 0-1 1.5v.2h-2.8v-.2a1.7 1.7 0 0 0-1-1.5 1.7 1.7 0 0 0-1.9.3l-.1.1-2-2 .1-.1a1.7 1.7 0 0 0 .3-1.9 1.7 1.7 0 0 0-1.5-1H5.7v-2.8h.2a1.7 1.7 0 0 0 1.5-1 1.7 1.7 0 0 0-.3-1.9L7 8.2l2-2 .1.1a1.7 1.7 0 0 0 1.9.3 1.7 1.7 0 0 0 1 1.5 1.7 1.5 0 0 0 1.9-.3l.1-.1 2 2-.1.1a1.7 1.7 0 0 0-.3 1.9 1.7 1.7 0 0 0-1.5 1h.2V14h-.2a1.7 1.7 0 0 0-1.5 1Z" />
              </svg>
            </button>

          </nav>

          {/* Bottom */}
          <div className="mt-auto border-t border-[#e0e5ee] px-[12px] py-[15px]">

            <button
              type="button"
              className="h-[35px] w-full rounded-[6px] bg-[#b66b00] text-[10px] font-bold text-white"
            >
              ترقية الباقة
            </button>

            <button
              type="button"
              onClick={() => navigate("/signin")}
              className="mt-[8px] flex w-full items-center justify-center gap-2 text-[9px] text-[#9a4b4b]"
            >
              تسجيل الخروج

              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                className="h-[13px] w-[13px]"
              >
                <path d="M10 17l5-5-5-5" />
                <path d="M15 12H3" />
              </svg>
            </button>

          </div>
        </aside>

        {/* ================= Main ================= */}
        <main className="flex-1 px-[22px] py-[20px] lg:px-[40px]">

          <div className="mx-auto max-w-[930px]">

            {/* Header */}
            <div className="mb-[18px] flex items-center justify-between">

              <div>
                <h1 className="text-[20px] font-bold text-[#263447]">
                  البحث عن الوظائف
                </h1>

                <p className="mt-[5px] text-[10px] text-[#7a8490]">
                  ابحث عن الوظيفة المناسبة لك وتقدم للفرص التي تناسب مهاراتك.
                </p>
              </div>

            </div>

            {/* ================= Search ================= */}
            <section className="rounded-[9px] border border-[#e1e5eb] bg-white p-[14px] shadow-[0_3px_12px_rgba(35,54,80,0.06)]">

              <div className="flex flex-col gap-[8px] lg:flex-row">

                <div className="relative flex-1">

                  <input
                    type="text"
                    placeholder="ابحث عن المسمى الوظيفي، المهارات، أو الشركة..."
                    className="h-[36px] w-full rounded-[5px] border border-[#d8dee7] bg-white px-[12px] pr-[32px] text-[10px] text-[#4c5968] outline-none placeholder:text-[#9ba3ae] focus:border-[#2865ab]"
                  />

                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="#8994a2"
                    strokeWidth="2"
                    className="absolute right-[9px] top-1/2 h-[14px] w-[14px] -translate-y-1/2"
                  >
                    <circle cx="11" cy="11" r="7" />
                    <path d="m20 20-4-4" />
                  </svg>

                </div>

                <button
                  type="button"
                  className="h-[36px] rounded-[5px] bg-[#0969bd] px-[24px] text-[10px] font-bold text-white transition hover:bg-[#075ca7]"
                >
                  بحث
                </button>

              </div>

              {/* Filters */}
              <div className="mt-[9px] grid grid-cols-2 gap-[7px] lg:grid-cols-4">

                <select className="h-[31px] rounded-[5px] border border-[#d8dee7] bg-white px-[8px] text-[9px] text-[#66717f] outline-none">
                  <option>المجال</option>
                  <option>البرمجة</option>
                  <option>التصميم</option>
                  <option>التسويق</option>
                </select>

                <select className="h-[31px] rounded-[5px] border border-[#d8dee7] bg-white px-[8px] text-[9px] text-[#66717f] outline-none">
                  <option>الموقع</option>
                  <option>غزة</option>
                  <option>رام الله</option>
                  <option>الضفة الغربية</option>
                </select>

                <select className="h-[31px] rounded-[5px] border border-[#d8dee7] bg-white px-[8px] text-[9px] text-[#66717f] outline-none">
                  <option>مستوى الخبرة</option>
                  <option>مبتدئ</option>
                  <option>متوسط</option>
                  <option>خبير</option>
                </select>

                <select className="h-[31px] rounded-[5px] border border-[#d8dee7] bg-white px-[8px] text-[9px] text-[#66717f] outline-none">
                  <option>نوع الوظيفة</option>
                  <option>دوام كامل</option>
                  <option>دوام جزئي</option>
                  <option>عن بعد</option>
                </select>

              </div>

            </section>

            {/* ================= Results Header ================= */}
            <div className="mt-[16px] flex items-center justify-between">

              <p className="text-[9px] text-[#6e7885]">
                تم العثور على <span className="font-bold text-[#263447]">24</span> وظيفة تناسب بحثك
              </p>

              <button
                type="button"
                className="text-[9px] font-bold text-[#2865ab]"
              >
                الأقرب مناسبة
              </button>

            </div>

            {/* ================= Jobs ================= */}
            <div className="mt-[12px] grid grid-cols-1 gap-[10px] md:grid-cols-2">

              {jobs.slice(0, 2).map((job) => (
                <div
                  key={job.id}
                  className="rounded-[9px] border border-[#e1e5eb] bg-white p-[13px] shadow-[0_3px_10px_rgba(35,54,80,0.05)]"
                >

                  <div className="flex items-start justify-between gap-3">

                    <div className="flex items-start gap-2">

                      <div className="flex h-[34px] w-[34px] shrink-0 items-center justify-center rounded-[5px] bg-[#edf4fc] text-[#2462a5]">
                        <svg
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="1.7"
                          className="h-[18px] w-[18px]"
                        >
                          <rect x="4" y="4" width="16" height="16" rx="2" />
                          <path d="M8 8h8M8 12h8M8 16h5" />
                        </svg>
                      </div>

                      <div>

                        <h2 className="text-[11px] font-bold text-[#263447]">
                          {job.title}
                        </h2>

                        <p className="mt-[3px] text-[8px] text-[#6e7885]">
                          {job.company}
                        </p>

                      </div>

                    </div>

                    <div className="rounded-full bg-[#fff4d9] px-[7px] py-[4px] text-center">

                      <p className="text-[10px] font-bold text-[#c07a08]">
                        {job.match}
                      </p>

                      <p className="text-[6px] text-[#9a7b43]">
                        مناسب
                      </p>

                    </div>

                  </div>

                  <div className="mt-[8px] flex flex-wrap gap-x-[10px] gap-y-[4px] text-[7px] text-[#697585]">

                    <span>{job.location}</span>
                    <span>{job.type}</span>

                  </div>

                  <p className="mt-[9px] rounded-[4px] bg-[#f1f5fc] px-[8px] py-[7px] text-[8px] leading-5 text-[#687381]">
                    {job.description}
                  </p>

                  <div className="mt-[8px] flex flex-wrap gap-[5px]">

                    {job.skills.map((skill) => (
                      <span
                        key={skill}
                        className="rounded-full bg-[#eaf0fa] px-[7px] py-[3px] text-[7px] text-[#49637f]"
                      >
                        {skill}
                      </span>
                    ))}

                  </div>

                  <div className="mt-[10px] flex gap-[7px]">

                    <button
                      type="button"
                      onClick={() => navigate("/application-verification")}
                      className="flex-1 rounded-[5px] bg-[#0969bd] py-[7px] text-[8px] font-bold text-white transition hover:bg-[#075ca7]"
                    >
                      تقديم الطلب
                    </button>

                    <button
                      type="button"
                      className="flex-1 rounded-[5px] bg-[#e6eef9] py-[7px] text-[8px] font-bold text-[#2865ab] transition hover:bg-[#dbe7f6]"
                    >
                      عرض التفاصيل
                    </button>

                  </div>

                </div>
              ))}

            </div>

            {/* ================= Third Job ================= */}
            <div className="mt-[12px] rounded-[9px] border border-[#e1e5eb] bg-white px-[13px] py-[12px] shadow-[0_3px_10px_rgba(35,54,80,0.05)]">

              <div className="flex flex-col gap-[10px] md:flex-row md:items-center md:justify-between">

                <div className="flex items-center gap-3">

                  <div className="flex h-[34px] w-[34px] shrink-0 items-center justify-center rounded-[5px] bg-[#f0f4f8] text-[#60758a]">
                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.7"
                      className="h-[17px] w-[17px]"
                    >
                      <rect x="4" y="5" width="16" height="14" rx="2" />
                      <path d="M8 9h8M8 13h5" />
                    </svg>
                  </div>

                  <div>

                    <h2 className="text-[12px] font-bold text-[#263447]">
                      {jobs[2].title}
                    </h2>

                    <div className="mt-[4px] flex flex-wrap gap-[10px] text-[7px] text-[#697585]">
                      <span>{jobs[2].company}</span>
                      <span>{jobs[2].location}</span>
                      <span>{jobs[2].type}</span>
                    </div>

                  </div>

                </div>

                <button
                  type="button"
                  onClick={() => navigate("/application-verification")}
                  className="rounded-[5px] bg-[#0969bd] px-[22px] py-[8px] text-[8px] font-bold text-white transition hover:bg-[#075ca7]"
                >
                  التقديم على الوظيفة
                </button>

              </div>

            </div>

          </div>
        </main>

      </div>
    </div>
  );
}

export default JobSeekerJobs;