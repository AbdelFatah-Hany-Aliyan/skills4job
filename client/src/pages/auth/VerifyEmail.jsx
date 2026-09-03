import { useState } from "react";
import { useNavigate } from "react-router-dom";

function VerifyEmail() {
  const navigate = useNavigate();

  const [code, setCode] = useState(["", "", "", "", "", ""]);

  const handleCodeChange = (value, index) => {
    if (!/^\d?$/.test(value)) return;

    const newCode = [...code];
    newCode[index] = value;
    setCode(newCode);

    // الانتقال تلقائياً للخانة التالية
    if (value && index < 5) {
      document.getElementById(`verify-code-${index + 1}`)?.focus();
    }
  };

  const handleKeyDown = (e, index) => {
    // الرجوع للخانة السابقة عند الحذف
    if (e.key === "Backspace" && !code[index] && index > 0) {
      document.getElementById(`verify-code-${index - 1}`)?.focus();
    }
  };

  const handleVerify = () => {
    const verificationCode = code.join("");

    console.log("رمز التحقق:", verificationCode);

    // لاحقاً نحدد الواجهة التي سينتقل إليها المستخدم
    // بعد نجاح التحقق
  };

  const handleResendCode = () => {
    console.log("إعادة إرسال رمز التحقق");
  };

  return (
    <div
      dir="rtl"
      className="flex min-h-screen items-center justify-center bg-[#f8f9fc] px-5 py-10 font-sans text-[#263447]"
    >
      <main className="w-full max-w-[1310px] bg-white px-5 py-16 md:px-10 md:py-20">
        <div className="mx-auto flex w-full max-w-[410px] flex-col items-center">
          {/* الشعار */}
          <div className="flex items-center gap-2 text-[#174f8d]">
            <span className="text-[25px] font-bold">Skill4Job</span>

            <svg
              className="h-[29px] w-[29px]"
              viewBox="0 0 24 24"
              fill="currentColor"
            >
              <path d="M9 3a2 2 0 0 0-2 2v2H5a2 2 0 0 0-2 2v10a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-2V5a2 2 0 0 0-2-2H9Zm0 4V5h6v2H9Z" />
            </svg>
          </div>

          {/* أيقونة التحقق */}
          <div className="mt-14 flex h-[68px] w-[68px] items-center justify-center rounded-full bg-[#edf3fc] text-[#245b98]">
            <svg
              className="h-[31px] w-[31px]"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
            >
              <rect x="3" y="5" width="18" height="14" rx="2" />
              <path d="m3 7 9 6 9-6" />
              <path d="m14 16 2 2 4-4" />
            </svg>
          </div>

          {/* العنوان */}
          <h1 className="mt-5 text-center text-[29px] font-bold text-[#1d2b3c]">
            التحقق من البريد الإلكتروني
          </h1>

          {/* الوصف */}
          <p className="mt-4 text-center text-[14px] leading-6 text-[#66717e]">
            لقد أرسلنا رمز تحقق مكون من 6 أرقام إلى بريدك الإلكتروني.
            <br />
            أدخله أدناه لإكمال عملية التسجيل.
          </p>

          {/* رسالة الخطأ */}
          <div className="mt-12 flex w-full items-center justify-between rounded-[10px] border border-[#efc7c4] bg-[#fffafa] px-5 py-4 text-[#b64c47]">
            <div className="flex items-center gap-2">
              <svg
                className="h-[20px] w-[20px]"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
              >
                <circle cx="12" cy="12" r="9" />
                <path d="M12 8v5" />
                <path d="M12 16h.01" />
              </svg>

              <span className="text-[13px] font-medium">
                البريد الإلكتروني أو الرمز غير صحيح، يرجى المحاولة مرة أخرى.
              </span>
            </div>
          </div>

          {/* خانات رمز التحقق */}
          <div
            dir="ltr"
            className="mt-8 flex w-full justify-center gap-3"
          >
            {code.map((digit, index) => (
              <input
                key={index}
                id={`verify-code-${index}`}
                type="text"
                inputMode="numeric"
                maxLength="1"
                value={digit}
                onChange={(e) =>
                  handleCodeChange(e.target.value, index)
                }
                onKeyDown={(e) => handleKeyDown(e, index)}
                className={`h-[61px] w-[61px] rounded-[14px] border bg-white text-center text-[21px] font-semibold text-[#263447] outline-none transition ${
                  index < 3 && digit
                    ? "border-[#d98782]"
                    : "border-[#d3d8df]"
                } focus:border-[#2465ad] focus:ring-2 focus:ring-[#2465ad]/10`}
              />
            ))}
          </div>

          {/* زر التحقق */}
          <button
            type="button"
            onClick={handleVerify}
            className="mt-6 flex h-[53px] w-full items-center justify-center gap-3 rounded-[12px] bg-[#215b9f] text-[16px] font-semibold text-white shadow-[0_5px_12px_rgba(33,91,159,0.22)] transition hover:bg-[#174b86]"
          >
            <span>تحقق</span>

            <svg
              className="h-[20px] w-[20px]"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
            >
              <path d="M5 12h14" />
              <path d="m13 6 6 6-6 6" />
            </svg>
          </button>

          {/* إعادة إرسال الرمز */}
          <p className="mt-11 text-center text-[14px] text-[#66717e]">
            لم تستلم الرمز؟
          </p>

          <button
            type="button"
            onClick={handleResendCode}
            className="mt-2 text-[14px] font-semibold text-[#285d99] transition hover:text-[#174b86]"
          >
            ↻ إعادة إرسال الرمز
          </button>

          {/* العودة للبريد الإلكتروني */}
          <button
            type="button"
            onClick={() => navigate("/forgot-password")}
            className="mt-5 flex items-center gap-2 text-[14px] font-semibold text-[#285d99] transition hover:text-[#174b86]"
          >
            <span>→</span>
            <span>العودة للبريد الإلكتروني</span>
          </button>
        </div>
      </main>
    </div>
  );
}

export default VerifyEmail;