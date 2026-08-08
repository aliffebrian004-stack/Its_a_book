// =======================================
// KONFIGURASI (EDIT BAGIAN INI SAJA)
// =======================================

const CONFIG = {

    nama: "orang keren",

    status: "Online",

    chat: [
        "Alooww",
        "maaf boleh ganggu bentar yaa?",
        "aku sempat mikir lama sebelum bikin ini",
        "jujur aku da bingung banget harus gmna lagi",
        "tpi sblm itu aku ada satu pertanyaan dehh..."
    ],

    pertanyaan: "aku boleh ya dateng ke sana pliss? ❤️",

    iya: "iya ❤️",

    tidak: "engga 🙃",

    pesanAkhir: `
makasih ya udah dibolehin walaupun aga maksa

`,

    surat: `
Hai...

mmmm aku di sini aga bingung jujur harus gimana lagi,

tapi hal yang perlu kamu tau sebenernya aku udh lama nunggu momen ini buat chtan sama kamu.

pliss aku cuma pengen ketemu kamu, ngobrol banyak hal dan apa yang ada di kepala aku tu keluar semua.

cuman aku rasa kamu malah nghindar dari aku ya?

tlong kasih tau dong aku ada salah dmna aku udah buntu bngt,

jujur ak kepikiran terus.

btw yg blom kmu tau ak udh banyak perubahan loh, aku udh banyak belajar dari kesalahan aku

jadi mending kasih tau aku salahnya dmna biar jadi bahan evaluasi aku kedepannya.

kamu juga kalo ada apa" cerita aja jangan di pendem sendiri,

aku tau kamu kuat tapi aku juga tau kamu manusia biasa yg butuh temen buat cerita.

aku siap dengerin kamu kapan aja, sbnrnya aku tau ko sebagian keluh kesah kamu apa hehe.

anyway tetaplah jadi gadis cantik yg ak kenal yg banyak energi buat cerita,

yang selalu bikin aku senyum sendiri kalo inget kamu,

and i promise you can talk to me about anything and i will always listen

look at me yg selalu ada buat kamu, gmna pun keadaannya.

makasii yaa udah mau luangin waktu udh baca menye menye ini

SEMANGATTTT YA KAMUUUU 

`

};

// =======================================

const splash = document.getElementById("splash");
const app = document.getElementById("app");
const success = document.getElementById("success");

const startBtn = document.getElementById("startBtn");
const nextBtn = document.getElementById("next");

const chat = document.getElementById("chat");

const contactName = document.getElementById("contactName");
const statusText = document.getElementById("status");
const akhirText = document.getElementById("akhirText");

const suratBtn = document.getElementById("suratBtn");
const surat = document.getElementById("surat");
const isiSurat = document.getElementById("isiSurat");
const tutupSurat = document.getElementById("tutupSurat");

contactName.textContent = CONFIG.nama;
statusText.textContent = CONFIG.status;
akhirText.innerHTML = CONFIG.pesanAkhir;

let index = 0;
let typing = false;

// =======================================
// MULAI
// =======================================

startBtn.addEventListener("click", () => {

    splash.classList.add("hidden");
    app.classList.remove("hidden");

});

// =======================================
// TOMBOL LANJUT
// =======================================

nextBtn.addEventListener("click", kirimPesan);

function kirimPesan(){

    if(typing) return;

    if(index >= CONFIG.chat.length){

        tampilkanPertanyaan();
        return;

    }

    typing = true;

    statusText.textContent = "Sedang mengetik...";

    const loading = document.createElement("div");

    loading.className = "typing";

    loading.innerHTML = `
        <span class="dot"></span>
        <span class="dot"></span>
        <span class="dot"></span>
    `;

    chat.appendChild(loading);

    chat.scrollTop = chat.scrollHeight;

    nextBtn.disabled = true;

    setTimeout(()=>{

        loading.remove();

        const now = new Date();

        const jam =
            String(now.getHours()).padStart(2,"0")
            + ":" +
            String(now.getMinutes()).padStart(2,"0");

        const bubble = document.createElement("div");

        bubble.className = "message";

        bubble.innerHTML = `

            ${CONFIG.chat[index]}

            <span class="time">

                ${jam} ✓✓

            </span>

        `;

        chat.appendChild(bubble);

        chat.scrollTop = chat.scrollHeight;

        statusText.textContent = CONFIG.status;

        typing = false;

        index++;

        nextBtn.disabled = false;

        if(index === CONFIG.chat.length){

            nextBtn.textContent = "Pertanyaan ❤️";

        }

    },1200);

}
// =======================================
// PERTANYAAN
// =======================================

let pertanyaanSudahMuncul = false;

function tampilkanPertanyaan(){

    if(pertanyaanSudahMuncul) return;

    pertanyaanSudahMuncul = true;

    nextBtn.style.display = "none";

    const bubble = document.createElement("div");

    bubble.className = "message";

    bubble.innerHTML = `
        <b>${CONFIG.pertanyaan}</b>

        <br><br>

        <div class="pilihan">

            <button id="yesBtn">${CONFIG.iya}</button>

            <button id="noBtn">${CONFIG.tidak}</button>

        </div>
    `;

    chat.appendChild(bubble);

    chat.scrollTop = chat.scrollHeight;

    const yes = document.getElementById("yesBtn");
    const no = document.getElementById("noBtn");

    const kata = [
        "🙃 Tidak",
        "😒 Yakin?",
        "🥺 Masa nggak?",
        "😭 Ayolah...",
        "🥹 Pliss...",
        "❤️ Sekali aja",
        "😂 Aku capek lari"
    ];

    let hitung = 0;

    function kabur(){

        if(hitung < kata.length){

            no.innerHTML = kata[hitung];

        }

        no.style.position = "fixed";
        no.style.zIndex = "9999";

        no.style.left =
            Math.random() * (window.innerWidth - 170) + "px";

        no.style.top =
            Math.random() * (window.innerHeight - 70) + "px";

        hitung++;

        if(hitung >= kata.length){

            no.style.display = "none";

        }

    }

    no.addEventListener("mouseenter", kabur);
    no.addEventListener("mouseover", kabur);
    no.addEventListener("touchstart", kabur);
    no.addEventListener("click", kabur);

    yes.addEventListener("click", selesai);

}

// =======================================
// HALAMAN BERHASIL
// =======================================

function selesai() {
    app.classList.add("hidden");
    success.classList.remove("hidden");

    suratBtn.classList.remove("hidden");


    hujanHati();

}

// =======================================
// HUJAN HATI
// =======================================

function hujanHati(){

    setInterval(()=>{

        const love = document.createElement("div");

        love.innerHTML = "❤️";

        love.style.position = "fixed";

        love.style.left = Math.random()*100 + "vw";

        love.style.top = "-40px";

        love.style.fontSize =
            (20 + Math.random()*25) + "px";

        love.style.pointerEvents = "none";

        love.style.transition = "5s linear";

        love.style.zIndex = "99999";

        document.body.appendChild(love);

        setTimeout(()=>{

            love.style.top = "110vh";

            love.style.opacity = "0";

        },100);

        setTimeout(()=>{

            love.remove();

        },5200);

    },250);

}
isiSurat.innerHTML = CONFIG.surat;

const suratScene = document.querySelector(".surat-scene");

suratBtn.addEventListener("click", () => {
    surat.classList.remove("hidden");

    // Paksa browser mengulang animasi dari awal setiap kali tombol ditekan.
    suratScene.classList.remove("play");
    void suratScene.offsetWidth;

    setTimeout(() => {
        suratScene.classList.add("play");
    }, 50);
});

tutupSurat.addEventListener("click", () => {
    suratScene.classList.remove("play");

    setTimeout(() => {
        surat.classList.add("hidden");
    }, 300);
});
