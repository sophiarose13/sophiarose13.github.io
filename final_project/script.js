// PIE INFORMATION

const pies = {
    apple: {
        name: "Apple Pie",
        emoji: "🍎",
        description:
            "Apple pie is a classic dessert made with fresh apples, cinnamon, sugar, and a flaky golden crust.",
        ingredients:
            "Apples, flour, butter, sugar, cinnamon, and nutmeg.",
        fact:
            "Apple pie is one of the most recognizable American desserts!"
    },

    keylime: {
        name: "Key Lime Pie",
        emoji: "🍋‍🟩",
        description:
            "Key Lime Pie is a refreshing dessert with a creamy, sweet, and tangy lime filling and a graham cracker crust.",
        ingredients:
            "Key lime juice, condensed milk, egg yolks, and graham crackers.",
        fact:
            "Key Lime Pie is the official state pie of Florida!"
    },

    blueberry: {
        name: "Blueberry Pie",
        emoji: "🫐",
        description:
            "Blueberry pie is a delicious fruit pie filled with sweet, juicy blueberries and surrounded by a buttery crust.",
        ingredients:
            "Blueberries, sugar, flour, lemon juice, and butter.",
        fact:
            "Blueberries give this pie its beautiful deep purple-blue filling!"
    },

    lemon: {
        name: "Lemon Meringue Pie",
        emoji: "🍋",
        description:
            "Lemon meringue pie is a sweet and tangy dessert with a creamy lemon filling and fluffy toasted meringue.",
        ingredients:
            "Lemons, sugar, eggs, butter, cornstarch, and pie crust.",
        fact:
            "Meringue is made by whipping egg whites and sugar until fluffy!"
    },

    cherry: {
        name: "Cherry Pie",
        emoji: "🍒",
        description:
            "Cherry pie is a classic fruit dessert filled with sweet and tart cherries inside a flaky golden crust.",
        ingredients:
            "Cherries, sugar, flour, lemon juice, butter, and pie crust.",
        fact:
            "Cherry pie is a popular dessert for summer celebrations!"
    },

    banana: {
        name: "Banana Cream Pie",
        emoji: "🍌",
        description:
            "Banana cream pie is a delicious dessert filled with fresh bananas, creamy custard, and whipped cream.",
        ingredients:
            "Bananas, milk, sugar, eggs, vanilla, whipped cream, and pie crust.",
        fact:
            "Banana cream pie is especially popular in American diners!"
    },

    pumpkin: {
        name: "Pumpkin Pie",
        emoji: "🎃",
        description:
            "Pumpkin pie is a traditional dessert made with smooth pumpkin filling and warm autumn spices.",
        ingredients:
            "Pumpkin puree, eggs, evaporated milk, sugar, cinnamon, nutmeg, and pie crust.",
        fact:
            "Pumpkin pie is a traditional Thanksgiving dessert!"
    }
};


// OTHER WEBSITE PAGES

const pages = {

    
quiz: {
    title: "What Pie Are You?",
    content: `
        <div id="pie-quiz">
            <h2>🥧 What Pie Are You?</h2>
            <p>Answer these fun questions to discover your pie personality!</p>

            <div id="quiz-question"></div>

            <div id="quiz-buttons">
                <button onclick="nextQuestion()">Next</button>
            </div>

            <p id="quiz-progress"></p>
        </div>
    `
},

const quizQuestions = [
    {
        question: "1. What is your ideal weekend?",
        answers: [
            { text: "Relaxing at home with a good book", pie: "apple" },
            { text: "Going somewhere sunny and tropical", pie: "keylime" },
            { text: "Exploring somewhere outdoors", pie: "blueberry" },
            { text: "Baking something delicious", pie: "cherry" }
        ]
    },

    {
        question: "2. Which word describes your personality?",
        answers: [
            { text: "Classic and dependable", pie: "apple" },
            { text: "Adventurous and energetic", pie: "keylime" },
            { text: "Creative and cheerful", pie: "blueberry" },
            { text: "Sweet and caring", pie: "banana" }
        ]
    },

    {
        question: "3. Choose your favorite season!",
        answers: [
            { text: "Fall", pie: "pumpkin" },
            { text: "Summer", pie: "keylime" },
            { text: "Spring", pie: "cherry" },
            { text: "Winter", pie: "apple" }
        ]
    },

    {
        question: "4. Pick a dessert topping!",
        answers: [
            { text: "Whipped cream", pie: "banana" },
            { text: "Cinnamon and sugar", pie: "apple" },
            { text: "Fresh fruit", pie: "blueberry" },
            { text: "Toasted meringue", pie: "lemon" }
        ]
    },

    {
        question: "5. What sounds most appealing?",
        answers: [
            { text: "A cozy night with friends", pie: "pumpkin" },
            { text: "A beach day in the sunshine", pie: "keylime" },
            { text: "A picnic in a flower garden", pie: "cherry" },
            { text: "A fun day baking treats", pie: "banana" }
        ]
    }
];

let currentQuestion = 0;
let selectedAnswers = [];
let selectedAnswer = null;


// DISPLAY THE CURRENT QUESTION

function displayQuestion() {
    const questionArea = document.getElementById("quiz-question");
    const progress = document.getElementById("quiz-progress");
    const buttons = document.getElementById("quiz-buttons");

    if (!questionArea) return;

    const question = quizQuestions[currentQuestion];

    questionArea.innerHTML = `
        <h3>${question.question}</h3>

        <div class="quiz-answers">
            ${question.answers.map((answer, index) => `
                <button
                    class="answer-button"
                    onclick="selectAnswer(${index})"
                    id="answer-${index}">
                    ${answer.text}
                </button>
            `).join("")}
        </div>
    `;

    progress.textContent =
        `Question ${currentQuestion + 1} of ${quizQuestions.length}`;

    buttons.innerHTML = `
        <button onclick="previousQuestion()"
            ${currentQuestion === 0 ? "disabled" : ""}>
            Back
        </button>

        <button onclick="nextQuestion()">
            ${currentQuestion === quizQuestions.length - 1
                ? "See My Result!"
                : "Next"}
        </button>
    `;

    selectedAnswer = selectedAnswers[currentQuestion] ?? null;

    if (selectedAnswer !== null) {
        document.getElementById(`answer-${selectedAnswer}`)
            ?.classList.add("selected");
    }
}


// SELECT AN ANSWER

function selectAnswer(index) {
    selectedAnswer = index;
    selectedAnswers[currentQuestion] = index;

    document.querySelectorAll(".answer-button")
        .forEach(button => button.classList.remove("selected"));

    document.getElementById(`answer-${index}`)
        ?.classList.add("selected");
}


// GO TO THE NEXT QUESTION

function nextQuestion() {
    if (selectedAnswer === null) {
        alert("Please select an answer first!");
        return;
    }

    if (currentQuestion < quizQuestions.length - 1) {
        currentQuestion++;
        displayQuestion();
    } else {
        showFinalResult();
    }
}


// GO BACK TO THE PREVIOUS QUESTION

function previousQuestion() {
    if (currentQuestion > 0) {
        currentQuestion--;
        displayQuestion();
    }
}


// CALCULATE AND DISPLAY THE FINAL RESULT

function showFinalResult() {
    const scores = {};

    selectedAnswers.forEach((answerIndex, questionIndex) => {
        const pieType =
            quizQuestions[questionIndex].answers[answerIndex].pie;

        scores[pieType] = (scores[pieType] || 0) + 1;
    });

    const winningPie = Object.keys(scores).reduce((a, b) =>
        scores[a] >= scores[b] ? a : b
    );

    const pie = pies[winningPie];

    document.getElementById("pie-quiz").innerHTML = `
        <h2>🎉 Your Pie Personality Is...</h2>

        <h1>${pie.emoji} ${pie.name}!</h1>

        <p>${pie.description}</p>

        <h3>Ingredients</h3>
        <p>${pie.ingredients}</p>

        <h3>🥧 Fun Fact!</h3>
        <p>${pie.fact}</p>

        <button onclick="restartQuiz()">Take the Quiz Again</button>
    `;
}


// RESTART THE QUIZ

function restartQuiz() {
    currentQuestion = 0;
    selectedAnswers = [];
    selectedAnswer = null;

    displayQuestion();
}


    recipes: {
        title: "Five Star Recipes",
        content: `
            <p>Welcome to our collection of delicious pie recipes!</p>

            <h3>⭐ Apple Pie</h3>
            <p>
                <a href="https://natashaskitchen.com/apple-pie-recipe/"
                   target="_blank"
                   rel="noopener noreferrer">
                    Natasha's Kitchen
                </a>
            </p>

            <h3>⭐ Key Lime Pie</h3>
            <p>
                <a href="https://www.momontimeout.com/best-key-lime-pie-recipe/"
                   target="_blank"
                   rel="noopener noreferrer">
                    Mom on Timeout
                </a>
            </p>

            <h3>⭐ Blueberry Pie</h3>
            <p>
                <a href="https://www.inspiredtaste.net/23159/homemade-blueberry-pie-recipe/"
                   target="_blank"
                   rel="noopener noreferrer">
                    Inspired Taste
                </a>
            </p>
        `
    },

    literature: {
        title: "Pie-Based Literature",
        content: `
            <p>Explore books, poems, and stories inspired by pies!</p>

            <h3>Novels</h3>

            <p>
                <a href="https://www.goodreads.com/book/show/4667024-the-help"
                   target="_blank"
                   rel="noopener noreferrer">
                    The Help
                </a>
            </p>

            <p>
                "Kathryn Stockett creates three extraordinary women whose
                determination to start a movement of their own forever
                changes a town, and the way women, mothers, daughters,
                caregivers, and friends view one another. A deeply moving
                novel filled with poignancy, humor, and hope, The Help is
                a timeless and universal story about the lines we abide by,
                and the ones we don't."
            </p>

            <p>
                <a href="https://www.goodreads.com/book/show/8013752-the-guernsey-literary-and-potato-peel-pie-society"
                target="_blank"
                rel="noopener noreferrer">
                The Guernsey Literary and Potato Peel Pie Society 
                </a>
                </p>

                <p>
                "A moving tale of post-war friendship, love and books, The Guernsey Literary and Potato Peel Society 
                is a captivating and completely irresistible novel of enormous depth and heart."
                </p>
         <p>
                <a href="https://www.goodreads.com/book/show/40390755-summer-of-a-thousand-pies"
                target="_blank"
                rel="noopener noreferrer">
                Summer of a Thousand Pies 
                </a>
                </p>

                <p>
                "When twelve-year-old Cady Bennett is sent to live with the aunt she didn't even know she 
                had in the quaint mountain town of Julian, she doesn't know what to expect. 
                Cady isn't used to stability, or even living inside, after growing up homeless in San Diego with her dad.
                Now she's staying in her mother's old room, exploring the countryside filled with apple orchards and pie shops, 
                making friends, and working in Aunt Shell's own pie shop-and soon, Cady starts to feel like she belongs."
                </p>

                  <p>
                <a href="https://www.goodreads.com/book/show/203159077-key-lime-sky"
                target="_blank"
                rel="noopener noreferrer">
                Key Lime Sky
                </a>
                </p>

                <p>
                "Reality is folding in on itself, and it's suddenly a race against time to find the 
                extraterrestrial source and destroy it before it consumes not only Muddy Gap but everything beyond.
                 Denver's always been more outsider than hero, but he's determined to ensure that a world with Ezra - 
                 and with pie - still exists tomorrow."
                </p>

        `
    },

    facts: {
        title: "Fun Facts About Pies",
        content: `
            <h3>🥧 Fun Pie Facts</h3>

            <p>Apple pie is one of America's most recognizable desserts.</p>

            <p>Key Lime Pie is the official state pie of Florida.</p>

            <p>Pumpkin pie is a traditional Thanksgiving dessert.</p>

            <p>Pies can be sweet or savory!</p>
        `
    },

    famous: {
        title: "Famous Pies",
        content: `
            <p>Some of the world's most famous pies include:</p>

            <h3>Apple Pie</h3>
            <p>A classic dessert loved around the world.</p>

            <h3>Pumpkin Pie</h3>
            <p>A holiday favorite flavored with cinnamon and spices.</p>

            <h3>Key Lime Pie</h3>
            <p>A famous Florida dessert with a tangy filling.</p>

            <h3>Pecan Pie</h3>
            <p>A sweet pie filled with pecans and a rich filling.</p>
        `
    },

    history: {
        title: "History of Pies",
        content: `
            <p>Explore the history of pies and how they became
            one of the world's favorite desserts!</p>
        `
    },


    contact: {
        title: "Contact Us!",
        content: `
            <p>We would love to hear from you!</p>

            <p>Have a favorite pie? Want to share a recipe?
            Send us a message below!</p>

            <form id="contact-form">
                <label>Your Name:</label><br>
                <input type="text" placeholder="Enter your name" required>
                <br><br>

                <label>Your Email:</label><br>
                <input type="email" placeholder="Enter your email" required>
                <br><br>

                <label>Your Message:</label><br>
                <textarea placeholder="Write your message here!"
                required></textarea>
                <br><br>

                <button type="submit">Send Message</button>
            </form>

            <p id="contact-result"></p>
        `
    }

};



// GET WEBSITE ELEMENTS

const homePage = document.getElementById("home-page");
const pageContent = document.getElementById("page-content");
const pageDetails = document.getElementById("page-details");
const backButton = document.getElementById("back-button");


// DISPLAY A PAGE

function showPage(pageName) {

    if (pageName === "home" || !pageName) {
        homePage.classList.remove("hidden");
        pageContent.classList.add("hidden");
        return;
    }

    // Fruit pie pages
    if (pies[pageName]) {
        const pie = pies[pageName];

        pageDetails.innerHTML = `
            <div class="pie-description">
                <div class="big-fruit">${pie.emoji}</div>
                <h2>${pie.name}</h2>

                <p>${pie.description}</p>

                <h3>Ingredients</h3>
                <p>${pie.ingredients}</p>

                <h3>Fun Fact</h3>
                <p>${pie.fact}</p>
            </div>
        `;
    }

    // Sidebar pages
    else if (pages[pageName]) {
        const page = pages[pageName];

        pageDetails.innerHTML = `
            <h2>${page.title}</h2>
            ${page.content}
        `;
    }

    else {
        pageDetails.innerHTML = `
            <h2>Page Not Found</h2>
            <p>Sorry! We couldn't find that page.</p>
        `;
    }

    homePage.classList.add("hidden");
    pageContent.classList.remove("hidden");
}


// FRUIT BUTTONS

document.querySelectorAll(".pie-button").forEach(button => {

    button.addEventListener("click", () => {

        const fruit = button.dataset.fruit;

        window.location.href = "?page=" + fruit;

    });

});


// SIDEBAR NAVIGATION

document.querySelectorAll(".sidebar a").forEach(link => {

    link.addEventListener("click", function(event) {

        event.preventDefault();

        const url = new URL(this.href);
        const page = url.searchParams.get("page");

        window.location.href = "?page=" + page;

    });

});


// BACK BUTTON

backButton.addEventListener("click", () => {

    window.location.href = "index.html";

});





// CONTACT FORM

document.addEventListener("submit", function(event) {

    if (event.target.id === "contact-form") {

        event.preventDefault();

        document.getElementById("contact-result").textContent =
            "Thank you for contacting the Pie Emporium!";

        event.target.reset();

    }

});


// LOAD THE CORRECT PAGE FROM THE URL

const params = new URLSearchParams(window.location.search);

const currentPage = params.get("page") || "home";

showPage(currentPage);