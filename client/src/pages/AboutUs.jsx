
import aboutUs from '../assets/aboutUsFuture.jpg'
import StoryCard from '../components/storyCard'
import jobSeeker1 from '../assets/jobseeker1.jpg'
import jobSeeker2 from '../assets/jobseeker2.jpg'
import employerGate from '../assets/employerGate.jpg'

function AboutUs (){
    return(
        <div className="flex flex-col gap-20 h-fit py-26 mx-20 bg-[#F9F9FF]" dir="rtl">
            
            <div className='flex items-center px-13.75'>
                <div className='h-81.25 w-xl py-40 flex flex-col justify-center gap-7 pl-7'>

                    <div className='w-[159.5166px] h-[36.19px]text-sm text-[#A95A00] '>
                        رؤيتنا للمستقبل
                    </div>
                    <p className='font-bold text-4xl h-24 flex flex-col'>
                            نحن نبني الجسر الذكي بين
                        <div className='flex gap-2'>
                            <span className='text-[#0051B6]'>
    المهارات
                        </span>
                            <span>
                                والفرص الوظيفية.
                            </span>
                        </div>
                    </p>
                    <p className='w-138.75 h-13'>

                        في Skill4Job، نؤمن بأن كل موهبة تستحق فرصة للتألق. باستخدام أحدث تقنيات الذكاء
    الاصطناعي، نقوم بتحليل المهارات بدقة وربط الكفاءات بأفضل بيئات العمل، مما يختصر
    الجهد والوقت على الباحثين عن عمل والشركات على حد سواء.

                    </p>
                </div>

                <div>
                    <img
                        src={aboutUs}
                        alt=''
                        className='w-148 h-100 rounded-xl drop-shadow-xl shadow-black blur-[0.5px]'
                    />
                </div>
            </div>

            <div className='flex gap-5 px-5 py-15 bg-white rounded-2xl'>
                <div className='bg-[#F1F3FF] rounded-2xl w-full h-65.25 flex flex-col gap-4 justify-center px-6'>
                    <div className='h-10 w-10 bg-[#FFDCC4] rounded-full'>
                        <img src='d' alt=''/>
                    </div>
                    <p className='text-2xl font-bold'>رؤيتنا</p>
                    <p className='text-sm font-normal'>أن نكون المنصة الرائدة عالمياً في تمكين المهنيين من خلال التكنولوجيا المتقدمة،
وخلق نظام بيئي توظيفي يتسم بالشفافية، العدالة، والتوجيه الذكي المستمر.</p>
                </div>
                <div className='bg-[#F1F3FF] rounded-2xl w-full h-65.25 flex flex-col gap-4 justify-center px-6'>
                    <div className='h-10 w-10 bg-[#FFDCC4] rounded-full'>
                        <img src='d' alt=''/>
                    </div>
                    <p className='text-2xl font-bold'>رسالتنا</p>
                    <p className='text-sm font-normal'>توفير أدوات تقييم ذكية وتحليلات دقيقة تساعد الأفراد على اكتشاف إمكانياتهم
الحقيقية، وتدعم الشركات في استقطاب المواهب التي تتناسب تماماً مع ثقافتها
وأهدافها.</p>
                </div>
            </div>

            <div className='flex gap-5 px-5 py-7 bg-[#FFF3E0] border border-dotted border-[#FF8A00] rounded-2xl mx-5'>



                <div className='flex flex-col gap-6 w-1/2'>
                    <div className='flex flex-col gap-3'>
                        <div className='flex gap-2'>
                            <img/>
                            <p className='text-sm text-[#A95A00] font-bold'>ميزة الذكاء الاصطناعي</p>
                        </div>
                        <p className='text-3xl font-bold text-[#2F1500]'>
                            توظيف يعتمد على البيانات، لا التخمين
                        </p>
                    </div>
                    <p className='text-sm font-normal text-[#6F3900]'>
                        نحن لا نكتفي بمطابقة الكلمات المفتاحية. محرك الذكاء الاصطناعي الخاص بنا يوفر
"تحليلات قابلة للتفسير" (Explainable AI) ونسب توافق دقيقة بناءً على المهارات
الفنية، الناعمة، والمسار المهني، مما يضمن قرارات توظيف ناجحة ومستدامة.
                    </p>
                    <div className='flex flex-col gap-4'>
                        <div className='flex gap-4'>
                            <img/>
                            <p className='text-sm font-normal text-[#6F3900]'>تحليل معمق للمهارات واكتشاف الفجوات.</p>
                        </div>
                        <div className='flex gap-4'>
                            <img/>
                            <p className='text-sm font-normal text-[#6F3900]'>توصيات مخصصة للتطوير المهني.</p>
                        </div>
                        <div className='flex gap-4'>
                            <img/>
                            <p className='text-sm font-normal text-[#6F3900]'>مؤشر توافق ثقافي ومهني مع الشركات.</p>
                        </div>
                    </div>
                </div>


                <div className="flex flex-col h-fit gap-4 w-1/2 mx-12  px-8 py-15 "  dir="rtl">
                    <div className="flex flex-col p-3 rounded-xl gap-3 w-fit bg-white shadow-[#0F172A1F] drop-shadow-lg"  dir="rtl">
                        <div className='flex justify-between'>
                            <p>نسبة التوافق</p>
                            <p>92%</p>
                        </div>
                        <div className='w-83.5 h-3 bg-[#E9EDFF] rounded-full'>
                            <div className='w-76.75 h-3 bg-[#854600] rounded-full'></div>
                        </div>
                        <div className='flex justify-between'>
                            <p>المهارات التقنية</p>
                            <p>ممتاز</p>
                        </div>
                        <div className='flex justify-between'>
                            <p>الخبرة السابقة</p>
                            <p>جيد جداً</p>
                        </div>
                        <div className='flex justify-between'>
                            <p>التوافق الثقافي</p>
                            <p>استثنائي</p>
                        </div>
                    </div>

                </div>
            </div>

            <div className='flex flex-col items-center gap-8'>
                <div className='flex flex-col items-center gap-3'>
                    <p className='text-2xl font-bold text-[#121B2E]'>قصص نجاح حقيقية</p>
                    <p className='text-sm font-normal text-[#424754]'>شاهد كيف ساعدنا المحترفين في الوصول إلى أهدافهم</p>
                </div>
                <div className='flex gap-8 px-8 w-full'>
                    <StoryCard name={'أحمد خالد'} job={'مطور برمجيات أول'} image={jobSeeker2} description={'فضل Skill4Job وتحليلاتها الدقيقة، تمكنت من إبراز مهاراتي المخفية التي كانت تتجاهلها السير الذاتية التقليدية. حصلت على عرض عمل في شركة تقنية رائدة خلال أقل من شهر.'}/>
                    <StoryCard name={''} job={''} image={''} description={''}/>
                    <StoryCard name={''} job={''} image={''} description={''}/>
                </div>
            </div>

            
            <div className='flex gap-5  bg-white rounded-2xl mx-5'>



                <div className='flex flex-col gap-6 w-1/3 py-20 px-8 bg-[#0051B6] rounded-tr-2xl rounded-br-2xl'>
                    <div className='flex flex-col gap-3 w-full text-white'>
                        
                        <p className='text-3xl font-bold'>
                            تواصل معنا
                        </p>
                        <p className='text-[#D9E2FF]'>نحن هنا للإجابة على استفساراتك ومساعدتك في
رحلتك المهنية.</p>
                    </div>
                    <div className='flex flex-col gap-4'>
                        <div className='flex gap-4'>
                            <img/>
                            <div className='flex flex-col gap-1 text-white text-xs'>
                                <p className=''>البريد الإلكتروني</p>
                                <p className=''>support@skill4job.com</p>
                            </div>
                        </div>
                        <div className='flex gap-4'>
                            <img/>
                            <div className='flex flex-col gap-1 text-white text-xs'>
                                <p className=''>رقم الهاتف</p>
                                <p className=''>+966 50 123 4567</p>
                            </div>
                        </div>
                        <div className='flex gap-4'>
                            <img/>
                            <div className='flex flex-col gap-1 text-white text-xs'>
                                <p className=''>المقر الرئيسي</p>
                                <p className=''>الرياض، المملكة العربية السعودية</p>
                            </div>
                        </div>
                    </div>
                </div>


                <form className="flex flex-col h-fit gap-4 w-2/3 p-10 py-15 "  dir="rtl">
                    <div className='flex gap-5'>
                        <div className='w-1/2 flex flex-col gap-3'>
                            <label>الاسم الكامل</label>
                            <input
                                type='text'
                                placeholder='أدخل اسمك'
                                className='border border-[#C2C6D64D] rounded-xl p-3'
                               
                            />
                        </div>
                        <div className='w-1/2 flex flex-col gap-3'>
                            <label>البريد الإلكتروني</label>
                            <input
                                type='email'
                                placeholder='email@example.com'
                                className='border border-[#C2C6D64D] rounded-xl p-3'
                                 dir='ltr'
                            />
                        </div>
                    </div>
                    <div className='w-full flex flex-col gap-3'>
                        <label>الموضوع</label>
                        <input
                            type='text'
                            placeholder='كيف يمكننا مساعدتك؟'
                            className='border border-[#C2C6D64D] rounded-xl p-3'
                            
                        />
                    </div>

                    <div className='w-full flex flex-col gap-3'>
                        <label>الرسالة</label>
                        <textarea
                            type='text'
                            placeholder='اكتب رسالتك هنا...'
                            className='border border-[#C2C6D64D] rounded-xl p-3'
                            
                        />
                    </div>

                    <div dir='ltr'>
                        <button className='bg-[#0051B6] text-white px-6 py-4 rounded-lg'>
                            إرسال الرسالة
                        </button>
                    </div>
                </form>
            </div>
        </div>
    )

}

export default AboutUs