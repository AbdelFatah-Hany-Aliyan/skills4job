
import jobSeeker1 from '../assets/jobseeker1.jpg'
import jobSeeker2 from '../assets/jobseeker2.jpg'
import employerGate from '../assets/employerGate.jpg'

import JobSeekerCard from '../components/jobSeekerCard'
import ManagmentCard from '../components/managmentCard'


function HomeEmployer (){
    return(
        <>
            <div className="flex py-26 mx-20 px-13.75 bg-[#F9F9FF]" dir="rtl">
                <div className="flex flex-col h-fit gap-4 w-122 mx-12 bg-white px-8 py-5 rounded shadow-xl"  dir="rtl">
                    <div className="flex items-center justify-between rtl border-b-2 border-[#C2C6D6] pb-4"  dir="rtl">
                        <h1 className=""  dir="rtl">أول المتقدمين</h1>
                        <img width={20} height={20} src="" alt="" className="bg-[#D9E2FF]"/>
                    </div>
                    <JobSeekerCard image={jobSeeker1} name={'سارة أحمد'} job={'مطور واجهات أمامية'} presentage={'95'}/>
                    <JobSeekerCard image={jobSeeker2} name={'محمد خالد'} job={'عالم بيانات'} presentage={'85'}/>
                </div>

                <div className='py-1 h-fit w-147 flex flex-col gap-7 pr-7'>
                    <p className='font-bold text-5xl h-24 flex flex-col'>
                        ابنِ فريق أحلامك
                        <span className='text-[#0051B6]'>
                            بسلاسة
                        </span>
                    </p>
                    <p className='w-138.75 h-13'>
                        احصل على كل الأدوات التي تحتاجها لتوظيف أفضل الكفاءات. منصة متكاملة مدعومة بالذكاء
                        الاصطناعي لتبسيط عملية التوظيف واختيار المرشحين الأنسب لشركتك.
                    </p>
                    <div className='flex gap-4 items-end justify-end '>
                        <div className='w-[206.11px] h-15.5 rounded-xl border text-[#0051B6] border-[#0051B6] bg-white flex items-center justify-center'>
                            احجز عرضاً توضيحياً
                        </div>
                        <div className='w-[206.11px] h-15.5 rounded-xl text-white bg-[#0051B6] flex items-center justify-center'>
                            ابدأ التوظيف الآن
                        </div>
                    </div>
                </div>
            </div>

            <div className='flex py-12.25 mx-20'>
                <div className=' border-gray-200 flex flex-col gap-3 w-75 h-20  font-bold  items-center '>
                    <p className='text-[#0051B6] font-bold text-[40px]'>
                        3 أيام
                    </p>
                    <p className='text-sm text-[#424754#424754]'>متوسط وقت التوظيف</p>
                </div>
                <div className='border-l border-gray-200 flex flex-col gap-3 w-75 h-20   items-center '>
                    <p className='text-[#0051B6] font-bold text-[40px]'>
                        85%
                    </p>
                    <p className='text-sm text-[#424754#424754]'>نسبة نجاح التوظيف</p>
                </div>
                <div className='border-l border-gray-200 flex flex-col gap-3 w-75 h-20   items-center '>
                    <p className='text-[#0051B6] font-bold text-[40px]'>
                        +500
                    </p>
                    <p className='text-sm text-[#424754#424754]'>شركة تثق بنا</p>
                </div>
                <div className='border-l border-gray-200 flex flex-col gap-3 w-75 h-20  items-center '>
                    <p className='text-[#0051B6] font-bold  text-[40px]'>
                        +10,000
                    </p>
                    <p className='text-sm text-[#424754#424754]'>مرشح مؤهل</p>
                </div>
            </div>

            <div className="flex items-center h-fit py-26 mx-20 px-13.75 bg-[#F9F9FF]" dir="rtl">
                
                <div className='h-81.25 w-xl py-40 flex flex-col justify-center gap-7 pl-7'>

                    <div className='w-[159.5166px] h-[36.19px] p-3 rounded-full text-[#0051B6] bg-[#E1E8FF] text-sm flex items-center justify-center'>
                        بوابة أصحاب العمل
                    </div>
                    <p className='font-bold text-4xl h-24 flex flex-col'>
                        أدوات احترافية لإدارة
                        <span className='text-[#0051B6]'>
                            عمليات التوظيف

                        </span>
                    </p>
                    <p className='w-138.75 h-13'>
                        منصة Skill4Job توفر لك الأدوات اللازمة لإدارة إعلانات الوظائف وتنظيم طلبات المتقدمين
                        بكل سهولة وفعالية.
                    </p>
                </div>

                <img
                    src={employerGate}
                    alt=''
                    width={576}
                    height={550}
                    className='w-xl h-125 rounded-xl drop-shadow-xl shadow-black blur-[0.5px]'
                />
            </div>

            <div className="flex flex-col gap-12 items-center justify-center h-fit py-11.25 my-3 mx-20 px-20 bg-[#F1F3FF]" dir="rtl">

                <div className='flex flex-col items-center gap-6'>
                    <p className='text-3xl font-bold text-[#121B2E]'>إدارة شاملة لعملية التوظيف</p>
                    <p className='text-sm'>كل ما تحتاجه لتنظيم طلبات التوظيف والتواصل مع المرشحين في مكان واحد.</p>
                </div>
                <div className='flex gap-6 px-10 w-298'>
                    <ManagmentCard manageTitle={'نشر الوظائف'} manageDescription={'قم بإنشاء ونشر إعلانات الوظائف الخاصة بك والوصول إلى آلاف الباحثين عن عمل.'}/>
                    <ManagmentCard manageTitle={'إدارة المتقدمين'} manageDescription={'تتبع حالة المتقدمين، فرز السير الذاتية، وجدولةالمقابلات بسهولة تامة.'}/>
                    <ManagmentCard manageTitle={'ملف الشركة'} manageDescription={'ابنِ علامتك التجارية كصاحب عمل من خلال صفحة تعريفية متكاملة لشركتك.'}/>
                </div>
            </div>
        </>
    )
}

export default HomeEmployer