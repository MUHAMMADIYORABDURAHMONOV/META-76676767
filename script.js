/* ==========================================================================
   META IT SCHOOL — INTERACTIVE APPLICATION LOGIC (script.js)
   Features: 3-Language i18n (UZ/EN/RU), Dark/Light Theme, 24 Courses Filter/Sort,
   10 Teachers, Students, Results, 10-Question IT Quiz, 8 Blog Posts, 6 Reviews,
   8 FAQs, Demo Auth & Personal Cabinet (localStorage), Form Validations
   ========================================================================== */

$(document).ready(function () {
    // ----------------------------------------------------------------------
    // 1. TRANSLATIONS DICTIONARY (UZ, EN, RU)
    // ----------------------------------------------------------------------
    const i18n = {
        uz: {
            nav_home: "Bosh sahifa",
            nav_courses: "Kurslar",
            nav_teachers: "Ustozlar",
            nav_about: "Biz haqimizda",
            nav_students: "O‘quvchilar",
            nav_results: "Natijalar",
            nav_blog: "Blog",
            nav_contact: "Aloqa",
            btn_login: "Kirish",
            btn_register: "Ro‘yxatdan o‘tish",
            btn_cabinet: "Shaxsiy kabinet",
            hero_badge: "META IT SCHOOL — Kelajak Akademiyasi",
            hero_title: "Kelajagingizni IT bilan yarating!",
            hero_subtitle: "Zamonaviy kasblarni o‘rganing, kuchli mutaxassis bo‘ling va kelajagingizni bugundan boshlang!",
            hero_btn_courses: "Kurslarni ko‘rish",
            hero_btn_consult: "Bepul konsultatsiya",
            stat_students: "O‘quvchilar (demo)",
            stat_courses: "Amaliy kurslar",
            stat_teachers: "Tajribali ustozlar",
            stat_graduates: "Bitiruvchilar (demo)",
            stat_satisfaction: "Mamnun o‘quvchilar (demo)",
            courses_tag: "O‘quv Dasturlari",
            courses_title: "24 ta Zamonaviy IT Kurslar",
            courses_desc: "Noldan professional darajagacha amaliy loyihalar asosida o‘rganing",
            search_placeholder: "Kurs nomi yoki texnologiya bo‘yicha qidirish...",
            cat_all: "Barcha yo‘nalishlar",
            cat_web: "Web Dasturlash",
            cat_prog: "Dasturlash Tillari",
            cat_design: "Dizayn (UI/UX & Grafik)",
            cat_mobile: "Mobil Dasturlash",
            cat_ai: "Sun’iy Intellekt & Data",
            cat_sec: "Kiberxavfsizlik & Asoslar",
            sort_default: "Saralash: Standart",
            sort_asc: "Narx: Arzondan qimmatga",
            sort_desc: "Narx: Qimmatdan arzonga",
            no_courses: "So‘rovingiz bo‘yicha kurs topilmadi.",
            btn_details: "Batafsil",
            btn_enroll: "Kursga yozilish",
            btn_close: "Yopish",
            btn_submit: "Yuborish",
            about_tag: "Biz haqimizda",
            about_title: "META IT SCHOOL — Haqiqiy Amaliyot va Natija Markazi",
            about_text1: "META IT SCHOOL — zamonaviy axborot texnologiyalari sohasida malakali mutaxassislar tayyorlovchi innovatsion o‘quv akademiyasi. Biz nazariyadan ko‘ra 80% amaliyotga asoslangan ta’lim tizimini qo‘llaymiz.",
            about_goal: "Bizning maqsadimiz: Har bir o‘quvchiga global IT bozorida talab yuqori bo‘lgan kasbni o‘rgatish, kuchli portfolio shakllantirish va karyerasini boshlashga ko‘maklashish.",
            feat_1_title: "Amaliy darslar",
            feat_1_desc: "Har bir mavzu real loyihalar va kod yozish mashqlari bilan mustahkamlanadi.",
            feat_2_title: "Tajribali ustozlar",
            feat_2_desc: "IT kompaniyalarda faoliyat yurituvchi Senior va Middle darajadagi mentorlar.",
            feat_3_title: "Zamonaviy texnologiyalar",
            feat_3_desc: "Bozorda eng ko‘p ishlatiladigan freymvorklar, AI vositalar va bulutli tizimlar.",
            feat_4_title: "Ishga tayyorlash",
            feat_4_desc: "Rezyume tuzish, GitHub portfolio va texnik suhbatlarga maxsus tayyorgarlik.",
            teachers_tag: "Mentorlar Jamoasi",
            teachers_title: "Tajribali Ustozlarimiz",
            teachers_desc: "Amaliy tajribaga ega kuchli mutaxassislardan bilim oling",
            students_tag: "Muvaffaqiyat Hikoyalari",
            students_title: "O‘quvchilarimiz va Bitiruvchilar",
            students_desc: "Kurslarimizni muvaffaqiyatli tamomlab o‘z loyihalarini yaratgan o‘quvchilar",
            results_tag: "Portfolio",
            results_title: "O‘quvchilar Natijalari va Loyihalari",
            results_desc: "Akademiya o‘quvchilari tomonidan ishlab chiqilgan veb-saytlar, ilovalar va AI tizimlar",
            test_tag: "Bilimni Sinash",
            test_title: "Bepul IT Bilimlar Testi",
            test_desc: "10 ta savolga javob bering va dasturlash hamda IT bo‘yicha darajangizni aniqlang",
            quiz_prev: "Oldingi",
            quiz_next: "Keyingi",
            quiz_finish: "Natijani ko‘rish",
            quiz_completed: "Test yakunlandi!",
            quiz_correct: "To‘g‘ri javob",
            quiz_wrong: "Noto‘g‘ri javob",
            quiz_restart: "Testni qayta boshlash",
            consult_tag: "Bepul Yordam",
            consult_title: "Qaysi kursni tanlashni bilmayapsizmi?",
            consult_desc: "Ma’lumotlaringizni qoldiring — mutaxassislarimiz siz bilan bog‘lanib, maqsadingizga mos IT yo‘nalishni tanlashda bepul konsultatsiya berishadi.",
            lbl_name: "Ismingiz",
            lbl_first_name: "Ism",
            lbl_last_name: "Familiya",
            lbl_phone: "Telefon raqamingiz",
            lbl_email: "Email manzil",
            lbl_select_course: "Qiziqayotgan kurs",
            lbl_selected_course: "Tanlangan kurs",
            lbl_best_time: "Qulay vaqt",
            btn_get_consult: "Konsultatsiya olish",
            blog_tag: "Maqolalar va Yangiliklar",
            blog_title: "IT Blog va Foydali Maslahatlar",
            blog_desc: "Texnologiyalar olamidagi so‘nggi yangiliklar va dasturchilar uchun qo‘llanmalar",
            reviews_tag: "Fikrlar",
            reviews_title: "O‘quvchilarimiz Fikrlari",
            reviews_desc: "Akademiyamizda tahsil olgan o‘quvchilarning taassurotlari",
            faq_tag: "Savol-Javob",
            faq_title: "Ko‘p Beriladigan Savollar (FAQ)",
            contact_tag: "Bog‘lanish",
            contact_title: "Biz Bilan Aloqa",
            contact_demo_notice: "Eslatma: Quyidagi aloqa ma’lumotlari va manzil namuna (demo) sifatida ko‘rsatilgan.",
            contact_info_heading: "Aloqa Ma’lumotlari (Demo)",
            contact_address: "Demo manzil: IT Park ko‘chasi, 1-bino (Namuna)",
            map_title: "META IT SCHOOL — Kampus Xaritasi (Demo)",
            map_desc: "Interaktiv xarita joylashuvi uchun demo blok",
            contact_form_heading: "Xabar Yuborish",
            lbl_subject: "Mavzu",
            lbl_message: "Xabar matni",
            btn_send_message: "Xabarni yuborish",
            footer_about: "META IT SCHOOL — zamonaviy dasturlash, dizayn va sun’iy intellekt yo‘nalishlarida amaliy ta’lim beruvchi IT akademiya.",
            footer_links_title: "Foydali havolalar",
            footer_courses_title: "Ommabop kurslar",
            footer_rights: "Barcha huquqlar himoyalangan.",
            footer_demo_note: "Frontend Demo Versiya (localStorage)",
            modal_tech_title: "O‘rganiladigan texnologiyalar:",
            modal_syllabus_title: "O‘quv dasturi bosqichlari:",
            enroll_modal_title: "Kursga yozilish",
            demo_storage_notice: "Eslatma: Bu frontend demo versiya. Ma’lumotlar brauzeringizning localStorage xotirasida saqlanadi.",
            lbl_password: "Parol (kamida 6 belgi)",
            lbl_confirm_password: "Parolni tasdiqlash",
            lbl_login_id: "Email yoki telefon raqami",
            forgot_password: "Parolni unutdingizmi?",
            cabinet_profile_title: "Profil ma’lumotlarini tahrirlash",
            cabinet_enrolled_title: "Ro‘yxatdan o‘tgan kurslarim",
            btn_save_profile: "Saqlash",
            btn_logout: "Chiqish",
            msg_fill_all: "Iltimos, barcha maydonlarni to‘g‘ri to‘ldiring.",
            msg_pass_mismatch: "Parollar bir-biriga mos kelmadi yoki 6 belgidan kam.",
            msg_reg_success: "Ro‘yxatdan o‘tish muvaffaqiyatli yakunlandi! Shaxsiy kabinetga kirdingiz.",
            msg_login_fail: "Email/telefon yoki parol noto‘g‘ri (yoki avval ro‘yxatdan o‘ting).",
            msg_login_success: "Xush kelibsiz! Demo shaxsiy kabinet ochildi.",
            msg_enroll_success: "Arizangiz qabul qilindi! Tez orada siz bilan bog‘lanamiz.",
            msg_consult_success: "Konsultatsiya so‘rovingiz qabul qilindi!",
            msg_contact_success: "Xabaringiz muvaffaqiyatli yuborildi!",
            msg_forgot_demo: "Demo rejim: Yangi hisob ochishingiz yoki ro‘yxatdan o‘tgan ma’lumotlaringiz bilan kirishingiz mumkin."
        },
        en: {
            nav_home: "Home",
            nav_courses: "Courses",
            nav_teachers: "Teachers",
            nav_about: "About Us",
            nav_students: "Students",
            nav_results: "Results",
            nav_blog: "Blog",
            nav_contact: "Contact",
            btn_login: "Login",
            btn_register: "Register",
            btn_cabinet: "Personal Cabinet",
            hero_badge: "META IT SCHOOL — Academy of the Future",
            hero_title: "Build Your Future with IT!",
            hero_subtitle: "Learn modern professions, become a strong specialist, and start building your future today!",
            hero_btn_courses: "Explore Courses",
            hero_btn_consult: "Free Consultation",
            stat_students: "Students (demo)",
            stat_courses: "Practical Courses",
            stat_teachers: "Expert Mentors",
            stat_graduates: "Graduates (demo)",
            stat_satisfaction: "Student Satisfaction (demo)",
            courses_tag: "Curriculum",
            courses_title: "24 Modern IT Courses",
            courses_desc: "Learn from scratch to professional level through hands-on real-world projects",
            search_placeholder: "Search by course name or technology...",
            cat_all: "All Categories",
            cat_web: "Web Development",
            cat_prog: "Programming Languages",
            cat_design: "Design (UI/UX & Graphic)",
            cat_mobile: "Mobile Development",
            cat_ai: "Artificial Intelligence & Data",
            cat_sec: "Cyber Security & Basics",
            sort_default: "Sort: Default",
            sort_asc: "Price: Low to High",
            sort_desc: "Price: High to Low",
            no_courses: "No courses found matching your search.",
            btn_details: "Details",
            btn_enroll: "Enroll Now",
            btn_close: "Close",
            btn_submit: "Submit",
            about_tag: "About Us",
            about_title: "META IT SCHOOL — Center for Real Practice & Results",
            about_text1: "META IT SCHOOL is an innovative IT academy training skilled specialists in modern information technologies. We focus on an 80% hands-on practical learning model.",
            about_goal: "Our Goal: Equip every student with in-demand global IT skills, build a strong portfolio, and launch their tech career.",
            feat_1_title: "Practical Lessons",
            feat_1_desc: "Every topic is reinforced with real coding exercises and live projects.",
            feat_2_title: "Experienced Mentors",
            feat_2_desc: "Senior and Middle-level practitioners working in active IT companies.",
            feat_3_title: "Modern Technologies",
            feat_3_desc: "Industry-standard frameworks, AI tools, and cloud infrastructures.",
            feat_4_title: "Career Preparation",
            feat_4_desc: "Resume building, GitHub portfolio setup, and technical mock interviews.",
            teachers_tag: "Mentor Team",
            teachers_title: "Our Experienced Instructors",
            teachers_desc: "Learn directly from industry practitioners with real project backgrounds",
            students_tag: "Success Stories",
            students_title: "Our Students & Graduates",
            students_desc: "Students who completed our programs and built impactful projects",
            results_tag: "Portfolio",
            results_title: "Student Results & Projects",
            results_desc: "Websites, mobile applications, and AI systems built by our academy students",
            test_tag: "Skill Check",
            test_title: "Free IT Knowledge Quiz",
            test_desc: "Answer 10 questions to evaluate your programming and IT fundamentals",
            quiz_prev: "Previous",
            quiz_next: "Next",
            quiz_finish: "View Results",
            quiz_completed: "Quiz Completed!",
            quiz_correct: "Correct Answers",
            quiz_wrong: "Wrong Answers",
            quiz_restart: "Restart Quiz",
            consult_tag: "Free Guidance",
            consult_title: "Not sure which course to choose?",
            consult_desc: "Leave your details — our advisors will contact you and help you choose the right IT career path.",
            lbl_name: "Your Name",
            lbl_first_name: "First Name",
            lbl_last_name: "Last Name",
            lbl_phone: "Phone Number",
            lbl_email: "Email Address",
            lbl_select_course: "Course of Interest",
            lbl_selected_course: "Selected Course",
            lbl_best_time: "Preferred Time",
            btn_get_consult: "Get Consultation",
            blog_tag: "Articles & News",
            blog_title: "IT Blog & Developer Tips",
            blog_desc: "Latest tech industry news and practical guides for aspiring developers",
            reviews_tag: "Testimonials",
            reviews_title: "Student Reviews",
            reviews_desc: "Feedback from students who studied at META IT SCHOOL",
            faq_tag: "Q&A",
            faq_title: "Frequently Asked Questions (FAQ)",
            contact_tag: "Get in Touch",
            contact_title: "Contact Us",
            contact_demo_notice: "Note: The contact details and address below are sample (demo) placeholders.",
            contact_info_heading: "Contact Information (Demo)",
            contact_address: "Demo Address: 1 IT Park Street, Building A (Sample)",
            map_title: "META IT SCHOOL — Campus Map (Demo)",
            map_desc: "Interactive campus location map placeholder",
            contact_form_heading: "Send a Message",
            lbl_subject: "Subject",
            lbl_message: "Message",
            btn_send_message: "Send Message",
            footer_about: "META IT SCHOOL — modern IT academy providing practical education in software engineering, design, and AI.",
            footer_links_title: "Quick Links",
            footer_courses_title: "Popular Courses",
            footer_rights: "All rights reserved.",
            footer_demo_note: "Frontend Demo Version (localStorage)",
            modal_tech_title: "Technologies Covered:",
            modal_syllabus_title: "Curriculum Modules:",
            enroll_modal_title: "Enroll in Course",
            demo_storage_notice: "Note: This is a frontend demo version. Data is stored locally in your browser's localStorage.",
            lbl_password: "Password (min 6 chars)",
            lbl_confirm_password: "Confirm Password",
            lbl_login_id: "Email or Phone Number",
            forgot_password: "Forgot password?",
            cabinet_profile_title: "Edit Profile Information",
            cabinet_enrolled_title: "My Enrolled Courses",
            btn_save_profile: "Save Changes",
            btn_logout: "Logout",
            msg_fill_all: "Please fill in all required fields accurately.",
            msg_pass_mismatch: "Passwords do not match or are shorter than 6 characters.",
            msg_reg_success: "Registration successful! You are now logged into your demo cabinet.",
            msg_login_fail: "Invalid email/phone or password (please register first in demo mode).",
            msg_login_success: "Welcome back! Demo personal cabinet opened.",
            msg_enroll_success: "Your enrollment request has been received! We will contact you soon.",
            msg_consult_success: "Your consultation request has been submitted!",
            msg_contact_success: "Your message has been sent successfully!",
            msg_forgot_demo: "Demo mode: You can register a new demo account or log in with saved credentials."
        },
        ru: {
            nav_home: "Главная",
            nav_courses: "Курсы",
            nav_teachers: "Преподаватели",
            nav_about: "О нас",
            nav_students: "Студенты",
            nav_results: "Результаты",
            nav_blog: "Блог",
            nav_contact: "Контакты",
            btn_login: "Войти",
            btn_register: "Регистрация",
            btn_cabinet: "Личный кабинет",
            hero_badge: "META IT SCHOOL — Академия Будущего",
            hero_title: "Создайте своё будущее с IT!",
            hero_subtitle: "Освойте современные профессии, станьте сильным специалистом и начните строить будущее уже сегодня!",
            hero_btn_courses: "Смотреть курсы",
            hero_btn_consult: "Бесплатная консультация",
            stat_students: "Студентов (демо)",
            stat_courses: "Практических курсов",
            stat_teachers: "Опытных менторов",
            stat_graduates: "Выпускников (демо)",
            stat_satisfaction: "Довольных студентов (демо)",
            courses_tag: "Учебные программы",
            courses_title: "24 Современных IT-курса",
            courses_desc: "Обучение с нуля до профессионального уровня на основе реальных проектов",
            search_placeholder: "Поиск по названию курса или технологии...",
            cat_all: "Все направления",
            cat_web: "Веб-разработка",
            cat_prog: "Языки программирования",
            cat_design: "Дизайн (UI/UX и Графика)",
            cat_mobile: "Мобильная разработка",
            cat_ai: "Искусственный интеллект и Data",
            cat_sec: "Кибербезопасность и Основы",
            sort_default: "Сортировка: По умолчанию",
            sort_asc: "Цена: По возрастанию",
            sort_desc: "Цена: По убыванию",
            no_courses: "По вашему запросу курсы не найдены.",
            btn_details: "Подробнее",
            btn_enroll: "Записаться",
            btn_close: "Закрыть",
            btn_submit: "Отправить",
            about_tag: "О нас",
            about_title: "META IT SCHOOL — Центр Практики и Реальных Результатов",
            about_text1: "META IT SCHOOL — инновационная IT-академия, готовящая квалифицированных специалистов. Мы применяем систему обучения, на 80% состоящую из практики.",
            about_goal: "Наша цель: Обучить каждого студента востребованным навыкам на мировом IT-рынке, собрать сильное портфолио и помочь начать карьеру.",
            feat_1_title: "Практические занятия",
            feat_1_desc: "Каждая тема закрепляется написанием реального кода и проектами.",
            feat_2_title: "Опытные наставники",
            feat_2_desc: "Действующие Senior и Middle разработчики из IT-компаний.",
            feat_3_title: "Современные технологии",
            feat_3_desc: "Актуальные фреймворки, инструменты ИИ и облачные решения.",
            feat_4_title: "Подготовка к работе",
            feat_4_desc: "Составление резюме, портфолио на GitHub и подготовка к собеседованиям.",
            teachers_tag: "Команда менторов",
            teachers_title: "Наши Преподаватели",
            teachers_desc: "Учитесь у практикующих специалистов с реальным опытом",
            students_tag: "Истории успеха",
            students_title: "Наши Студенты и Выпускники",
            students_desc: "Студенты, успешно окончившие курсы и создавшие собственные проекты",
            results_tag: "Портфолио",
            results_title: "Результаты и Проекты Студентов",
            results_desc: "Веб-сайты, мобильные приложения и ИИ-системы, созданные нашими учениками",
            test_tag: "Проверка знаний",
            test_title: "Бесплатный IT-тест",
            test_desc: "Ответьте на 10 вопросов и определите свой уровень знаний в программировании",
            quiz_prev: "Назад",
            quiz_next: "Далее",
            quiz_finish: "Показать результат",
            quiz_completed: "Тест завершён!",
            quiz_correct: "Правильных ответов",
            quiz_wrong: "Неправильных ответов",
            quiz_restart: "Пройти тест заново",
            consult_tag: "Бесплатная помощь",
            consult_title: "Не знаете, какой курс выбрать?",
            consult_desc: "Оставьте свои данные — наши специалисты свяжутся с вами и помогут выбрать подходящее IT-направление.",
            lbl_name: "Ваше имя",
            lbl_first_name: "Имя",
            lbl_last_name: "Фамилия",
            lbl_phone: "Номер телефона",
            lbl_email: "Email адрес",
            lbl_select_course: "Интересующий курс",
            lbl_selected_course: "Выбранный курс",
            lbl_best_time: "Удобное время",
            btn_get_consult: "Получить консультацию",
            blog_tag: "Статьи и Новости",
            blog_title: "IT Блог и Полезные Советы",
            blog_desc: "Последние новости мира технологий и руководства для разработчиков",
            reviews_tag: "Отзывы",
            reviews_title: "Отзывы Наших Студентов",
            reviews_desc: "Впечатления выпускников, прошедших обучение в академии",
            faq_tag: "Вопросы и ответы",
            faq_title: "Часто Задаваемые Вопросы (FAQ)",
            contact_tag: "Связаться с нами",
            contact_title: "Контакты",
            contact_demo_notice: "Примечание: Указанные ниже контакты и адрес являются демонстрационными (демо).",
            contact_info_heading: "Контактная информация (Демо)",
            contact_address: "Демо-адрес: ул. IT Park, здание 1 (Образец)",
            map_title: "META IT SCHOOL — Карта кампуса (Демо)",
            map_desc: "Демо-блок интерактивной карты расположения",
            contact_form_heading: "Отправить сообщение",
            lbl_subject: "Тема",
            lbl_message: "Текст сообщения",
            btn_send_message: "Отправить сообщение",
            footer_about: "META IT SCHOOL — современная IT-академия практического обучения программированию, дизайну и искусственному интеллекту.",
            footer_links_title: "Полезные ссылки",
            footer_courses_title: "Популярные курсы",
            footer_rights: "Все права защищены.",
            footer_demo_note: "Frontend Демо-версия (localStorage)",
            modal_tech_title: "Изучаемые технологии:",
            modal_syllabus_title: "Этапы учебной программы:",
            enroll_modal_title: "Запись на курс",
            demo_storage_notice: "Примечание: Это демо-версия. Данные сохраняются в localStorage вашего браузера.",
            lbl_password: "Пароль (минимум 6 символов)",
            lbl_confirm_password: "Подтвердите пароль",
            lbl_login_id: "Email или номер телефона",
            forgot_password: "Забыли пароль?",
            cabinet_profile_title: "Редактировать профиль",
            cabinet_enrolled_title: "Мои выбранные курсы",
            btn_save_profile: "Сохранить",
            btn_logout: "Выйти",
            msg_fill_all: "Пожалуйста, корректно заполните все обязательные поля.",
            msg_pass_mismatch: "Пароли не совпадают или содержат менее 6 символов.",
            msg_reg_success: "Регистрация успешна! Вы вошли в демо личный кабинет.",
            msg_login_fail: "Неверный email/телефон или пароль (сначала зарегистрируйтесь).",
            msg_login_success: "Добро пожаловать! Демо личный кабинет открыт.",
            msg_enroll_success: "Ваша заявка принята! Мы скоро свяжемся с вами.",
            msg_consult_success: "Заявка на консультацию успешно отправлена!",
            msg_contact_success: "Ваше сообщение успешно отправлено!",
            msg_forgot_demo: "Демо-режим: Вы можете создать новый аккаунт или войти с сохранёнными данными."
        }
    };

    // ----------------------------------------------------------------------
    // 2. DATA SETS (24 COURSES, 10 TEACHERS, 6 STUDENTS, 6 RESULTS, 10 QUIZ, 8 BLOGS, 6 REVIEWS, 8 FAQS)
    // ----------------------------------------------------------------------
    const coursesData = [
        { id: 1, title: "Frontend Development", category: "web", price: 1200000, duration: { uz: "6 oy", en: "6 months", ru: "6 мес." }, level: { uz: "Boshlang‘ich", en: "Beginner", ru: "Начальный" }, img: "images/courses/course-1.png", tech: ["HTML5", "CSS3", "JavaScript", "React", "Git"], desc: { uz: "Zamonaviy veb-saytlar va interaktiv foydalanuvchi interfeyslarini yaratishni noldan o‘rganing.", en: "Learn to build modern responsive websites and interactive user interfaces from scratch.", ru: "Научитесь создавать современные сайты и интерактивные интерфейсы с нуля." } },
        { id: 2, title: "Backend Development", category: "web", price: 1400000, duration: { uz: "6 oy", en: "6 months", ru: "6 мес." }, level: { uz: "O‘rta", en: "Intermediate", ru: "Средний" }, img: "images/courses/course-2.png", tech: ["Node.js", "Python", "REST API", "PostgreSQL", "Docker"], desc: { uz: "Server arxitekturasi, ma’lumotlar bazasi va xavfsiz API tizimlarini ishlab chiqish.", en: "Master server architecture, databases, authentication, and scalable REST APIs.", ru: "Освойте серверную архитектуру, базы данных и разработку защищённых API." } },
        { id: 3, title: "Full Stack Development", category: "web", price: 1800000, duration: { uz: "9 oy", en: "9 months", ru: "9 мес." }, level: { uz: "Boshlang‘ichdan Pro", en: "Zero to Pro", ru: "С нуля до Pro" }, img: "images/courses/course-3.png", tech: ["React", "Node.js", "TypeScript", "PostgreSQL", "AWS"], desc: { uz: "Frontend va Backend texnologiyalarini mukammal egallab, to‘liq veb-ilovalar yarating.", en: "Master both Frontend and Backend stacks to engineer complete web applications.", ru: "Освойте Frontend и Backend для создания полноценных веб-приложений." } },
        { id: 4, title: "Python Programming", category: "programming", price: 1100000, duration: { uz: "5 oy", en: "5 months", ru: "5 мес." }, level: { uz: "Boshlang‘ich", en: "Beginner", ru: "Начальный" }, img: "images/courses/course-4.png", tech: ["Python 3", "OOP", "Django", "FastAPI", "Telegram Bot"], desc: { uz: "Python dasturlash tili asoslari, OOP, avtomatlashtirish va veb-freymvorklar.", en: "Python fundamentals, OOP, automation scripts, Telegram bots, and Django/FastAPI.", ru: "Основы языка Python, ООП, автоматизация, Telegram-боты и веб-фреймворки." } },
        { id: 5, title: "JavaScript", category: "programming", price: 1000000, duration: { uz: "4 oy", en: "4 months", ru: "4 мес." }, level: { uz: "Boshlang‘ich", en: "Beginner", ru: "Начальный" }, img: "images/courses/course-5.png", tech: ["ES6+", "DOM", "Async/Await", "Fetch API", "TypeScript"], desc: { uz: "Veb-dasturlashning asosiy tili bo‘lgan zamonaviy JavaScriptni chuqur o‘rganing.", en: "Deep dive into modern JavaScript ES6+, asynchronous programming, and DOM manipulation.", ru: "Глубокое изучение современного JavaScript ES6+, асинхронности и работы с DOM." } },
        { id: 6, title: "React JS", category: "web", price: 1300000, duration: { uz: "4 oy", en: "4 months", ru: "4 мес." }, level: { uz: "O‘rta", en: "Intermediate", ru: "Средний" }, img: "images/courses/course-6.png", tech: ["React 19", "Hooks", "Redux Toolkit", "Next.js", "Tailwind"], desc: { uz: "Katta hajmdagi SPA va SSR veb-ilovalarni React va Next.js yordamida qurish.", en: "Build high-performance single-page and server-rendered apps with React & Next.js.", ru: "Создание высокопроизводительных SPA и SSR приложений на React и Next.js." } },
        { id: 7, title: "Node.js", category: "web", price: 1350000, duration: { uz: "4 oy", en: "4 months", ru: "4 мес." }, level: { uz: "O‘rta", en: "Intermediate", ru: "Средний" }, img: "images/courses/course-7.png", tech: ["Node.js", "Express", "NestJS", "MongoDB", "WebSockets"], desc: { uz: "JavaScript yordamida tezkor va kengaytiriladigan backend serverlar yaratish.", en: "Build fast, scalable backend services and real-time APIs using Node.js and NestJS.", ru: "Разработка быстрых и масштабируемых серверных приложений на Node.js и NestJS." } },
        { id: 8, title: "HTML & CSS", category: "web", price: 700000, duration: { uz: "2 oy", en: "2 months", ru: "2 мес." }, level: { uz: "Boshlang‘ich", en: "Beginner", ru: "Начальный" }, img: "images/courses/course-8.png", tech: ["HTML5", "CSS3", "Flexbox", "CSS Grid", "Bootstrap 5"], desc: { uz: "Veb-sahifalar tuzilmasi, zamonaviy dizayn va barcha qurilmalarga moslashuvchan maketlar.", en: "Semantic HTML5, modern CSS Grid/Flexbox layouts, and responsive web design.", ru: "Семантический HTML5, современная вёрстка на Flexbox/Grid и адаптивный дизайн." } },
        { id: 9, title: "UI/UX Design", category: "design", price: 1150000, duration: { uz: "4 oy", en: "4 months", ru: "4 мес." }, level: { uz: "Boshlang‘ich", en: "Beginner", ru: "Начальный" }, img: "images/courses/course-9.png", tech: ["Figma", "User Research", "Wireframing", "Prototyping", "Design Systems"], desc: { uz: "Foydalanuvchilar uchun qulay va estetik veb hamda mobil ilova interfeyslarini loyihalash.", en: "Design intuitive, user-centered web and mobile interfaces with complete design systems.", ru: "Проектирование удобных и эстетичных интерфейсов для веб и мобильных приложений." } },
        { id: 10, title: "Graphic Design", category: "design", price: 950000, duration: { uz: "4 oy", en: "4 months", ru: "4 мес." }, level: { uz: "Boshlang‘ich", en: "Beginner", ru: "Начальный" }, img: "images/courses/course-10.png", tech: ["Photoshop", "Illustrator", "Branding", "Typography", "Packaging"], desc: { uz: "Logotip, brending, reklama bannerlari va poligrafiya dizaynini professional o‘rganish.", en: "Master brand identity, logo creation, typography, and digital visual communication.", ru: "Освойте брендинг, создание логотипов, типографику и графический дизайн." } },
        { id: 11, title: "Figma", category: "design", price: 650000, duration: { uz: "2 oy", en: "2 months", ru: "2 мес." }, level: { uz: "Boshlang‘ich", en: "Beginner", ru: "Начальный" }, img: "images/courses/course-11.png", tech: ["Auto Layout", "Components", "Variants", "Prototypes", "Dev Mode"], desc: { uz: "Figma dasturining barcha professional imkoniyatlari, komponentlar va interaktiv prototiplar.", en: "Complete Figma mastery: Auto Layout, dynamic variants, interactive prototypes, and handoff.", ru: "Полное освоение Figma: Auto Layout, компоненты, интерактивные прототипы." } },
        { id: 12, title: "Flutter Development", category: "mobile", price: 1500000, duration: { uz: "6 oy", en: "6 months", ru: "6 мес." }, level: { uz: "Boshlang‘ich", en: "Beginner", ru: "Начальный" }, img: "images/courses/course-12.png", tech: ["Dart", "Flutter", "BLoC", "Firebase", "REST API"], desc: { uz: "Bitta kod bazasi orqali ham Android, ham iOS uchun zamonaviy mobil ilovalar yarating.", en: "Create cross-platform native-compiled apps for iOS and Android from a single Dart codebase.", ru: "Создавайте кроссплатформенные мобильные приложения для Android и iOS на Dart." } },
        { id: 13, title: "Android Development", category: "mobile", price: 1450000, duration: { uz: "6 oy", en: "6 months", ru: "6 мес." }, level: { uz: "O‘rta", en: "Intermediate", ru: "Средний" }, img: "images/courses/course-13.png", tech: ["Kotlin", "Jetpack Compose", "MVVM", "Room DB", "Coroutines"], desc: { uz: "Kotlin va Jetpack Compose texnologiyalari asosida nativ Android ilovalar ishlab chiqish.", en: "Build native Android applications using modern Kotlin, Jetpack Compose, and MVVM.", ru: "Разработка нативных Android-приложений на Kotlin и Jetpack Compose." } },
        { id: 14, title: "iOS Development", category: "mobile", price: 1600000, duration: { uz: "6 oy", en: "6 months", ru: "6 мес." }, level: { uz: "O‘rta", en: "Intermediate", ru: "Средний" }, img: "images/courses/course-14.png", tech: ["Swift", "SwiftUI", "UIKit", "CoreData", "Xcode"], desc: { uz: "Apple ekotizimi uchun Swift va SwiftUI yordamida tezkor va xavfsiz iOS ilovalar yaratish.", en: "Develop sleek, high-performance iOS apps using Swift, SwiftUI, and Apple SDKs.", ru: "Создание быстрых и современных iOS-приложений на Swift и SwiftUI." } },
        { id: 15, title: "Java Programming", category: "programming", price: 1400000, duration: { uz: "6 oy", en: "6 months", ru: "6 мес." }, level: { uz: "Boshlang‘ich", en: "Beginner", ru: "Начальный" }, img: "images/courses/course-15.png", tech: ["Java Core", "Spring Boot", "Hibernate", "Microservices", "Kafka"], desc: { uz: "Bank va yirik korporativ tizimlar uchun Java hamda Spring Boot texnologiyalari.", en: "Enterprise backend engineering with Java Core, Spring Boot, and microservices.", ru: "Корпоративная разработка на Java Core, Spring Boot и микросервисной архитектуре." } },
        { id: 16, title: "C++ Programming", category: "programming", price: 1100000, duration: { uz: "5 oy", en: "5 months", ru: "5 мес." }, level: { uz: "Boshlang‘ich", en: "Beginner", ru: "Начальный" }, img: "images/courses/course-16.png", tech: ["C++20", "STL", "Algorithms", "Data Structures", "Memory"], desc: { uz: "Algoritmlar, ma’lumotlar tuzilmasi va tizimli dasturlashni C++ tilida chuqur o‘rganish.", en: "Master algorithms, data structures, pointers, and high-performance systems in C++.", ru: "Алгоритмы, структуры данных и высокопроизводительное программирование на C++." } },
        { id: 17, title: "C# Programming", category: "programming", price: 1350000, duration: { uz: "5 oy", en: "5 months", ru: "5 мес." }, level: { uz: "Boshlang‘ich", en: "Beginner", ru: "Начальный" }, img: "images/courses/course-17.png", tech: ["C#", ".NET 8", "ASP.NET Core", "Entity Framework", "SQL Server"], desc: { uz: "Microsoft .NET platformasi va C# tilida zamonaviy veb-servislar va ilovalar yaratish.", en: "Build enterprise web APIs and applications with C# and ASP.NET Core.", ru: "Разработка веб-сервисов и приложений на C# и платформе ASP.NET Core." } },
        { id: 18, title: "PHP Development", category: "web", price: 1050000, duration: { uz: "4 oy", en: "4 months", ru: "4 мес." }, level: { uz: "Boshlang‘ich", en: "Beginner", ru: "Начальный" }, img: "images/courses/course-18.png", tech: ["PHP 8", "Laravel", "MySQL", "MVC", "REST API"], desc: { uz: "PHP 8 va Laravel freymvorki yordamida tezkor veb-saytlar va CRM tizimlar qurish.", en: "Develop dynamic websites, e-commerce platforms, and APIs using PHP 8 and Laravel.", ru: "Создание динамических сайтов и CRM-систем на PHP 8 и фреймворке Laravel." } },
        { id: 19, title: "Database / SQL", category: "ai_data", price: 900000, duration: { uz: "3 oy", en: "3 months", ru: "3 мес." }, level: { uz: "Boshlang‘ich", en: "Beginner", ru: "Начальный" }, img: "images/courses/course-19.png", tech: ["PostgreSQL", "MySQL", "SQL Queries", "Indexing", "Optimization"], desc: { uz: "Ma’lumotlar bazasini loyihalash, murakkab SQL so‘rovlar yozish va unumdorlikni oshirish.", en: "Relational database design, complex SQL querying, indexing, and query optimization.", ru: "Проектирование баз данных, сложные SQL-запросы и оптимизация производительности." } },
        { id: 20, title: "Cyber Security", category: "security_base", price: 1700000, duration: { uz: "6 oy", en: "6 months", ru: "6 мес." }, level: { uz: "O‘rta", en: "Intermediate", ru: "Средний" }, img: "images/courses/course-20.png", tech: ["Linux", "Network Security", "Ethical Hacking", "OWASP", "Cryptography"], desc: { uz: "Axborot xavfsizligi, tarmoqlarni himoyalash va zaifliklarni aniqlash asoslari.", en: "Network defense, Linux hardening, OWASP web security, and vulnerability assessment.", ru: "Защита сетей, безопасность веб-приложений по OWASP и основы этичного хакинга." } },
        { id: 21, title: "Artificial Intelligence", category: "ai_data", price: 1900000, duration: { uz: "6 oy", en: "6 months", ru: "6 мес." }, level: { uz: "O‘rta", en: "Intermediate", ru: "Средний" }, img: "images/courses/course-21.png", tech: ["Python", "LLMs", "Prompt Eng", "Neural Networks", "NLP"], desc: { uz: "Sun’iy intellekt modellari, neyron tarmoqlar va zamonaviy AI ilovalarini integratsiya qilish.", en: "Build AI-powered applications, neural networks, NLP pipelines, and LLM integrations.", ru: "Разработка ИИ-приложений, нейронных сетей, NLP и интеграция языковых моделей." } },
        { id: 22, title: "Machine Learning", category: "ai_data", price: 1850000, duration: { uz: "6 oy", en: "6 months", ru: "6 мес." }, level: { uz: "O‘rta", en: "Intermediate", ru: "Средний" }, img: "images/courses/course-22.png", tech: ["Scikit-Learn", "PyTorch", "TensorFlow", "Regression", "Computer Vision"], desc: { uz: "Bashoratlovchi modellar yaratish, ma’lumotlarni o‘qitish va kompyuter ko‘rish algoritmlari.", en: "Train predictive models, classification algorithms, and deep learning with PyTorch.", ru: "Обучение предиктивных моделей, алгоритмы классификации и глубокое обучение." } },
        { id: 23, title: "Data Science", category: "ai_data", price: 1650000, duration: { uz: "5 oy", en: "5 months", ru: "5 мес." }, level: { uz: "Boshlang‘ich", en: "Beginner", ru: "Начальный" }, img: "images/courses/course-23.png", tech: ["Pandas", "NumPy", "Matplotlib", "SQL", "Power BI"], desc: { uz: "Katta hajmdagi ma’lumotlarni tahlil qilish, vizuallashtirish va biznes qarorlar qabul qilish.", en: "Data cleaning, statistical analysis, visualization, and BI dashboards with Python.", ru: "Анализ больших данных, визуализация и построение аналитических дашбордов." } },
        { id: 24, title: "Computer Literacy", category: "security_base", price: 500000, duration: { uz: "2 oy", en: "2 months", ru: "2 мес." }, level: { uz: "Noldan", en: "Absolute Beginner", ru: "С нуля" }, img: "images/courses/course-24.png", tech: ["Windows/macOS", "MS Office", "Google Workspace", "Internet Safety", "AI Tools"], desc: { uz: "Kompyuter savodxonligi, ofis dasturlari, bulutli xizmatlar va raqamli xavfsizlik asoslari.", en: "Essential computer skills, office productivity suites, cloud tools, and digital hygiene.", ru: "Компьютерная грамотность, офисные программы, облачные сервисы и цифровая безопасность." } }
    ];

    const teachersData = [
        { name: "Azizbek Karimov", role: { uz: "Senior Full-Stack Dasturchi", en: "Senior Full-Stack Engineer", ru: "Senior Full-Stack разработчик" }, exp: "8+ yil / yrs", courses: "Full Stack, React JS, Node.js", img: "images/teachers/teacher-1.png", bio: { uz: "Yirik fintech va e-commerce loyihalar arxitektori.", en: "Architect of high-load fintech and e-commerce platforms.", ru: "Архитектор высоконагруженных финтех и e-commerce систем." } },
        { name: "Madina Rakhimova", role: { uz: "Lead UI/UX & Product Dizayner", en: "Lead UI/UX & Product Designer", ru: "Lead UI/UX и продуктовый дизайнер" }, exp: "6+ yil / yrs", courses: "UI/UX Design, Figma, Graphic Design", img: "images/teachers/teacher-2.png", bio: { uz: "Xalqaro startaplar uchun dizayn tizimlari muallifi.", en: "Creator of design systems for international tech startups.", ru: "Автор дизайн-систем для международных стартапов." } },
        { name: "Javohir Sultonov", role: { uz: "AI & Machine Learning Mutaxassisi", en: "AI & Machine Learning Engineer", ru: "Специалист по ИИ и Machine Learning" }, exp: "7+ yil / yrs", courses: "Artificial Intelligence, Machine Learning, Python", img: "images/teachers/teacher-3.png", bio: { uz: "NLP va kompyuter ko‘rish tizimlari bo‘yicha tadqiqotchi.", en: "Researcher in NLP and computer vision applications.", ru: "Исследователь в области NLP и компьютерного зрения." } },
        { name: "Dilnoza Nazarova", role: { uz: "Senior Frontend Dasturchi", en: "Senior Frontend Developer", ru: "Senior Frontend разработчик" }, exp: "5+ yil / yrs", courses: "Frontend Development, JavaScript, HTML & CSS", img: "images/teachers/teacher-4.png", bio: { uz: "Zamonaviy veb-interfeyslar va mikro-frontend mutaxassisi.", en: "Specialist in modern web UI and micro-frontends.", ru: "Специалист по современным веб-интерфейсам." } },
        { name: "Bobur Toshmatov", role: { uz: "Mobile Team Lead (Flutter / iOS)", en: "Mobile Team Lead (Flutter / iOS)", ru: "Mobile Team Lead (Flutter / iOS)" }, exp: "7+ yil / yrs", courses: "Flutter Development, iOS Development", img: "images/teachers/teacher-5.png", bio: { uz: "App Store va Google Play'da 20+ muvaffaqiyatli ilovalar muallifi.", en: "Published 20+ production mobile apps on App Store & Google Play.", ru: "Автор более 20 успешных приложений в App Store и Google Play." } },
        { name: "Sevara Abdullayeva", role: { uz: "Data Scientist & BI Analitik", en: "Data Scientist & BI Analyst", ru: "Data Scientist и BI-аналитик" }, exp: "5+ yil / yrs", courses: "Data Science, Database / SQL", img: "images/teachers/teacher-6.png", bio: { uz: "Katta ma’lumotlar tahlili va biznes intellekt eksperti.", en: "Expert in big data analytics and business intelligence.", ru: "Эксперт по анализу больших данных и бизнес-аналитике." } },
        { name: "Otabek Umarov", role: { uz: "Cyber Security Muhandisi", en: "Cyber Security Engineer", ru: "Инженер по кибербезопасности" }, exp: "8+ yil / yrs", courses: "Cyber Security, Computer Literacy", img: "images/teachers/teacher-7.png", bio: { uz: "Tarmoq xavfsizligi auditi va tizimlarni himoyalash bo‘yicha mentor.", en: "Mentor in network security auditing and infrastructure protection.", ru: "Ментор по аудиту сетевой безопасности и защите систем." } },
        { name: "Nigora Kadirova", role: { uz: "Senior Java & Backend Dasturchi", en: "Senior Java & Backend Engineer", ru: "Senior Java и Backend разработчик" }, exp: "6+ yil / yrs", courses: "Java Programming, Backend Development", img: "images/teachers/teacher-8.png", bio: { uz: "Spring Boot va mikroservislar arxitekturasi bo‘yicha tajribali ustoz.", en: "Experienced instructor in Spring Boot and microservices.", ru: "Опытный преподаватель по Spring Boot и микросервисам." } },
        { name: "Sardor Mirzayev", role: { uz: "Android & Kotlin Dasturchi", en: "Android & Kotlin Developer", ru: "Android и Kotlin разработчик" }, exp: "5+ yil / yrs", courses: "Android Development, C++ Programming", img: "images/teachers/teacher-9.png", bio: { uz: "Nativ Android ilovalar va algoritmlar bo‘yicha olimpiada treneri.", en: "Native Android engineer and competitive programming coach.", ru: "Разработчик нативных Android-приложений и тренер по алгоритмам." } },
        { name: "Zarina Ismoilova", role: { uz: "Senior .NET & PHP Dasturchi", en: "Senior .NET & PHP Engineer", ru: "Senior .NET и PHP разработчик" }, exp: "6+ yil / yrs", courses: "C# Programming, PHP Development", img: "images/teachers/teacher-10.png", bio: { uz: "Korporativ CRM va ERP tizimlarini ishlab chiqish bo‘yicha mentor.", en: "Mentor in enterprise CRM and ERP software engineering.", ru: "Ментор по разработке корпоративных CRM и ERP систем." } }
    ];

    const studentsData = [
        { name: "Jasurbek Alimov", course: "Full Stack Development", img: "images/students/student-1.png", achievement: { uz: "Fintech to‘lov platformasi veb-ilovasini yaratdi", en: "Built a full-stack fintech payment dashboard", ru: "Создал веб-платформу финтех-платежей" } },
        { name: "Malika Karimova", course: "UI/UX Design & Figma", img: "images/students/student-2.png", achievement: { uz: "Smart City mobil ilovasi uchun 120+ ekranli dizayn tizimi tuzdi", en: "Designed a 120+ screen Smart City UI kit", ru: "Разработала дизайн-систему Smart City на 120+ экранов" } },
        { name: "Shohruh Hamidov", course: "Artificial Intelligence", img: "images/students/student-3.png", achievement: { uz: "O‘zbek tilidagi rezyumelarni tahlil qiluvchi AI bot yaratdi", en: "Built an AI-powered resume screening assistant", ru: "Создал ИИ-ассистента для анализа резюме" } },
        { name: "Gulsanam Rustamova", course: "Flutter Development", img: "images/students/student-4.png", achievement: { uz: "Onlayn tibbiy maslahat (MedCare) mobil ilovasini ishga tushirdi", en: "Launched the MedCare telemedicine mobile app", ru: "Запустила мобильное приложение телемедицины MedCare" } },
        { name: "Bekzod Ergashev", course: "Cyber Security", img: "images/students/student-5.png", achievement: { uz: "Veb-saytlar zaifligini tekshiruvchi NetShield skanerini tuzdi", en: "Engineered the NetShield web vulnerability scanner", ru: "Разработал сканер уязвимостей веб-сайтов NetShield" } },
        { name: "Laylo Normatova", course: "Frontend Development", img: "images/students/student-6.png", achievement: { uz: "Ta’lim markazlari uchun interaktiv LMS portal yaratdi", en: "Developed an interactive LMS portal for academies", ru: "Создала интерактивный LMS-портал для учебных центров" } }
    ];

    const resultsData = [
        { title: "FinTech Banking Dashboard", cat: "Frontend & React", img: "images/results/result-1.png", desc: { uz: "Real vaqt rejimidagi tranzaksiyalar va tahliliy grafiklar paneli.", en: "Real-time financial analytics and transaction management web app.", ru: "Панель финансовой аналитики и управления транзакциями в реальном времени." } },
        { title: "MedCare Mobile App", cat: "Flutter Mobile", img: "images/results/result-2.png", desc: { uz: "Shifokor qabuliga yozilish va onlayn konsultatsiya mobil ilovasi.", en: "Cross-platform mobile app for doctor appointments and tele-consultations.", ru: "Кроссплатформенное приложение для записи к врачу и онлайн-консультаций." } },
        { title: "AI Resume Analyzer", cat: "Python & AI", img: "images/results/result-3.png", desc: { uz: "Nomzodlar rezyumesini sun’iy intellekt yordamida baholovchi tizim.", en: "NLP-driven candidate resume parser and skill matching engine.", ru: "Система оценки резюме кандидатов на базе искусственного интеллекта." } },
        { title: "E-Commerce Platform", cat: "Full Stack", img: "images/results/result-4.png", desc: { uz: "To‘liq savat, to‘lov va admin boshqaruviga ega onlayn do‘kon.", en: "Complete online store with cart, checkout, and inventory admin panel.", ru: "Полноценный интернет-магазин с корзиной и панелью администратора." } },
        { title: "Smart City UI Kit", cat: "UI/UX & Figma", img: "images/results/result-5.png", desc: { uz: "Shahar transporti va xizmatlari uchun zamonaviy dizayn tizimi.", en: "Comprehensive Figma design system for urban mobility services.", ru: "Комплексная дизайн-система в Figma для городских сервисов." } },
        { title: "NetShield Security Monitor", cat: "Cyber Security", img: "images/results/result-6.png", desc: { uz: "Tarmoq portlari va SSL sertifikatlarni avtomatik tekshiruvchi vosita.", en: "Automated network port and SSL security auditing utility.", ru: "Утилита автоматического аудита сетевых портов и SSL-сертификатов." } }
    ];

    const quizQuestions = [
        { q: { uz: "HTML nima uchun ishlatiladi?", en: "What is HTML primarily used for?", ru: "Для чего в основном используется HTML?" }, options: ["Veb-sahifa tuzilmasini yaratish uchun", "Ma’lumotlar bazasini boshqarish uchun", "Operatsion tizim yozish uchun", "Video montaj qilish uchun"], answer: 0 },
        { q: { uz: "CSS qisqartmasi nimani anglatadi?", en: "What does CSS stand for?", ru: "Что означает аббревиатура CSS?" }, options: ["Computer Style System", "Cascading Style Sheets", "Creative Syntax Script", "Central Server Storage"], answer: 1 },
        { q: { uz: "Quyidagilardan qaysi biri JavaScript freymvorki/kutubxonasi?", en: "Which of the following is a JavaScript library/framework?", ru: "Что из перечисленного является библиотекой/фреймворком JavaScript?" }, options: ["Laravel", "Django", "React JS", "PostgreSQL"], answer: 2 },
        { q: { uz: "Python tilida ekranga matn chiqarish funksiyasi qaysi?", en: "Which function outputs text to the console in Python?", ru: "Какая функция выводит текст в консоль в Python?" }, options: ["echo()", "console.log()", "printf()", "print()"], answer: 3 },
        { q: { uz: "Git versiyalarni boshqarish tizimida o‘zgarishlarni saqlash buyrug‘i qaysi?", en: "Which Git command records changes to the repository?", ru: "Какая команда Git сохраняет изменения в репозитории?" }, options: ["git commit", "git push", "git clone", "git status"], answer: 0 },
        { q: { uz: "SQL nima uchun xizmat qiladi?", en: "What is SQL used for?", ru: "Для чего используется SQL?" }, options: ["Mobil ilova dizayni uchun", "Relyatsion ma’lumotlar bazasi bilan ishlash uchun", "3D modellashtirish uchun", "Tarmoq kabelini ulash uchun"], answer: 1 },
        { q: { uz: "UI/UX dizaynda eng mashhur bulutli vosita qaysi?", en: "Which is the most popular cloud tool for UI/UX design?", ru: "Какой облачный инструмент наиболее популярен в UI/UX дизайне?" }, options: ["Excel", "Figma", "Notepad++", "PuTTY"], answer: 1 },
        { q: { uz: "HTTPS protokolidagi 'S' harfi nimani bildiradi?", en: "What does the 'S' in HTTPS stand for?", ru: "Что означает буква 'S' в протоколе HTTPS?" }, options: ["Simple", "Server", "Secure", "System"], answer: 2 },
        { q: { uz: "Flutter qaysi dasturlash tilidan foydalanadi?", en: "Which programming language does Flutter use?", ru: "Какой язык программирования использует Flutter?" }, options: ["Swift", "Kotlin", "Ruby", "Dart"], answer: 3 },
        { q: { uz: "API nima?", en: "What is an API?", ru: "Что такое API?" }, options: ["Dasturlar o‘zaro ma’lumot almashish interfeysi", "Antivirus dasturi", "Protsessor turi", "Grafik karta xotirasi"], answer: 0 }
    ];

    const blogPosts = [
        { id: 1, date: "2026-12-01", img: "images/blog/blog-1.png", title: { uz: "2026-yilda Sun’iy Intellekt va Dasturchilar Kelajagi", en: "Artificial Intelligence and the Future of Developers in 2026", ru: "Искусственный интеллект и будущее разработчиков в 2026 году" }, summary: { uz: "AI vositalari dasturlash jarayonini qanday tezlashtirmoqda va qaysi ko‘nikmalar eng muhim?", en: "How AI tools accelerate software engineering and which core skills matter most.", ru: "Как ИИ-инструменты ускоряют разработку и какие навыки остаются ключевыми." }, content: { uz: "Sun’iy intellekt dasturchilarning o‘rnini bosmaydi, balki AI vositalaridan samarali foydalanadigan mutaxassislar bozorda ustunlikka ega bo‘ladi. Arxitektura, muammolarni hal qilish va tizimli fikrlash har doimgidek birinchi o‘rinda.", en: "AI does not replace strong engineers; rather, developers who master AI workflows build faster and smarter. System architecture and problem-solving remain irreplaceable.", ru: "ИИ не заменяет сильных инженеров — преимущество получают специалисты, умеющие эффективно применять ИИ в работе. Архитектура и системное мышление остаются основой." } },
        { id: 2, date: "2026-11-24", img: "images/blog/blog-2.png", title: { uz: "Toza Kod (Clean Code) Yozishning 5 Oltin Qoidasi", en: "5 Golden Rules for Writing Clean Code", ru: "5 золотых правил написания чистого кода" }, summary: { uz: "Katta jamoaviy loyihalarda tushunarli va oson qo‘llab-quvvatlanadigan kod yozish sirlari.", en: "Best practices for writing readable, maintainable code in team projects.", ru: "Секреты написания понятного и поддерживаемого кода в командных проектах." }, content: { uz: "O‘zgaruvchilarga aniq nom berish, funksiyalarni kichik va bitta vazifaga yo‘naltirilgan holda yozish hamda takrorlanuvchi koddan qochish (DRY) har bir dasturchi bilishi kerak bo‘lgan asosiy tamoyillardir.", en: "Meaningful naming, single-responsibility functions, and avoiding code duplication (DRY) dramatically improve project scalability and team velocity.", ru: "Понятные имена переменных, небольшие функции с одной задачей и принцип DRY значительно повышают качество любого проекта." } },
        { id: 3, date: "2026-11-18", img: "images/blog/blog-3.png", title: { uz: "Zamonaviy Web Development Trendlari", en: "Modern Web Development Trends", ru: "Современные тренды веб-разработки" }, summary: { uz: "Server-side rendering, tezkor yuklanish va zamonaviy UI arxitektura yondashuvlari.", en: "Server-side rendering, edge performance, and modern frontend architecture.", ru: "Серверный рендеринг, высокая скорость загрузки и современная UI-архитектура." }, content: { uz: "Zamonaviy veb-saytlar nafaqat chiroyli, balki barcha mobil qurilmalarda soniyaning ulushida yuklanishi va qulay UX taqdim etishi zarur.", en: "Modern web applications must combine responsive design, fast Core Web Vitals, and accessible user interfaces across all devices.", ru: "Современные сайты должны сочетаться с высокой скоростью загрузки и безупречной адаптивностью на всех устройствах." } },
        { id: 4, date: "2026-11-10", img: "images/blog/blog-4.png", title: { uz: "Web Ilovalarni Kiberhujumlardan Himoyalash Asoslari", en: "Essentials of Protecting Web Apps from Cyber Attacks", ru: "Основы защиты веб-приложений от кибератак" }, summary: { uz: "XSS, SQL Injection va zaif parollardan himoyalanish bo‘yicha amaliy tavsiyalar.", en: "Practical defenses against XSS, SQL injection, and weak authentication.", ru: "Практические методы защиты от XSS, SQL-инъекций и утечек данных." }, content: { uz: "Har bir veb-dasturchi foydalanuvchi kiritgan ma’lumotlarni tekshirish (validation), HTTPS dan foydalanish va xavfsiz autentifikatsiya qoidalarini bilishi shart.", en: "Every developer must understand input validation, parameterized SQL queries, HTTPS encryption, and secure session handling.", ru: "Каждый разработчик должен знать правила валидации входных данных, защиты от SQL-инъекций и безопасной аутентификации." } },
        { id: 5, date: "2026-11-02", img: "images/blog/blog-5.png", title: { uz: "Noldan IT Kasbiga Kirish: Junior Dasturchi Uchun Yo‘l Xaritasi", en: "Entering IT from Scratch: Roadmap for Junior Developers", ru: "Вход в IT с нуля: дорожная карта Junior-разработчика" }, summary: { uz: "Birinchi ishga kirishgacha bo‘lgan 6 oylik aniq reja va portfolio tuzish bo‘yicha maslahatlar.", en: "A clear 6-month study plan and portfolio strategy to land your first tech role.", ru: "Чёткий план обучения на 6 месяцев и советы по созданию портфолио." }, content: { uz: "Nazariyani darhol amaliyot bilan mustahkamlang, GitHub profilingizni faol yuriting va kamida 3-4 ta to‘liq ishlaydigan loyiha yarating.", en: "Pair every concept with hands-on coding, keep an active GitHub profile, and build 3 to 4 complete deployed projects.", ru: "Закрепляйте теорию практикой, активно ведите GitHub и создайте 3-4 полноценных рабочих проекта." } },
        { id: 6, date: "2026-10-25", img: "images/blog/blog-6.png", title: { uz: "META IT SCHOOL O‘quvchilari Hackathon 2026 G‘olibi Bo‘ldi", en: "META IT SCHOOL Students Win Hackathon 2026", ru: "Студенты META IT SCHOOL победили на Hackathon 2026" }, summary: { uz: "Akademiyamiz jamoasi 48 soat ichida sun’iy intellektga asoslangan ta’lim platformasi yaratdi.", en: "Our academy team built an AI-assisted education platform within 48 hours.", ru: "Команда нашей академии за 48 часов создала образовательную платформу на базе ИИ." }, content: { uz: "Jamoamiz tarkibida Frontend, Backend va UI/UX yo‘nalishi o‘quvchilari birgalikda ishlab, hakamlar hay’atining eng yuqori bahosini qo‘lga kiritishdi.", en: "Students from Frontend, Backend, and UI/UX tracks collaborated to deliver a working prototype that earned top honors.", ru: "Студенты направлений Frontend, Backend и UI/UX объединились в команду и завоевали первое место." } },
        { id: 7, date: "2026-10-15", img: "images/blog/blog-7.png", title: { uz: "Git va Jamoaviy Ishlash Madaniyati", en: "Git Workflows and Team Collaboration", ru: "Git и культура командной разработки" }, summary: { uz: "Branching strategiyalari, Pull Request va Code Review jarayonlarini to‘g‘ri tashkil etish.", en: "Structuring Git branches, Pull Requests, and constructive code reviews.", ru: "Организация веток в Git, Pull Request и эффективного Code Review." }, content: { uz: "Real IT kompaniyalarda dasturchilar yakka emas, jamoa bo‘lib ishlashadi. Git vositasini mukammal bilish ishga kirishda katta ustunlik beradi.", en: "In real tech teams, collaboration via Git branches and pull requests is daily routine. Mastering Git early sets you apart.", ru: "В реальных IT-компаниях разработка ведётся в команде. Уверенное владение Git даёт огромное преимущество на старте." } },
        { id: 8, date: "2026-10-05", img: "images/blog/blog-8.png", title: { uz: "UI/UX Dizaynda Foydalanuvchi Psixologiyasi", en: "User Psychology in UI/UX Design", ru: "Психология пользователя в UI/UX дизайне" }, summary: { uz: "Ranglar tanlovi, tipografika va qulay navigatsiya foydalanuvchi qaroriga qanday ta’sir qiladi?", en: "How color hierarchy, typography, and intuitive navigation shape user trust.", ru: "Как выбор цветов, типографика и удобная навигация влияют на доверие пользователей." }, content: { uz: "Yaxshi dizayn foydalanuvchini o‘ylantirmaydi — u kerakli tugma va ma’lumotni bir zumda topadi.", en: "Great design removes friction so users find key actions and information effortlessly.", ru: "Хороший дизайн не заставляет пользователя думать — он мгновенно находит нужную информацию." } }
    ];

    const reviewsData = [
        { name: "Kamronbek Yuldashev", course: "Full Stack Development", rating: 5, img: "images/students/student-1.png", text: { uz: "META IT SCHOOL menga noldan dasturlashni o‘rgatdi. Ustozlar har bir savolga erinmasdan javob berishadi va amaliy loyihalar juda ko‘p.", en: "META IT SCHOOL taught me programming from zero. Mentors explain every detail clearly and focus heavily on real projects.", ru: "META IT SCHOOL научила меня программированию с нуля. Наставники подробно объясняют каждую тему, очень много практики." } },
        { name: "Nilufar Sobirova", course: "UI/UX Design", rating: 5, img: "images/students/student-2.png", text: { uz: "Figma va dizayn tizimlari bo‘yicha kuchli bilim oldim. Kurs yakunida o‘zimning 5 ta loyihadan iborat portfoliom tayyor bo‘ldi.", en: "I gained strong skills in Figma and design systems. By graduation, I had a complete portfolio of 5 real projects.", ru: "Получила сильные знания по Figma и дизайн-системам. К концу курса собрала портфолио из 5 проектов." } },
        { name: "Dostonbek Rahmonov", course: "Python Programming", rating: 5, img: "images/students/student-3.png", text: { uz: "Darslar juda tushunarli va tizimli tashkil etilgan. Qisqa vaqt ichida Telegram botlar va Django veb-ilovalar yozishni o‘rgandim.", en: "Lessons are well-structured and easy to follow. I quickly learned to build Telegram bots and Django web applications.", ru: "Занятия отлично структурированы. За короткое время научился создавать Telegram-ботов и веб-приложения на Django." } },
        { name: "Shahzoda Mirzayeva", course: "Frontend Development", rating: 5, img: "images/students/student-4.png", text: { uz: "HTML, CSS, JavaScript va React texnologiyalarini amaliy mashqlar orqali o‘zlashtirdim. Akademiya muhiti juda ilhomlantiruvchi!", en: "I mastered HTML, CSS, JavaScript, and React through hands-on coding. The academy atmosphere is truly inspiring!", ru: "Освоила HTML, CSS, JavaScript и React на практике. Атмосфера в академии очень мотивирующая!" } },
        { name: "Umidjon Qodirov", course: "Cyber Security", rating: 5, img: "images/students/student-5.png", text: { uz: "Tarmoq xavfsizligi va Linux tizimlari bo‘yicha real laboratoriya mashg‘ulotlari menga juda katta tajriba berdi.", en: "Hands-on labs in network security and Linux administration gave me invaluable practical experience.", ru: "Практические лаборатории по сетевой безопасности и Linux дали мне огромный опыт." } },
        { name: "Munisa Tursunova", course: "Data Science", rating: 5, img: "images/students/student-6.png", text: { uz: "Python va SQL yordamida ma’lumotlarni tahlil qilishni o‘rgandim. Ustozimiz har bir darsni hayotiy misollar bilan tushuntirdi.", en: "Learned data analysis with Python and SQL. Our mentor explained every concept with real-world datasets.", ru: "Научилась анализировать данные с помощью Python и SQL. Преподаватель объяснял всё на реальных примерах." } }
    ];

    const faqData = [
        { q: { uz: "Kurslar qancha davom etadi?", en: "How long do the courses last?", ru: "Сколько длятся курсы?" }, a: { uz: "Yo‘nalishga qarab kurslar 2 oydan 9 oygacha davom etadi. Haftada 3 kun 2 soatdan amaliy darslar o‘tiladi.", en: "Depending on the track, courses last from 2 to 9 months with 3 sessions per week.", ru: "В зависимости от направления курсы длятся от 2 до 9 месяцев. Занятия проходят 3 раза в неделю по 2 часа." } },
        { q: { uz: "Darslar qanday o‘tiladi?", en: "How are classes conducted?", ru: "Как проходят занятия?" }, a: { uz: "Darslar 80% amaliyot va 20% nazariya shaklida o‘tiladi. Har bir mavzuda real kod yoziladi va uyga vazifalar mentor tomonidan tekshiriladi.", en: "Classes follow an 80% practice and 20% theory approach with live coding and mentor code reviews.", ru: "Занятия проходят в формате 80% практики и 20% теории с разбором кода наставником." } },
        { q: { uz: "Boshlovchilar ham qatnashishi mumkinmi?", en: "Can complete beginners join?", ru: "Могут ли учиться новички без опыта?" }, a: { uz: "Albatta! Ko‘pchilik kurslarimiz noldan boshlanadi. Agar kompyuterdan foydalanishda tajribangiz kam bo‘lsa, 'Computer Literacy' kursidan boshlashingiz mumkin.", en: "Absolutely! Most courses start from scratch, and we also offer a Computer Literacy foundation course.", ru: "Конечно! Большинство курсов начинаются с нуля. Также доступен базовый курс компьютерной грамотности." } },
        { q: { uz: "Kurs narxlari qancha?", en: "What are the course prices?", ru: "Какова стоимость курсов?" }, a: { uz: "Kurs narxlari yo‘nalish va davomiylikka qarab oyiga 500 000 so‘mdan 1 900 000 so‘mgacha (demo narxlar). Yuqoridagi kurslar bo‘limida aniq narxlarni ko‘rishingiz mumkin.", en: "Monthly tuition ranges from 500,000 UZS to 1,900,000 UZS (demo pricing) depending on the program.", ru: "Стоимость обучения составляет от 500 000 до 1 900 000 сум в месяц (демо-цены) в зависимости от курса." } },
        { q: { uz: "Kursni bitirgach sertifikat beriladimi?", en: "Do graduates receive a certificate?", ru: "Выдаётся ли сертификат после окончания?" }, a: { uz: "Ha, kursni muvaffaqiyatli tamomlab, bitiruv loyihasini himoya qilgan barcha o‘quvchilarga META IT SCHOOL sertifikati topshiriladi.", en: "Yes, students who complete the curriculum and defend their capstone project receive a META IT SCHOOL certificate.", ru: "Да, всем выпускникам, успешно защитившим итоговый проект, вручается сертификат META IT SCHOOL." } },
        { q: { uz: "Online o‘qish imkoniyati bormi?", en: "Is online learning available?", ru: "Есть ли возможность онлайн-обучения?" }, a: { uz: "Ha, akademiyamizda ham oflayn (kampusda), ham jonli online formatda o‘qish imkoniyati mavjud.", en: "Yes, we offer both on-campus offline classes and live interactive online groups.", ru: "Да, в нашей академии доступно как оффлайн-обучение в кампусе, так и живой онлайн-формат." } },
        { q: { uz: "Qanday ro‘yxatdan o‘tiladi?", en: "How do I register for a course?", ru: "Как записаться на курс?" }, a: { uz: "Saytning yuqori qismidagi 'Ro‘yxatdan o‘tish' tugmasini bosing yoki istalgan kurs kartochkasidagi 'Kursga yozilish' tugmasi orqali ariza qoldiring.", en: "Click 'Register' in the top navigation bar or click 'Enroll Now' on any course card.", ru: "Нажмите кнопку «Регистрация» в верхней панели или кнопку «Записаться» на карточке любого курса." } },
        { q: { uz: "Bepul konsultatsiya bormi?", en: "Is there a free consultation?", ru: "Есть ли бесплатная консультация?" }, a: { uz: "Ha! 'Bepul konsultatsiya' bo‘limida telefon raqamingizni qoldiring — mutaxassislarimiz sizga mos yo‘nalishni tanlashda bepul yordam berishadi.", en: "Yes! Submit your phone number in the Free Consultation section and our advisors will guide you.", ru: "Да! Оставьте номер телефона в разделе «Бесплатная консультация», и наши специалисты помогут с выбором." } }
    ];

    // ----------------------------------------------------------------------
    // 3. STATE MANAGEMENT (localStorage)
    // ----------------------------------------------------------------------
    let currentLang = localStorage.getItem("meta_lang") || "uz";
    let currentTheme = localStorage.getItem("meta_theme") || "light";
    let quizIndex = 0;
    let userQuizAnswers = new Array(quizQuestions.length).fill(null);

    // ----------------------------------------------------------------------
    // 4. THEME (DARK / LIGHT MODE)
    // ----------------------------------------------------------------------
    function applyTheme(theme) {
        $("html").attr("data-theme", theme);
        localStorage.setItem("meta_theme", theme);
        if (theme === "dark") {
            $("#themeIcon").removeClass("bi-moon-stars-fill").addClass("bi-sun-fill");
        } else {
            $("#themeIcon").removeClass("bi-sun-fill").addClass("bi-moon-stars-fill");
        }
    }

    applyTheme(currentTheme);

    $("#themeToggle").on("click", function () {
        currentTheme = currentTheme === "light" ? "dark" : "light";
        applyTheme(currentTheme);
    });

    // ----------------------------------------------------------------------
    // 5. LANGUAGE SWITCHING (UZ / EN / RU)
    // ----------------------------------------------------------------------
    function formatPrice(num) {
        return num.toString().replace(/\B(?=(\d{3})+(?!\d))/g, " ") + " UZS";
    }

    function applyLanguage(lang) {
        currentLang = lang;
        localStorage.setItem("meta_lang", lang);
        $("#languageSelector").val(lang);
        $("html").attr("lang", lang);

        const dict = i18n[lang];
        $("[data-i18n]").each(function () {
            const key = $(this).data("i18n");
            if (dict[key]) {
                $(this).text(dict[key]);
            }
        });

        $("[data-i18n-placeholder]").each(function () {
            const key = $(this).data("i18n-placeholder");
            if (dict[key]) {
                $(this).attr("placeholder", dict[key]);
            }
        });

        renderCourses();
        renderTeachers();
        renderStudents();
        renderResults();
        renderBlog();
        renderReviews();
        renderFAQ();
        renderQuizQuestion();
    }

    $("#languageSelector").on("change", function () {
        applyLanguage($(this).val());
    });

    // Populate all course select dropdowns
    function populateCourseDropdowns() {
        const $dropdowns = $(".course-dropdown");
        $dropdowns.empty();
        coursesData.forEach(c => {
            $dropdowns.append(`<option value="${c.title}">${c.title}</option>`);
        });
    }
    populateCourseDropdowns();

    // ----------------------------------------------------------------------
    // 6. RENDER COURSES (SEARCH, FILTER, SORT & DETAILS MODAL)
    // ----------------------------------------------------------------------
    function renderCourses() {
        const searchVal = $("#courseSearchInput").val().toLowerCase().trim();
        const catVal = $("#courseCategoryFilter").val();
        const sortVal = $("#courseSortSelect").val();
        const dict = i18n[currentLang];

        let filtered = coursesData.filter(course => {
            const matchesCat = catVal === "all" || course.category === catVal;
            const inTitle = course.title.toLowerCase().includes(searchVal);
            const inTech = course.tech.some(t => t.toLowerCase().includes(searchVal));
            const inDesc = course.desc[currentLang].toLowerCase().includes(searchVal);
            return matchesCat && (inTitle || inTech || inDesc);
        });

        if (sortVal === "price-asc") {
            filtered.sort((a, b) => a.price - b.price);
        } else if (sortVal === "price-desc") {
            filtered.sort((a, b) => b.price - a.price);
        }

        const $grid = $("#coursesGrid");
        $grid.empty();

        if (filtered.length === 0) {
            $("#noCoursesMsg").removeClass("d-none");
            return;
        }
        $("#noCoursesMsg").addClass("d-none");

        filtered.forEach(course => {
            const techBadges = course.tech.slice(0, 3).map(t => `<span class="course-tech-badge">${t}</span>`).join(" ");
            const cardHtml = `
                <div class="col-md-6 col-lg-4 col-xl-3">
                    <div class="course-card">
                        <img src="${course.img}" alt="${course.title} kursi rasmi" class="course-card-img">
                        <div class="course-card-body">
                            <div class="d-flex justify-content-between align-items-center small text-muted mb-2">
                                <span><i class="bi bi-clock me-1"></i>${course.duration[currentLang]}</span>
                                <span><i class="bi bi-bar-chart me-1"></i>${course.level[currentLang]}</span>
                            </div>
                            <h5 class="fw-bold mb-2">${course.title}</h5>
                            <p class="small mb-3 flex-grow-1">${course.desc[currentLang]}</p>
                            <div class="d-flex flex-wrap gap-1 mb-3">${techBadges}</div>
                            <div class="d-flex justify-content-between align-items-center pt-2 border-top mb-3">
                                <span class="course-price-tag">${formatPrice(course.price)}</span>
                            </div>
                            <div class="d-flex gap-2">
                                <button type="button" class="btn btn-sm meta-btn-outline flex-fill btn-course-detail" data-id="${course.id}">${dict.btn_details}</button>
                                <button type="button" class="btn btn-sm meta-btn-primary flex-fill btn-course-enroll" data-course="${course.title}">${dict.btn_enroll}</button>
                            </div>
                        </div>
                    </div>
                </div>
            `;
            $grid.append(cardHtml);
        });
    }

    $("#courseSearchInput").on("input", renderCourses);
    $("#courseCategoryFilter, #courseSortSelect").on("change", renderCourses);

    // Open Course Details Modal
    $(document).on("click", ".btn-course-detail", function () {
        const id = Number($(this).data("id"));
        const course = coursesData.find(c => c.id === id);
        if (!course) return;

        $("#detailCourseTitle").text(course.title);
        $("#detailCourseImg").attr("src", course.img).attr("alt", course.title);
        $("#detailCourseDuration").text(course.duration[currentLang]);
        $("#detailCourseLevel").text(course.level[currentLang]);
        $("#detailCoursePrice").text(formatPrice(course.price));
        $("#detailCourseDesc").text(course.desc[currentLang]);

        const $techBox = $("#detailCourseTech").empty();
        course.tech.forEach(t => $techBox.append(`<span class="course-tech-badge">${t}</span>`));

        const $syllabus = $("#detailCourseSyllabus").empty();
        const modules = currentLang === "uz"
            ? ["1-bosqich: Asosiy tushunchalar va muhitni sozlash", "2-bosqich: Amaliy mashqlar va arxitektura", "3-bosqich: Real loyiha ishlab chiqish va GitHub portfolio"]
            : currentLang === "en"
            ? ["Module 1: Core Fundamentals & Environment Setup", "Module 2: Hands-on Practice & Architecture", "Module 3: Capstone Real-World Project & Portfolio"]
            : ["Этап 1: Базовые концепции и настройка среды", "Этап 2: Практические задания и архитектура", "Этап 3: Разработка реального проекта и портфолио"];
        modules.forEach(m => $syllabus.append(`<li>${m}</li>`));

        $("#detailEnrollBtn").data("course", course.title);
        new bootstrap.Modal(document.getElementById("courseDetailModal")).show();
    });

    $("#detailEnrollBtn").on("click", function () {
        const courseName = $(this).data("course");
        bootstrap.Modal.getInstance(document.getElementById("courseDetailModal")).hide();
        openEnrollModal(courseName);
    });

    $(document).on("click", ".btn-course-enroll", function () {
        openEnrollModal($(this).data("course"));
    });

    function openEnrollModal(courseName) {
        $("#enrollCourseSelect").val(courseName);
        $("#enrollFeedback").addClass("d-none").empty();
        new bootstrap.Modal(document.getElementById("enrollModal")).show();
    }

    // ----------------------------------------------------------------------
    // 7. RENDER TEACHERS, STUDENTS, RESULTS, BLOG, REVIEWS, FAQ
    // ----------------------------------------------------------------------
    function renderTeachers() {
        const $grid = $("#teachersGrid").empty();
        teachersData.forEach(t => {
            $grid.append(`
                <div class="col-sm-6 col-lg-4 col-xl-3">
                    <div class="person-card">
                        <img src="${t.img}" alt="${t.name}" class="person-card-img">
                        <div class="p-3">
                            <h5 class="fw-bold mb-1">${t.name}</h5>
                            <p class="small text-primary fw-semibold mb-2">${t.role[currentLang]}</p>
                            <p class="small mb-2">${t.bio[currentLang]}</p>
                            <div class="small text-muted border-top pt-2">
                                <div><i class="bi bi-briefcase me-1"></i>${t.exp}</div>
                                <div class="mt-1"><i class="bi bi-book me-1"></i>${t.courses}</div>
                            </div>
                        </div>
                    </div>
                </div>
            `);
        });
    }

    function renderStudents() {
        const $grid = $("#studentsGrid").empty();
        studentsData.forEach(s => {
            $grid.append(`
                <div class="col-md-6 col-lg-4">
                    <div class="person-card d-flex flex-column">
                        <img src="${s.img}" alt="${s.name}" class="person-card-img">
                        <div class="p-3 flex-grow-1">
                            <span class="badge bg-primary-subtle text-primary mb-2">${s.course}</span>
                            <h5 class="fw-bold mb-1">${s.name}</h5>
                            <p class="small mb-0">${s.achievement[currentLang]}</p>
                        </div>
                    </div>
                </div>
            `);
        });
    }

    function renderResults() {
        const $grid = $("#resultsGrid").empty();
        resultsData.forEach(r => {
            $grid.append(`
                <div class="col-md-6 col-lg-4">
                    <div class="course-card">
                        <img src="${r.img}" alt="${r.title}" class="course-card-img">
                        <div class="course-card-body">
                            <span class="course-tech-badge align-self-start mb-2">${r.cat}</span>
                            <h5 class="fw-bold mb-2">${r.title}</h5>
                            <p class="small mb-0">${r.desc[currentLang]}</p>
                        </div>
                    </div>
                </div>
            `);
        });
    }

    function renderBlog() {
        const $grid = $("#blogGrid").empty();
        const dict = i18n[currentLang];
        blogPosts.forEach(post => {
            $grid.append(`
                <div class="col-md-6 col-lg-3">
                    <div class="course-card">
                        <img src="${post.img}" alt="${post.title[currentLang]}" class="course-card-img">
                        <div class="course-card-body">
                            <small class="text-muted mb-1"><i class="bi bi-calendar3 me-1"></i>${post.date}</small>
                            <h6 class="fw-bold mb-2">${post.title[currentLang]}</h6>
                            <p class="small flex-grow-1 mb-3">${post.summary[currentLang]}</p>
                            <button type="button" class="btn btn-sm meta-btn-outline btn-blog-detail" data-id="${post.id}">${dict.btn_details}</button>
                        </div>
                    </div>
                </div>
            `);
        });
    }

    $(document).on("click", ".btn-blog-detail", function () {
        const id = Number($(this).data("id"));
        const post = blogPosts.find(b => b.id === id);
        if (!post) return;

        $("#blogModalTitle").text(post.title[currentLang]);
        $("#blogModalImg").attr("src", post.img).attr("alt", post.title[currentLang]);
        $("#blogModalDate").text(post.date);
        $("#blogModalBody").html(`<p>${post.summary[currentLang]}</p><p>${post.content[currentLang]}</p>`);
        new bootstrap.Modal(document.getElementById("blogDetailModal")).show();
    });

    function renderReviews() {
        const $grid = $("#reviewsGrid").empty();
        reviewsData.forEach(rev => {
            const stars = '<i class="bi bi-star-fill text-warning"></i>'.repeat(rev.rating);
            $grid.append(`
                <div class="col-md-6 col-lg-4">
                    <div class="meta-card p-4 h-100 d-flex flex-column">
                        <div class="d-flex align-items-center gap-3 mb-3">
                            <img src="${rev.img}" alt="${rev.name}" width="54" height="54" class="rounded-circle object-fit-cover">
                            <div>
                                <h6 class="fw-bold mb-0">${rev.name}</h6>
                                <small class="text-primary">${rev.course}</small>
                            </div>
                        </div>
                        <div class="mb-2">${stars}</div>
                        <p class="small mb-0 flex-grow-1">"${rev.text[currentLang]}"</p>
                    </div>
                </div>
            `);
        });
    }

    function renderFAQ() {
        const $acc = $("#faqAccordion").empty();
        faqData.forEach((item, idx) => {
            const collapseId = `faqCollapse${idx}`;
            const isFirst = idx === 0;
            $acc.append(`
                <div class="accordion-item">
                    <h2 class="accordion-header">
                        <button class="accordion-button ${isFirst ? "" : "collapsed"}" type="button" data-bs-toggle="collapse" data-bs-target="#${collapseId}">
                            ${item.q[currentLang]}
                        </button>
                    </h2>
                    <div id="${collapseId}" class="accordion-collapse collapse ${isFirst ? "show" : ""}" data-bs-parent="#faqAccordion">
                        <div class="accordion-body">${item.a[currentLang]}</div>
                    </div>
                </div>
            `);
        });
    }

    // ----------------------------------------------------------------------
    // 8. FREE 10-QUESTION IT QUIZ
    // ----------------------------------------------------------------------
    function renderQuizQuestion() {
        const total = quizQuestions.length;
        const current = quizQuestions[quizIndex];
        const answeredCount = userQuizAnswers.filter(a => a !== null).length;

        const qLabel = currentLang === "uz" ? "Savol" : currentLang === "en" ? "Question" : "Вопрос";
        $("#quizProgressText").text(`${qLabel} ${quizIndex + 1} / ${total}`);
        $("#quizAnsweredCount").text(`${answeredCount} / ${total}`);
        $("#quizProgressBar").css("width", `${((quizIndex + 1) / total) * 100}%`);

        $("#quizQuestionTitle").text(`${quizIndex + 1}. ${current.q[currentLang]}`);
        const $opts = $("#quizOptionsList").empty();

        current.options.forEach((optText, i) => {
            const isSelected = userQuizAnswers[quizIndex] === i ? "selected" : "";
            $opts.append(`
                <button type="button" class="quiz-option-btn ${isSelected}" data-opt="${i}">
                    <span class="fw-bold me-2">${String.fromCharCode(65 + i)}.</span> ${optText}
                </button>
            `);
        });

        $("#quizPrevBtn").prop("disabled", quizIndex === 0);
        if (quizIndex === total - 1) {
            $("#quizNextBtn").addClass("d-none");
            $("#quizSubmitBtn").removeClass("d-none");
        } else {
            $("#quizNextBtn").removeClass("d-none");
            $("#quizSubmitBtn").addClass("d-none");
        }
    }

    $(document).on("click", ".quiz-option-btn", function () {
        const selectedOpt = Number($(this).data("opt"));
        userQuizAnswers[quizIndex] = selectedOpt;
        renderQuizQuestion();
    });

    $("#quizPrevBtn").on("click", function () {
        if (quizIndex > 0) {
            quizIndex--;
            renderQuizQuestion();
        }
    });

    $("#quizNextBtn").on("click", function () {
        if (quizIndex < quizQuestions.length - 1) {
            quizIndex++;
            renderQuizQuestion();
        }
    });

    $("#quizSubmitBtn").on("click", function () {
        let correct = 0;
        quizQuestions.forEach((item, idx) => {
            if (userQuizAnswers[idx] === item.answer) correct++;
        });
        const wrong = quizQuestions.length - correct;
        const percent = Math.round((correct / quizQuestions.length) * 100);

        $("#quizQuestionArea").addClass("d-none");
        $("#quizResultArea").removeClass("d-none");
        $("#quizScorePercent").text(`${percent}%`);
        $("#quizCorrectCount").text(correct);
        $("#quizWrongCount").text(wrong);

        const summaryMsg = currentLang === "uz"
            ? `Siz ${quizQuestions.length} ta savoldan ${correct} tasiga to‘g‘ri javob berdingiz.`
            : currentLang === "en"
            ? `You answered ${correct} out of ${quizQuestions.length} questions correctly.`
            : `Вы правильно ответили на ${correct} из ${quizQuestions.length} вопросов.`;
        $("#quizResultSummary").text(summaryMsg);
    });

    $("#quizRestartBtn").on("click", function () {
        quizIndex = 0;
        userQuizAnswers = new Array(quizQuestions.length).fill(null);
        $("#quizResultArea").addClass("d-none");
        $("#quizQuestionArea").removeClass("d-none");
        renderQuizQuestion();
    });

    // ----------------------------------------------------------------------
    // 9. AUTHENTICATION, DEMO PERSONAL CABINET & FORMS (localStorage)
    // ----------------------------------------------------------------------
    function showAlert($el, type, msg) {
        $el.removeClass("d-none alert-success alert-danger alert-info")
           .addClass(`alert alert-${type} py-2 small`)
           .text(msg);
    }

    function updateAuthUI() {
        const userJson = localStorage.getItem("meta_current_user");
        if (userJson) {
            const user = JSON.parse(userJson);
            $("#authGuestGroup").addClass("d-none").removeClass("d-flex");
            $("#authUserGroup").removeClass("d-none").addClass("d-flex");
            $("#navUserName").text(user.firstName);

            // Populate cabinet fields
            $("#cabFirstName").val(user.firstName);
            $("#cabLastName").val(user.lastName);
            $("#cabPhone").val(user.phone);
            $("#cabCourse").val(user.course);

            const enrolled = JSON.parse(localStorage.getItem("meta_enrollments") || "[]");
            const $list = $("#cabinetCoursesList").empty();
            $list.append(`<li class="list-group-item d-flex justify-content-between align-items-center"><span>${user.course}</span><span class="badge bg-primary">Asosiy</span></li>`);
            enrolled.forEach(item => {
                if (item.course !== user.course) {
                    $list.append(`<li class="list-group-item">${item.course}</li>`);
                }
            });
        } else {
            $("#authUserGroup").addClass("d-none").removeClass("d-flex");
            $("#authGuestGroup").removeClass("d-none").addClass("d-flex");
        }
    }

    updateAuthUI();

    // Registration Form
    $("#registerForm").on("submit", function (e) {
        e.preventDefault();
        const dict = i18n[currentLang];
        const firstName = $("#regFirstName").val().trim();
        const lastName = $("#regLastName").val().trim();
        const phone = $("#regPhone").val().trim();
        const email = $("#regEmail").val().trim();
        const course = $("#regCourse").val();
        const pass = $("#regPassword").val();
        const confirmPass = $("#regConfirmPassword").val();
        const $fb = $("#registerFeedback");

        if (!firstName || !lastName || phone.length < 7 || !email.includes("@")) {
            showAlert($fb, "danger", dict.msg_fill_all);
            return;
        }
        if (pass.length < 6 || pass !== confirmPass) {
            showAlert($fb, "danger", dict.msg_pass_mismatch);
            return;
        }

        const userObj = { firstName, lastName, phone, email, course, pass };
        localStorage.setItem("meta_registered_user", JSON.stringify(userObj));
        localStorage.setItem("meta_current_user", JSON.stringify(userObj));

        showAlert($fb, "success", dict.msg_reg_success);
        updateAuthUI();

        setTimeout(() => {
            bootstrap.Modal.getInstance(document.getElementById("registerModal")).hide();
            this.reset();
            $fb.addClass("d-none");
            new bootstrap.Modal(document.getElementById("cabinetModal")).show();
        }, 900);
    });

    // Login Form
    $("#loginForm").on("submit", function (e) {
        e.preventDefault();
        const dict = i18n[currentLang];
        const idInput = $("#loginIdentifier").val().trim();
        const passInput = $("#loginPassword").val();
        const $fb = $("#loginFeedback");

        const savedJson = localStorage.getItem("meta_registered_user");
        if (!savedJson) {
            showAlert($fb, "danger", dict.msg_login_fail);
            return;
        }

        const savedUser = JSON.parse(savedJson);
        if ((savedUser.email === idInput || savedUser.phone === idInput) && savedUser.pass === passInput) {
            localStorage.setItem("meta_current_user", JSON.stringify(savedUser));
            showAlert($fb, "success", dict.msg_login_success);
            updateAuthUI();
            setTimeout(() => {
                bootstrap.Modal.getInstance(document.getElementById("loginModal")).hide();
                this.reset();
                $fb.addClass("d-none");
                new bootstrap.Modal(document.getElementById("cabinetModal")).show();
            }, 800);
        } else {
            showAlert($fb, "danger", dict.msg_login_fail);
        }
    });

    $("#forgotPasswordLink").on("click", function (e) {
        e.preventDefault();
        showAlert($("#loginFeedback"), "info", i18n[currentLang].msg_forgot_demo);
    });

    // Edit Profile in Cabinet
    $("#cabinetEditForm").on("submit", function (e) {
        e.preventDefault();
        const userJson = localStorage.getItem("meta_current_user");
        if (!userJson) return;
        const user = JSON.parse(userJson);
        user.firstName = $("#cabFirstName").val().trim() || user.firstName;
        user.lastName = $("#cabLastName").val().trim() || user.lastName;
        user.phone = $("#cabPhone").val().trim() || user.phone;
        user.course = $("#cabCourse").val();

        localStorage.setItem("meta_current_user", JSON.stringify(user));
        localStorage.setItem("meta_registered_user", JSON.stringify(user));
        updateAuthUI();
        showAlert($("#cabinetFeedback"), "success", i18n[currentLang].btn_save_profile + " ✓");
    });

    // Logout
    $("#logoutBtn").on("click", function () {
        localStorage.removeItem("meta_current_user");
        updateAuthUI();
        bootstrap.Modal.getInstance(document.getElementById("cabinetModal")).hide();
    });

    // Course Enrollment Form
    $("#courseEnrollForm").on("submit", function (e) {
        e.preventDefault();
        const dict = i18n[currentLang];
        const firstName = $("#enrollFirstName").val().trim();
        const lastName = $("#enrollLastName").val().trim();
        const phone = $("#enrollPhone").val().trim();
        const email = $("#enrollEmail").val().trim();
        const course = $("#enrollCourseSelect").val();
        const $fb = $("#enrollFeedback");

        if (!firstName || !lastName || phone.length < 7 || !email.includes("@")) {
            showAlert($fb, "danger", dict.msg_fill_all);
            return;
        }

        const enrollments = JSON.parse(localStorage.getItem("meta_enrollments") || "[]");
        enrollments.push({ firstName, lastName, phone, email, course, date: new Date().toISOString() });
        localStorage.setItem("meta_enrollments", JSON.stringify(enrollments));
        updateAuthUI();

        showAlert($fb, "success", dict.msg_enroll_success);
        this.reset();
    });

    // Consultation Form
    $("#consultationForm").on("submit", function (e) {
        e.preventDefault();
        const dict = i18n[currentLang];
        const name = $("#consultName").val().trim();
        const phone = $("#consultPhone").val().trim();
        const $fb = $("#consultFeedback");

        if (!name || phone.length < 7) {
            showAlert($fb, "danger", dict.msg_fill_all);
            return;
        }

        showAlert($fb, "success", dict.msg_consult_success);
        this.reset();
    });

    // Contact Message Form
    $("#contactMessageForm").on("submit", function (e) {
        e.preventDefault();
        const dict = i18n[currentLang];
        const name = $("#contactName").val().trim();
        const email = $("#contactEmail").val().trim();
        const subject = $("#contactSubject").val().trim();
        const message = $("#contactMessage").val().trim();
        const $fb = $("#contactFeedback");

        if (!name || !email.includes("@") || !subject || !message) {
            showAlert($fb, "danger", dict.msg_fill_all);
            return;
        }

        showAlert($fb, "success", dict.msg_contact_success);
        this.reset();
    });

    // Close mobile navbar on link click
    $(".navbar-nav .nav-link").on("click", function () {
        $(".navbar-nav .nav-link").removeClass("active");
        $(this).addClass("active");
        const navCollapse = document.getElementById("navbarNav");
        if (navCollapse.classList.contains("show")) {
            bootstrap.Collapse.getInstance(navCollapse).hide();
        }
    });

    // Initial Render
    applyLanguage(currentLang);
});
