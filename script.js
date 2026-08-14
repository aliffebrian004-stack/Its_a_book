const bookPages = document.getElementById("bookPages");

const coverSmallTitle = document.getElementById("coverSmallTitle");
const coverRecipient = document.getElementById("coverRecipient");
const coverSubtitle = document.getElementById("coverSubtitle");
const coverAuthor = document.getElementById("coverAuthor");

const endingLabel = document.getElementById("endingLabel");
const endingTitle = document.getElementById("endingTitle");
const endingSmallText = document.getElementById("endingSmallText");
const endingAuthor = document.getElementById("endingAuthor");

const nextBtn = document.getElementById("nextBtn");
const prevBtn = document.getElementById("prevBtn");
const pageIndicator = document.getElementById("pageIndicator");


// =========================================
// COVER
// =========================================

coverSmallTitle.textContent = bookContent.cover.smallTitle;

coverRecipient.textContent = bookContent.cover.recipient;

coverSubtitle.innerHTML = bookContent.cover.subtitle;

coverAuthor.textContent = bookContent.cover.author;


// =========================================
// CHAPTER DATA
// =========================================

const chapters = [
    bookContent.chapter1,
    bookContent.chapter2,
    bookContent.chapter3,
    bookContent.chapter4,
    bookContent.chapter5
];


// =========================================
// CREATE PAGES
// =========================================

let pageCounter = 1;

chapters.forEach((chapter) => {

    chapter.pages.forEach((pageText, index) => {

        const section = document.createElement("section");

        section.className = "page paper";

        section.innerHTML = `

            <div class="page-content">

                <div class="chapter">

                    ${chapter.number}

                    ${
                        index > 0
                            ? " · CONTINUED"
                            : ""
                    }

                </div>


                ${
                    index === 0
                        ? `<h2>${chapter.title}</h2>`
                        : ""
                }


                ${
                    index === 0
                        ? `
                            <div class="ornament">

                                <span></span>

                                <i>✦</i>

                                <span></span>

                            </div>
                        `
                        : ""
                }


                <div class="text">

                    ${pageText}

                </div>


                <div class="page-number">

                    ${String(pageCounter).padStart(2, "0")}

                </div>

            </div>

        `;

        bookPages.appendChild(section);

        pageCounter++;

    });

});


// =========================================
// ENDING
// =========================================

endingLabel.textContent = bookContent.ending.label;

endingTitle.innerHTML = bookContent.ending.title;

endingSmallText.textContent = bookContent.ending.smallText;

endingAuthor.textContent = bookContent.ending.author;


// =========================================
// ALL PAGES
// =========================================

const pages = document.querySelectorAll(".page");

let currentPage = 0;


const pageNames = [
    "Cover",
    ...chapters.flatMap(chapter =>
        chapter.pages.map((_, index) =>
            index === 0
                ? chapter.number
                : `${chapter.number} · Continued`
        )
    ),
    "The End"
];


// =========================================
// UPDATE BOOK
// =========================================

function updateBook() {

    pages.forEach((page, index) => {

        if (index < currentPage) {

            page.classList.add("flipped");

        } else {

            page.classList.remove("flipped");

        }

        page.style.zIndex = pages.length - index;

    });


    prevBtn.disabled = currentPage === 0;

    nextBtn.disabled =
        currentPage === pages.length - 1;


    pageIndicator.textContent =
        pageNames[currentPage] || "Page";
}


// =========================================
// NEXT BUTTON
// =========================================

nextBtn.addEventListener("click", () => {

    if (currentPage < pages.length - 1) {

        currentPage++;

        updateBook();

    }

});


// =========================================
// PREVIOUS BUTTON
// =========================================

prevBtn.addEventListener("click", () => {

    if (currentPage > 0) {

        currentPage--;

        updateBook();

    }

});


// =========================================
// KEYBOARD
// =========================================

document.addEventListener("keydown", (event) => {

    if (event.key === "ArrowRight") {

        nextBtn.click();

    }

    if (event.key === "ArrowLeft") {

        prevBtn.click();

    }

});


// =========================================
// INITIALIZE
// =========================================

updateBook();