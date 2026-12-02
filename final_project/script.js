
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
            "Blueberry pie is a delicious fruit pie filled with sweet, juicy blueberries and surrounded by a buttery crust.",
        ingredients:
            "Blueberries, sugar, flour, lemon juice, and butter.",
        fact:
            "Blueberries give this pie its beautiful deep purple-blue filling!"
    },

    cherry: {
        name: "Cherry Pie",
        emoji: "🍒",
        description:
            "Blueberry pie is a delicious fruit pie filled with sweet, juicy blueberries and surrounded by a buttery crust.",
        ingredients:
            "Blueberries, sugar, flour, lemon juice, and butter.",
        fact:
            "Blueberries give this pie its beautiful deep purple-blue filling!"
    },

    banana: {
        name: "Banana Cream Pie",
        emoji: "🍌",
        description:
            "Blueberry pie is a delicious fruit pie filled with sweet, juicy blueberries and surrounded by a buttery crust.",
        ingredients:
            "Blueberries, sugar, flour, lemon juice, and butter.",
        fact:
            "Blueberries give this pie its beautiful deep purple-blue filling!"
    }, 


     pumpkin: {
        name: "Pumpkin Pie",
        emoji: "🎃",
        description:
            "Blueberry pie is a delicious fruit pie filled with sweet, juicy blueberries and surrounded by a buttery crust.",
        ingredients:
            "Blueberries, sugar, flour, lemon juice, and butter.",
        fact:
            "Blueberries give this pie its beautiful deep purple-blue filling!"
    },

};


// OTHER WEBSITE PAGES

const pages = {
    quiz: {
        title: "What Pie Are You?",
        content: `
            <p>Take our fun pie personality quiz!</p>
            <p>Choose your favorite flavor:</p>

            <button onclick="showResult('apple')">Sweet and classic</button>
            <button onclick="showResult('keylime')">Sweet and tangy</button>
            <button onclick="showResult('blueberry')">Fruity and fresh</button>

            <div id="quiz-result"></div>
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
            <a href="https://www.momontimeout.com/best-key-lime-pie-recipe/"
     target="_blank"
     rel="noopener noreferrer">
    Mom on Timeout
  </a>
</p>

            <h3>⭐ Blueberry Pie</h3>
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
        <p>Explore books inspired by pies!</p>

        <br><br>

        <h3>Novels</h3>

        <p>
            <a href="https://www.goodreads.com/book/show/4667024-the-help"
               target="_blank"
               rel="noopener noreferrer">
               The Help - Kathryn Stockett
            </a>
        </p>

        <p>
            "Kathryn Stockett creates three extraordinary women whose determination to start a movement of their own forever changes a town, and the way women, mothers, daughters, caregivers, friends, view one another. A deeply moving novel filled with poignancy, humor, and hope, The Help is a timeless and universal story about the lines we abide by, and the ones we don't."
        </p>

        <br><br>

        <p>
            <a href="https://www.goodreads.com/book/show/8013752-the-guernsey-literary-and-potato-peel-pie-society"
               target="_blank"
               rel="noopener noreferrer">
               The Guernsey Literary and Potato Peel Pie Society - Mary Ann Shaffer & Annie Barrows
            </a>
        </p>

        <p>
            "A moving tale of post-war friendship, love and books, The Guernsey Literary and Potato Peel Pie Society is a captivating and completely irresistible novel of enormous depth and heart."
        </p>

        <br><br>

        <p>
            <a href="https://www.goodreads.com/book/show/203159077-key-lime-sky"
               target="_blank"
               rel="noopener noreferrer">
               Key Lime Sky - Al Hess
            </a>
        </p>

        <p>
            "Reality is folding in on itself, and it's suddenly a race against time to find the extraterrestrial source and destroy it before it consumes not only Muddy Gap but everything beyond. Denver's always been more outsider than hero, but he's determined to ensure that a world with Ezra and with pie still exists tomorrow."
        </p>

        <h3>Kid's Books</h3>
    <p>
            <a href="https://www.goodreads.com/book/show/10284324-pie"
               target="_blank"
               rel="noopener noreferrer">
               Pie - Sarah Weeks
            </a>
        </p>

        <p>
            "When Alice's Aunt Polly, the Pie Queen of Ipswitch, passes away, she takes with her the secret to her world-famous pie-crust recipe. Or does she? In her will, Polly leaves the recipe to her extraordinarily fat, remarkably disagreeable cat, Lardo . . . and then leaves Lardo in the care of Alice."
        </p>
         <p>
            <a href="https://www.goodreads.com/book/show/20839543-the-truth-about-twinkie-pie"
               target="_blank"
               rel="noopener noreferrer">
               The Truth About Twinkie Pie - Kat Yeh
            </a>
        </p>

        <p>
           "A voice-driven middle-grade debut about the true meaning of family and friendship."
        </p>
   
facts: {
    title: "Fun Facts About Pies",
    content: `
        <ul>
            <li>Pie has been enjoyed for hundreds of years.</li>
            <li>There are both sweet and savory pies.</li>
            <li>Apple pie is a popular American dessert.</li>
            <li>National Pie Day is celebrated on January 23.</li>
            <li>Pie crust can be made with butter or shortening.</li>
        </ul>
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
            <p>Pies have a long and interesting history!</p>

            <h3>Ancient Times</h3>
            <p>Early pies were made with pastry coverings
            that helped protect their fillings.</p>

            <h3>Medieval Times</h3>
            <p>Pies became popular in Europe and were often
            filled with meat and vegetables.</p>

            <h3>Modern Day</h3>
            <p>Today, pies come in countless flavors, including
            apple, blueberry, pumpkin, and key lime!</p>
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


// QUIZ RESULT

function showResult(fruit) {

    const pie = pies[fruit];

    document.getElementById("quiz-result").innerHTML = `
        <h3>Your pie personality is ${pie.name} ${pie.emoji}!</h3>
        <p>${pie.description}</p>
    `;

}


// IMAGE UPLOAD PREVIEW

const upload = document.getElementById("pie-upload");

upload.addEventListener("change", function() {

    const file = this.files[0];

    if (file) {

        const reader = new FileReader();

        reader.onload = function(event) {

            document.getElementById("image-preview").innerHTML = `
                <img src="${event.target.result}" alt="Uploaded pie">
            `;

        };

        reader.readAsDataURL(file);

    }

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
