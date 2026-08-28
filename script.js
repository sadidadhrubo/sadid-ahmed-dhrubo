const tablinks = document.getElementsByClassName("tab-links");
const tabcontents = document.getElementsByClassName("tab-contents");

function opentab(event, tabname) {
    for (let tablink of tablinks) {
        tablink.classList.remove("active-link");
    }
    for (let tabcontent of tabcontents) {
        tabcontent.classList.remove("active-tab");
    }
    event.currentTarget.classList.add("active-link");
    document.getElementById(tabname).classList.add("active-tab");
}

const sideMenu = document.getElementById("sidemenu");

function openmenu() {
    sideMenu.classList.add("active");
}

function closemenu() {
    sideMenu.classList.remove("active");
}

const scriptURL = 'https://script.google.com/macros/s/AKfycbyOiPFJtoxI7Bh6IV7eQXQyCltGGC7htk5dKni_p3CVNXO0CPCqdMZt8tpxzn1kEYI/exec';
const form = document.forms['submit-to-google-sheet'];
const msg = document.getElementById("msg");

form.addEventListener('submit', e => {
    e.preventDefault();
    fetch(scriptURL, { method: 'POST', body: new FormData(form)})
        .then(response => {
            msg.innerHTML = "Message sent successfully";
            setTimeout(function() {
                msg.innerHTML = "";
            }, 5000);
            form.reset();
        })
        .catch(error => console.error('Error!', error.message));
});

const translations = {
    en: {
        nav_home: "Home",
        nav_about: "About",
        nav_research: "Research",
        nav_projects: "Projects",
        nav_contact: "Contact",
        hero_badge: "Biomedical Engineer",
        hero_title_pre: "Hi, I am",
        hero_title_name: "Sadid Ahmed Dhrubo",
        hero_desc: "Fourth-year undergraduate from Bangladesh specializing in machine learning, image processing, and point-of-care diagnostic devices.",
        btn_contact: "Contact Me",
        btn_discover: "Discover More",
        about_title: "About Me",
        about_desc: "My work centers on the intersection of software and clinical diagnostics. I have built optical imaging setups utilizing microcontrollers, global shutter cameras, and computer vision pipelines to develop accessible healthcare solutions.",
        tab_skills: "Skills",
        tab_education: "Education",
        tab_cert: "Certifications",
        research_title: "Clinical Research",
        projects_title: "Technical Projects",
        contact_title: "Contact Me",
        download_cv: "Download CV",
        form_name: "Your Name",
        form_email: "Your Email",
        form_msg: "Your Message",
        form_submit: "Submit",
        footer_text: "Copyright © Sadid Ahmed Dhrubo."
    },
    jp: {
        nav_home: "ホーム",
        nav_about: "プロフィール",
        nav_research: "研究実績",
        nav_projects: "プロジェクト",
        nav_contact: "お問い合わせ",
        hero_badge: "生体医工学専攻",
        hero_title_pre: "こんにちは、",
        hero_title_name: "サディド・アフメド・ドルボです",
        hero_desc: "バングラデシュ出身の大学4年生です。機械学習、画像処理、ポイント・オブ・ケア診断機器の開発を専門としています。",
        btn_contact: "お問い合わせ",
        btn_discover: "詳しく見る",
        about_title: "プロフィール",
        about_desc: "ソフトウェアと臨床診断の融合領域を中心に研究しています。マイクロコントローラ、グローバルシャッターカメラ、コンピュータビジョン・パイプラインを活用した光学イメージングシステムを開発し、より多くの人が利用できる医療ソリューションの実現に取り組んでいます。",
        tab_skills: "スキル",
        tab_education: "学歴",
        tab_cert: "資格・試験",
        research_title: "臨床研究",
        projects_title: "技術プロジェクト",
        contact_title: "お問い合わせ",
        download_cv: "履歴書をダウンロード",
        form_name: "お名前",
        form_email: "メールアドレス",
        form_msg: "メッセージ",
        form_submit: "送信",
        footer_text: "Copyright © Sadid Ahmed Dhrubo."
    }
};

let currentLang = 'en';

function toggleLanguage() {
    currentLang = currentLang === 'en' ? 'jp' : 'en';
    
    document.querySelectorAll('[data-i18n]').forEach(el => {
        const key = el.getAttribute('data-i18n');
        if (translations[currentLang][key]) {
            el.textContent = translations[currentLang][key];
        }
    });

    document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
        const key = el.getAttribute('data-i18n-placeholder');
        if (translations[currentLang][key]) {
            el.placeholder = translations[currentLang][key];
        }
    });

    document.getElementById('lang-toggle').textContent = currentLang === 'en' ? '日本語 / EN' : 'English / 日';
}