import { useNavigate } from "react-router-dom";
import Header from"../../components/Header";

import Footer from "../../components/Footer";

function Welcome() {
  const navigate = useNavigate();

  return (
    <div
      dir="rtl"
      className="min-h-screen bg-[#f8f9fc] font-sans text-[#263447]"
    >
      <Header />

      {/* المحتوى الرئيسي */}
      <main className="px-5 py-8 md:px-10 md:py-10">
        <section className="mx-auto flex min-h-[390px] max-w-[1000px] overflow-hidden rounded-[12px] bg-white shadow-[0_6px_22px_rgba(35,55,80,0.10)]">
          
          {/* النص - الجهة اليسرى */}
          <div className="flex w-1/2 flex-col items-center justify-center bg-white px-8 text-center md:px-12">
            
            {/* أيقونة النجاح */}
            <div className="mb-5 flex h-[54px] w-[54px] items-center justify-center rounded-full bg-[#e3efff]">
              <div className="flex h-[32px] w-[32px] items-center justify-center rounded-full bg-[#1769c2]">
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="white"
                  strokeWidth="3"
                  className="h-[17px] w-[17px]"
                >
                  <path d="m5 12 4 4L19 6" />
                </svg>
              </div>
            </div>

            {/* العنوان */}
            <h1 className="text-[22px] font-bold leading-[1.5] text-[#183c68] md:text-[24px]">
              مرحباً بك في{" "}
              <span className="text-[#1769c2]">Skill4Job</span> للأعمال
            </h1>

            {/* الوصف */}
            <p className="mt-4 max-w-[430px] text-[12px] leading-[2] text-[#66717e] md:text-[13px]">
              تهانينا! لقد تم تفعيل حساب صاحب العمل الخاص بك بنجاح.
              <br />
              أنت الآن جاهز للبدء في اكتشاف أفضل الكفاءات وبناء فريق عملك
              <br />
              معنا على منصتنا الذكية.
            </p>

            {/* الزر */}
            <button
              type="button"
              onClick={() => navigate("/company-info")}
              className="mt-6 flex h-[45px] w-[260px] items-center justify-center gap-2 rounded-[7px] bg-gradient-to-r from-[#f59e0b] to-[#1769c2] text-[13px] font-semibold text-white shadow-[0_5px_12px_rgba(23,105,194,0.20)] transition hover:opacity-95"
            >
              <span>البدء في إكمال ملف الشركة</span>

              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                className="h-4 w-4"
              >
                <path d="M12 5v14" />
                <path d="m19 12-7 7-7-7" />
              </svg>
            </button>

            {/* النص السفلي */}
            <p className="mt-3 text-[10px] text-[#8a929d]">
              يستغرق الأمر بضع دقائق فقط
            </p>
          </div>

          {/* الصورة - الجهة اليمنى */}
          <div className="relative w-1/2 overflow-hidden bg-[#eaf1fb]">
            <img
              src="/images/login-image.jpg"
              alt="Skill4Job"
              className="absolute inset-0 h-full w-full object-cover"
            />

            <div className="absolute inset-0 bg-[#dce9fa]/20" />
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}

export default Welcome;