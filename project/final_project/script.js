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
            "Pioneers without fresh apples made 'mock apple pie' out of crackers, spices, water and sugar."
       
    },

    keylime: {
        name: "Key Lime Pie",
        emoji: "🍋‍🟩",
        description:
            "Key Lime Pie is a refreshing dessert with a creamy, sweet, and tangy lime filling and a graham cracker crust.",
        ingredients:
            "Key lime juice, condensed milk, egg yolks, and graham crackers.",
            fact:
            "Key Lime Pie was invented in the Florida Keys!"
        
    },

    blueberry: {
        name: "Blueberry Pie",
        emoji: "🫐",
        description:
            "Blueberry pie is a delicious fruit pie filled with sweet, juicy blueberries and surrounded by a buttery crust.",
        ingredients:
            "Blueberries, sugar, flour, lemon juice, and butter.",
            fact:
            "Wild Blueberry Pie is the official dessert of Maine!"
        
    },

    lemon: {
        name: "Lemon Meringue Pie",
        emoji: "🍋",
        description:
            "Lemon meringue pie is a sweet and tangy dessert with a creamy lemon filling and fluffy toasted meringue.",
        ingredients:
            "Lemons, sugar, eggs, butter, cornstarch, and pie crust.",
            fact:
            "Even a trace of egg yolk in the meringue will keep it from whipping properly."
       
    },

    cherry: {
        name: "Cherry Pie",
        emoji: "🍒",
        description:
            "Cherry pie is a classic fruit dessert filled with sweet and tart cherries inside a flaky golden crust.",
        ingredients:
            "Cherries, sugar, flour, lemon juice, butter, and pie crust.",
            fact:
            "In some cultures, cherry pie is associated with good fortune and love!"
      
    },

    banana: {
        name: "Banana Cream Pie",
        emoji: "🍌",
        description:
            "Banana cream pie is a delicious dessert filled with fresh bananas, creamy custard, and whipped cream.",
        ingredients:
            "Bananas, milk, sugar, eggs, vanilla, whipped cream, and pie crust.",
            fact:
            "A survey of soldiers in the 1950s ranked banana cream pie as their #1 dessert."
       
    },

    pumpkin: {
        name: "Pumpkin Pie",
        emoji: "🎃",
        description:
            "Pumpkin pie is a traditional dessert made with smooth pumpkin filling and warm autumn spices.",
        ingredients:
            "Pumpkin puree, eggs, evaporated milk, sugar, cinnamon, nutmeg, and pie crust.",
            fact:
            "Post Civil War, Southerns argued that pumpkin pie was the North's way of imposing their tradition on the South, where sweet potato pie was more traditional."
        
    }
};


// QUIZ DATA & STATE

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


// QUIZ FUNCTIONS

function displayQuestion() {
    const questionArea = document.getElementById("quiz-question");
    const progress = document.getElementById("quiz-progress");
    const buttons = document.getElementById("quiz-buttons");

    if (!questionArea || !progress || !buttons) return;

    const question = quizQuestions[currentQuestion];

    questionArea.innerHTML = `
        <h3>${question.question}</h3>
        <div class="quiz-answers">
            ${question.answers.map((answer, index) => `
                <button
                    type="button"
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
        <button type="button" onclick="previousQuestion()"
            ${currentQuestion === 0 ? "disabled" : ""}>
            Back
        </button>

        <button type="button" onclick="nextQuestion()">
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

function selectAnswer(index) {
    selectedAnswer = index;
    selectedAnswers[currentQuestion] = index;

    document.querySelectorAll(".answer-button")
        .forEach(button => button.classList.remove("selected"));

    document.getElementById(`answer-${index}`)
        ?.classList.add("selected");
}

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

function previousQuestion() {
    if (currentQuestion > 0) {
        currentQuestion--;
        displayQuestion();
    }
}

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

        <button type="button" onclick="restartQuiz()">Take the Quiz Again</button>
    `;
}

function restartQuiz() {
    currentQuestion = 0;
    selectedAnswers = [];
    selectedAnswer = null;

    // Restore quiz container structure if replaced by results
    const quizContainer = document.getElementById("pie-quiz");
    if (quizContainer && !document.getElementById("quiz-question")) {
        quizContainer.innerHTML = pages.quiz.content.match(/<div id="pie-quiz">([\s\S]*)<\/div>/)[1];
    }

    displayQuestion();
}


// OTHER WEBSITE PAGES

const pages = {
    quiz: {
        title: "What Pie Are You?",
        content: `
            <div id="pie-quiz">
                <h2>🥧 Find Out Your Flavor! 🥧</h2>
                <p>Answer these fun questions to discover your pie personality!</p>

                <div id="quiz-question"></div>

                <div id="quiz-buttons">
                    <button type="button" onclick="nextQuestion()">Next</button>
                </div>

                <p id="quiz-progress"></p>
            </div>
        `
    },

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

            <h3>⭐ Cherry Pie</h3>
            <p>
                <a href="https://natashaskitchen.com/classic-cherry-pie-recipe/"
                   target="_blank"
                   rel="noopener noreferrer">
                    Natasha's Kitchen
                </a>
            </p>

            <h3>⭐ Lemon Meringue Pie</h3>
            <p>
                <a href="https://www.scribd.com/document/637119850/Classic-Lemon-Meringue-Pie-Sally-s-Baking-Addiction"
                   target="_blank"
                   rel="noopener noreferrer">
                    Sally's Baking Addiction
                </a>
            </p>

            <h3>⭐ Banana Cream Pie</h3>
            <p>
                <a href="https://www.inspiredtaste.net/65585/banana-cream-pie/"
                   target="_blank"
                   rel="noopener noreferrer">
                    Inspired Taste
                </a>
            </p>

            <h3>⭐ Pumpkin Pie</h3>
            <p>
                <a href="https://www.inspiredtaste.net/24026/pumpkin-pie-recipe/"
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
                "A moving tale of post-war friendship, love and books, The Guernsey Literary and Potato Peel Pie Society 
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
            <h3>🥧 Pie Facts</h3>
        <ul> - The first pie ever thrown in a movie was in the film 'A Noise From The Deep', which came out in 1913.</ul>
        <ul> - A 1999 Vermont law says that you have to serve a slice of apple pie with a wedge of cheddar cheese or a glass of cold milk. </ul>
         <ul> - According to a survey done by the American Pie Council and Crisco in 2008, 35% of people say they've had pie for breakfast.</ul>
          <ul> - In medieval England, pies were actually called 'pyes'.</ul>
           <ul> - In Shakespeare's 'Titus Andronicus' includes a scene where two characters are baked into a pie.</ul>
            <ul> - January 23rd is National Pie Day in the USA and was started in Boulder, Colorado.</ul>
             <ul> - The first apple pie recipe was printed in England in 1381.</ul>
              <ul> - Pie made from robins was once popular, but Woodrow Wilson signed the Migratory Bird Act in 1918, protecting the species and effectively banning the pie.</ul>
              <ul> - An estimated 50,000,000 pies are eaten every single Thanksgiving Day.</ul>
        `
    },

    famous: {
        title: "Famous Pies",
        content: `
           <h3>Little Jack Horner</h3>
           <p>There is a popular Mother Goose Nursery Rhyme called Little Jack Horner that goes:<p>
           <p>Little Jack Horner</p>
           <p>Sat in the corner,<p>
          <p> Eating a Christmas pie;</p>
          <p> He put in his thumb, </p>
          <p> And pulled out a plum,</p>
          <p> And said, "What a good boy am I!"</p>

          <h3>Guinness World Records</h3>
          <p> The Guinness World Records has several categories for largest pies. </p>
          <p>Largest Fruit Pie: A cherry pie baked by the Oliver Rotary Club in British Columbia in 1990. It weighed 37,721 pounds and was 20 feet across.</p>
          <p>Largest Meat Pie: Made by 17 catering students with 5,500 kg of beef and 1,400 kg of ox kidney in Somerset, UK in April 1998. It ended up weighing 23,237 pounds. </p>
          <p>Largest Potato Pie: Made in Callao, Peru, in July 2004, this pie weighed 11,858 lbs.</p>
        `
    },

    history: {
        title: "History of Pies",
        content: `
            <h3>A Brief History of Pies</h3>
            <p>The earliest record of pies were found on a Sumerian tablet sometime before 2000 BC, as well as on the walls of the tomb
            of Pharaoh Ramesses II, who ruled from 1304-1237 BC. These pies were thought to be an early form of a sweet pastry, with a crust 
            made of oats, rye, barley or wheat and a filling made of honey.</p>
            <p>A 1st-century Roman cookbook made various mentions of recipes that needed a pie case, and often used fillings of seafood
            and many different types of meats.</p>
            <p>In Medieval times, pies were most commonly savory meat pies made over an open fire.</p>
            <p>The earliest pie dough was most likely an inedible mixture of rye flour and water. This was used to make 'cofyns', a pastry shell
            that was meant to be used as a baking dish and not eaten. Ceramic pie dishes were not used until the 16th century.</p>
            <p>The serving of the first cherry pie was to Queen Elizabeth I in the 16th century.</p>
            <p>Fresh fruit did not become used in pies until the 16th century, when sugar dropped in price due to the use of slavery on sugar plantations.</p>
            <p>Some sources claim that during the Puritan era, mince pie was banned from being eaten since it was considered a 'frivolous activity'. </p>
            <p>In 1615, one of the first recipes for puff pastry was recorded, most likely for use in a tart or a pie.</p>
            <p>Pumpkin pie became popular in England in the 1650s.</p>
            <p>Colonists brought pie recipes to the Americas and adapted them in order to create a food that carried them through harsh winters.</p>
            <p>In the 1870s, pies were depopularized by nutrition science, industrialization and women working, leaving pies to be mostly had at special occasions.</p>
            <p>Pie had a rebound in the 1950s in America, when commercial foods like Jello, ready-made crust and Cool Whip made it easier to make pies faster.</p>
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
                <textarea placeholder="Write your message here!" required></textarea>
                <br><br>

                <button type="submit">Send Message</button>
            </form>

            <p id="contact-result"></p>
        `
    }
};




const homePage = document.getElementById("home-page");
const pageContent = document.getElementById("page-content");
const pageDetails = document.getElementById("page-details");
const backButton = document.getElementById("back-button");


// DISPLAY A PAGE

function showPage(pageName) {
    if (!homePage || !pageContent || !pageDetails) return;

    if (!pageName || pageName === "home") {
        homePage.classList.remove("hidden");
        pageContent.classList.add("hidden");
        pageDetails.innerHTML = "";
        return;
    }

    homePage.classList.add("hidden");
    pageContent.classList.remove("hidden");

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
        return;
    }

    // Sidebar / standalone pages (including quiz)
    if (pages[pageName]) {
        const page = pages[pageName];

        pageDetails.innerHTML = `
            <h2>${page.title}</h2>
            ${page.content}
        `;

        if (pageName === "quiz") {
            currentQuestion = 0;
            selectedAnswers = [];
            selectedAnswer = null;
            displayQuestion();
        }
        return;
    }

    pageDetails.innerHTML = `
        <h2>Page Not Found</h2>
        <p>Sorry! We couldn't find that page.</p>
    `;
}


// FRUIT BUTTONS

document.querySelectorAll(".pie-button").forEach(button => {
    button.addEventListener("click", () => {
        const fruit = button.dataset.fruit;
        window.location.href = "?page=" + encodeURIComponent(fruit);
    });
});


// SIDEBAR NAVIGATION

document.querySelectorAll(".sidebar a").forEach(link => {
    link.addEventListener("click", function(event) {
        event.preventDefault();
        const url = new URL(this.href);
        const page = url.searchParams.get("page") || "home";
        window.location.href = "?page=" + encodeURIComponent(page);
    });
});


// BACK BUTTON

if (backButton) {
    backButton.addEventListener("click", () => {
        window.location.href = "?page=home";
    });
}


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
