
/* =====================================
   UKHUWAH - JAVASCRIPT
   MEDIA PEMBELAJARAN INTERAKTIF PAI
===================================== */


/* =====================================
   1. NAVIGASI HALAMAN
===================================== */

function showPage(pageId) {
    document.querySelectorAll(".page").forEach(page => {
        page.classList.remove("active");
    });

    const selectedPage = document.getElementById(pageId);

    if (selectedPage) {
        selectedPage.classList.add("active");
    }

    document.getElementById("navMenu").classList.remove("show");

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

    if (pageId === "kuis" && !quizFinished) {
        loadQuestion();
    }
}

function toggleMenu() {
    document.getElementById("navMenu").classList.toggle("show");
}


/* =====================================
   2. STUDI KASUS INTERAKTIF
===================================== */

const cases = [
    {
        title: "Informasi tentang Teman",
        story: "Kamu menerima pesan WhatsApp dari teman yang mengatakan bahwa salah satu siswa di kelas melakukan perbuatan buruk. Pesan tersebut belum diketahui kebenarannya.",
        question: "Apa tindakan yang paling tepat?",
        options: [
            "Langsung membagikan pesan kepada teman lainnya.",
            "Mempercayai informasi tersebut tanpa bertanya.",
            "Memeriksa kebenaran informasi dan tidak menyebarkannya.",
            "Membicarakan informasi tersebut di grup kelas."
        ],
        answer: 2,
        explanation: "Benar! Kita harus melakukan tabayyun dengan memeriksa kebenaran informasi sebelum mempercayai atau menyebarkannya."
    },
    {
        title: "Membicarakan Keburukan Teman",
        story: "Saat istirahat, beberapa teman membicarakan kekurangan seorang siswa yang sedang tidak berada di kelas. Mereka mengajakmu ikut membicarakannya.",
        question: "Bagaimana sikap yang sebaiknya kamu lakukan?",
        options: [
            "Ikut membicarakan kekurangan teman.",
            "Mendengarkan dan menambahkan cerita.",
            "Menghindari pembicaraan tersebut dan mengingatkan teman dengan sopan.",
            "Menyebarkan cerita tersebut ke kelas lain."
        ],
        answer: 2,
        explanation: "Benar! Menghindari gibah dan mengingatkan teman secara santun merupakan bentuk akhlak terpuji."
    },
    {
        title: "Berita di Media Sosial",
        story: "Kamu melihat unggahan media sosial yang berisi berita mengejutkan tentang seorang guru. Namun, unggahan tersebut tidak mencantumkan sumber yang jelas.",
        question: "Apa yang sebaiknya kamu lakukan?",
        options: [
            "Langsung membagikan unggahan tersebut.",
            "Memeriksa sumber berita dan memastikan kebenarannya.",
            "Menambahkan komentar negatif.",
            "Menceritakannya kepada semua teman."
        ],
        answer: 1,
        explanation: "Benar! Tabayyun mengajarkan kita untuk meneliti informasi agar tidak menyebarkan berita yang salah."
    }
];

let currentCase = 0;
let caseAnswered = false;

function loadCase() {
    const item = cases[currentCase];

    const container = document.getElementById("caseContainer");

    container.innerHTML = `
        <div class="case-card">
            <span class="case-number">
                STUDI KASUS ${currentCase + 1}
            </span>

            <h2>${item.title}</h2>

            <p>${item.story}</p>

            <h2>${item.question}</h2>

            <div class="case-options">
                ${item.options.map((option, index) => `
                    <button class="case-option"
                        onclick="answerCase(${index})">
                        ${String.fromCharCode(65 + index)}. ${option}
                    </button>
                `).join("")}
            </div>

            <div class="case-feedback" id="caseFeedback"></div>
        </div>
    `;

    document.getElementById("caseProgress").textContent =
        `${currentCase + 1} / ${cases.length}`;

    document.getElementById("prevCase").disabled =
        currentCase === 0;

    document.getElementById("nextCase").textContent =
        currentCase === cases.length - 1
            ? "Ulangi Studi Kasus ↻"
            : "Selanjutnya →";

    caseAnswered = false;
}

function answerCase(index) {
    if (caseAnswered) return;

    caseAnswered = true;

    const item = cases[currentCase];
    const buttons = document.querySelectorAll(".case-option");

    buttons.forEach((button, i) => {
        button.disabled = true;

        if (i === item.answer) {
            button.classList.add("correct");
        } else if (i === index) {
            button.classList.add("wrong");
        }
    });

    const feedback = document.getElementById("caseFeedback");

    feedback.style.display = "block";

    if (index === item.answer) {
        feedback.innerHTML =
            "✅ <strong>Jawaban benar!</strong><br>" +
            item.explanation;
    } else {
        feedback.innerHTML =
            "❌ <strong>Jawaban belum tepat.</strong><br>" +
            "Jawaban yang benar adalah: " +
            item.options[item.answer] +
            "<br>" + item.explanation;
    }
}

function changeCase(direction) {
    if (currentCase === cases.length - 1 && direction === 1) {
        currentCase = 0;
    } else {
        currentCase += direction;
    }

    if (currentCase < 0) currentCase = 0;

    loadCase();
}


/* =====================================
   3. BANK SOAL KUIS
===================================== */

const questions = [
    {
        question: "Apa yang dimaksud dengan gibah?",
        options: [
            "Membicarakan kebaikan orang lain",
            "Membicarakan keburukan orang lain yang tidak disukainya",
            "Memberikan nasihat kepada teman",
            "Menyampaikan informasi yang benar"
        ],
        answer: 1,
        explanation: "Gibah adalah membicarakan sesuatu tentang orang lain yang tidak disukainya apabila ia mendengarnya."
    },
    {
        question: "Surah Al-Qur'an yang menjelaskan larangan gibah adalah...",
        options: [
            "QS. Al-Fatihah ayat 1",
            "QS. Al-Ikhlas ayat 2",
            "QS. Al-Hujurat ayat 12",
            "QS. An-Nas ayat 3"
        ],
        answer: 2,
        explanation: "QS. Al-Hujurat ayat 12 menjelaskan larangan berprasangka buruk, mencari kesalahan, dan menggunjing."
    },
    {
        question: "Apa pengertian tabayyun?",
        options: [
            "Menyebarkan berita secepat mungkin",
            "Memeriksa dan memastikan kebenaran informasi",
            "Membicarakan kekurangan orang lain",
            "Mempercayai semua berita"
        ],
        answer: 1,
        explanation: "Tabayyun adalah sikap memeriksa dan memastikan kebenaran suatu informasi."
    },
    {
        question: "Dalil tentang perintah melakukan tabayyun terdapat dalam...",
        options: [
            "QS. Al-Hujurat ayat 6",
            "QS. Al-Falaq ayat 1",
            "QS. Al-Kautsar ayat 2",
            "QS. Al-Ikhlas ayat 4"
        ],
        answer: 0,
        explanation: "QS. Al-Hujurat ayat 6 memerintahkan orang beriman untuk meneliti berita yang diterima."
    },
    {
        question: "Salah satu dampak negatif gibah adalah...",
        options: [
            "Mempererat persaudaraan",
            "Menambah rasa percaya",
            "Menimbulkan permusuhan",
            "Meningkatkan kepedulian"
        ],
        answer: 2,
        explanation: "Gibah dapat merusak hubungan sosial dan menimbulkan permusuhan."
    },
    {
        question: "Ketika menerima berita yang belum jelas, kita sebaiknya...",
        options: [
            "Langsung menyebarkannya",
            "Memeriksa kebenarannya terlebih dahulu",
            "Menambahkan cerita sendiri",
            "Mempercayainya begitu saja"
        ],
        answer: 1,
        explanation: "Kita harus melakukan tabayyun sebelum mempercayai dan menyebarkan informasi."
    },
    {
        question: "Berikut ini yang termasuk contoh perilaku menghindari gibah adalah...",
        options: [
            "Membicarakan kekurangan teman",
            "Menyebarkan rahasia teman",
            "Mengalihkan pembicaraan yang mengarah pada gibah",
            "Menceritakan kesalahan teman"
        ],
        answer: 2,
        explanation: "Mengalihkan pembicaraan dan mengingatkan teman secara santun merupakan sikap yang baik."
    },
    {
        question: "Mengapa tabayyun penting dilakukan?",
        options: [
            "Agar berita cepat tersebar",
            "Agar dapat menyalahkan orang lain",
            "Agar terhindar dari kesalahan akibat informasi yang tidak benar",
            "Agar mendapatkan banyak pengikut"
        ],
        answer: 2,
        explanation: "Tabayyun mencegah kesalahpahaman dan tindakan yang merugikan orang lain."
    },
    {
        question: "Contoh penerapan tabayyun di sekolah adalah...",
        options: [
            "Mempercayai gosip tentang teman",
            "Memastikan informasi kepada pihak terkait",
            "Menyebarkan rumor di grup kelas",
            "Menuduh teman tanpa bukti"
        ],
        answer: 1,
        explanation: "Memastikan informasi kepada pihak terkait merupakan contoh tabayyun."
    },
    {
        question: "Sikap yang tepat untuk menjaga ukhuwah Islamiyah adalah...",
        options: [
            "Saling menjatuhkan",
            "Menyebarkan keburukan orang lain",
            "Menjaga lisan dan memeriksa kebenaran informasi",
            "Membicarakan kesalahan teman"
        ],
        answer: 2,
        explanation: "Menjaga lisan dan membiasakan tabayyun membantu memelihara persaudaraan."
    }
];


/* =====================================
   4. SISTEM KUIS
===================================== */

let currentQuestion = 0;
let score = 0;
let answered = false;
let quizFinished = false;

function loadQuestion() {
    if (quizFinished) return;

    const question = questions[currentQuestion];

    document.getElementById("questionNumber").textContent =
        `SOAL ${currentQuestion + 1} DARI ${questions.length}`;

    document.getElementById("scoreLabel").textContent =
        `Skor: ${score}`;

    document.getElementById("progressFill").style.width =
        `${((currentQuestion + 1) / questions.length) * 100}%`;

    document.getElementById("questionText").textContent =
        question.question;

    document.getElementById("answerOptions").innerHTML =
        question.options.map((option, index) => `
            <button class="answer-option"
                onclick="checkAnswer(${index})">
                ${String.fromCharCode(65 + index)}. ${option}
            </button>
        `).join("");

    document.getElementById("quizFeedback").innerHTML = "";

    document.getElementById("nextQuestion").disabled = true;

    document.getElementById("nextQuestion").textContent =
        currentQuestion === questions.length - 1
            ? "Lihat Hasil →"
            : "Jawaban Selanjutnya →";

    answered = false;
}

function checkAnswer(selected) {
    if (answered) return;

    answered = true;

    const question = questions[currentQuestion];
    const buttons = document.querySelectorAll(".answer-option");

    buttons.forEach((button, index) => {
        button.disabled = true;

        if (index === question.answer) {
            button.classList.add("correct");
        } else if (index === selected) {
            button.classList.add("wrong");
        }
    });

    const feedback = document.getElementById("quizFeedback");

    if (selected === question.answer) {
        score += 10;

        feedback.innerHTML =
            "✅ <strong>Benar!</strong> " + question.explanation;

        feedback.style.color = "#087a50";
    } else {
        feedback.innerHTML =
            "❌ <strong>Belum tepat.</strong> " +
            "Jawaban benar: " +
            question.options[question.answer] +
            ". " + question.explanation;

        feedback.style.color = "#c04b3d";
    }

    document.getElementById("scoreLabel").textContent =
        `Skor: ${score}`;

    document.getElementById("nextQuestion").disabled = false;
}

function nextQuiz() {
    if (!answered) return;

    if (currentQuestion < questions.length - 1) {
        currentQuestion++;
        loadQuestion();
    } else {
        showResult();
    }
}


/* =====================================
   5. HASIL KUIS
===================================== */

function showResult() {
    quizFinished = true;

    document.getElementById("quizContainer").style.display = "none";

    const resultCard = document.getElementById("resultCard");

    resultCard.style.display = "block";

    document.getElementById("finalScore").textContent =
        score;

    let message = "";

    if (score >= 90) {
        message = "MasyaAllah! Luar biasa. Kamu sangat memahami materi gibah dan tabayyun.";
    } else if (score >= 70) {
        message = "Bagus! Pemahamanmu sudah baik. Terus tingkatkan pengetahuanmu.";
    } else if (score >= 50) {
        message = "Cukup baik. Pelajari kembali materi agar pemahamanmu semakin meningkat.";
    } else {
        message = "Tetap semangat! Yuk, pelajari kembali materi dan coba kerjakan kuis lagi.";
    }

    document.getElementById("resultMessage").textContent =
        message;
}

function restartQuiz() {
    currentQuestion = 0;
    score = 0;
    answered = false;
    quizFinished = false;

    document.getElementById("quizContainer").style.display = "block";
    document.getElementById("resultCard").style.display = "none";

    loadQuestion();
}


/* =====================================
   6. REFLEKSI PEMBELAJARAN
===================================== */

document.getElementById("reflectionForm").addEventListener(
    "submit",
    function(event) {
        event.preventDefault();

        const answers = this.querySelectorAll("textarea");

        let empty = false;

        answers.forEach(answer => {
            if (!answer.value.trim()) {
                empty = true;
            }
        });

        if (empty) {
            alert("Silakan lengkapi semua jawaban refleksi.");
            return;
        }

        document.getElementById("reflectionResult").style.display =
            "block";

        document.getElementById("reflectionResult").innerHTML = `
            <h3>🌿 Alhamdulillah!</h3>
            <p>
                Refleksimu telah berhasil diisi.
                Terus biasakan menjaga lisan, menghindari gibah,
                dan melakukan tabayyun dalam kehidupan sehari-hari.
            </p>
            <p><strong>Jaga Lisan, Jaga Hati, Jaga Ukhuwah!</strong></p>
        `;

        this.querySelector("button").disabled = true;
        this.querySelector("button").textContent = "Refleksi Selesai ✓";
    }
);


/* =====================================
   7. INISIALISASI WEBSITE
===================================== */

document.addEventListener("DOMContentLoaded", function() {
    loadCase();
    loadQuestion();
});
