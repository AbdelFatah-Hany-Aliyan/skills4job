import { useNavigate } from "react-router-dom";
import Header from "../../Header";
import Footer from "../../components/Footer";

function JobSeekerWelcome() {
  const navigate = useNavigate();

  return (
    <div
      dir="rtl"
      className="min-h-screen bg-[#f7f8fc] font-sans text-[#263447]"
    >
      {/* Header */}
      <Header />

      {/* المحتوى الرئيسي */}
      <main className="px-5 py-10 md:px-10 md:py-11">
        <section className="mx-auto flex min-h-[542px] max-w-[880px] overflow-hidden rounded-[16px] bg-white shadow-[0_8px_25px_rgba(35,55,80,0.12)]">

          {/* قسم الترحيب - اليمين */}
          <div className="flex w-full flex-col justify-center bg-white px-8 py-10 md:w-1/2 md:px-[45px]">
            <div className="mx-auto w-full max-w-[390px] text-center">

              {/* أيقونة النجاح */}
              <div className="mx-auto flex h-[64px] w-[64px] items-center justify-center rounded-full bg-[#e7f0ff]">
                <div className="flex h-[42px] w-[42px] items-center justify-center rounded-full bg-[#1265b8]">
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="white"
                    strokeWidth="2.5"
                    className="h-5 w-5"
                  >
                    <path d="M5 12.5 9.5 17 19 7.5" />
                  </svg>
                </div>
              </div>

              {/* العنوان */}
              <h1 className="mt-6 text-[26px] font-bold leading-[1.35] text-[#174f88] md:text-[29px]">
                مرحباً بك في
                <br />
                Skill4Job
              </h1>

              {/* الوصف */}
              <p className="mx-auto mt-5 max-w-[350px] text-[13px] leading-[1.9] text-[#66717e]">
                تهانينا! لقد تم تسجيل دخولك بنجاح. أنت الآن جاهز للبدء في
                بناء ملفك المهني، اكتشاف الفرص المناسبة لك، والتواصل مع أفضل
                الشركات.
              </p>

              {/* زر إكمال الملف الشخصي */}
              <button
                type="button"
                onClick={() => navigate("/profile")}
                className="mt-7 h-[50px] w-full rounded-[8px] bg-gradient-to-l from-[#2867b8] to-[#f39a19] text-[14px] font-semibold text-white shadow-[0_5px_12px_rgba(39,102,181,0.20)] transition hover:opacity-95"
              >
                البدء في بناء ملف شخصي
                <span className="mr-2">✦</span>
              </button>

              {/* النص أسفل الزر */}
              <p className="mt-3 text-[11px] text-[#7d8793]">
                يمكنك تخطي هذه الخطوة الآن
              </p>
            </div>
          </div>

          {/* قسم الصورة - اليسار */}
          <div className="relative hidden w-1/2 overflow-hidden md:block">

            {/* الصورة */}
            <img
              src="/images/job-seeker-welcome.jpg"
              alt="باحث عن عمل"
              className="absolute inset-0 h-full w-full object-cover"
            />

            {/* طبقة خفيفة */}
            <div className="absolute inset-0 bg-[#dce7f5]/10" />
          </div>
        </section>
      </main>

      {/* Footer */}
      <Footer />
    </div>
  );
}

export default JobSeekerWelcome;