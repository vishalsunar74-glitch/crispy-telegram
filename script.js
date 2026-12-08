// ==========================================
// 1. AI TOOLS DATABASE
// ==========================================

const aiTools = [

    {
        name: "ChatGPT",
        icon: "🤖",
        categories: ["Research", "Writing", "Coding", "Productivity"],
        description: "An AI assistant for writing, learning, coding and problem-solving.",
        strengths: [
            "Versatile for multiple tasks",
            "Strong coding and explanation abilities",
            "Supports text, images and files"
        ],
        limitations: [
            "Can sometimes generate incorrect information",
            "Important facts should be verified",
            "Some features require a paid plan"
        ],
        useCase: "Writing assignments, debugging code and learning complex topics.",
        workflow: "Give ChatGPT your requirements → Ask for a solution → Review and refine the output.",
        link: "https://chatgpt.com/"
    },

    {
        name: "Google Gemini",
        icon: "✨",
        categories: ["Research", "Writing", "Coding", "Productivity"],
        description: "Google's AI assistant for research, creativity and productivity.",
        strengths: [
            "Integration with Google services",
            "Multimodal capabilities",
            "Useful for research and brainstorming"
        ],
        limitations: [
            "Responses may contain factual errors",
            "Output quality can vary by task",
            "Some advanced features require a subscription"
        ],
        useCase: "Researching topics, summarizing information and working with Google Workspace.",
        workflow: "Enter your topic → Provide relevant context → Generate and verify results.",
        link: "https://gemini.google.com/"
    },

    {
        name: "Claude",
        icon: "🧠",
        categories: ["Research", "Writing", "Coding"],
        description: "An AI assistant known for writing, reasoning and working with long documents.",
        strengths: [
            "Strong writing capabilities",
            "Useful for analyzing long documents",
            "Good coding and reasoning assistance"
        ],
        limitations: [
            "Usage limits may apply",
            "Can occasionally make factual mistakes",
            "Some features are subscription-based"
        ],
        useCase: "Writing detailed reports, analyzing documents and understanding code.",
        workflow: "Upload or provide content → Ask for analysis → Refine the final result.",
        link: "https://claude.ai/"
    },

    {
        name: "GitHub Copilot",
        icon: "💻",
        categories: ["Coding", "Productivity"],
        description: "An AI coding assistant designed to improve developer productivity.",
        strengths: [
            "Code suggestions while programming",
            "Helps explain and debug code",
            "Integrates with supported development environments"
        ],
        limitations: [
            "Suggestions need testing",
            "May generate inefficient code",
            "Advanced features may require payment"
        ],
        useCase: "Writing functions, generating code and debugging programming errors.",
        workflow: "Open your code editor → Describe your task → Review suggestions → Test the code.",
        link: "https://github.com/features/copilot"
    },

    {
        name: "Perplexity",
        icon: "🔎",
        categories: ["Research"],
        description: "An AI-powered search and research assistant.",
        strengths: [
            "Provides source references",
            "Useful for finding current information",
            "Helps explore complex topics"
        ],
        limitations: [
            "Sources still need verification",
            "Some advanced searches have usage limits",
            "Search results may not always be complete"
        ],
        useCase: "Academic research, finding references and exploring current events.",
        workflow: "Enter a research question → Review cited sources → Cross-check information → Prepare your report.",
        link: "https://www.perplexity.ai/"
    },

    {
        name: "Canva AI",
        icon: "🎨",
        categories: ["Design", "Productivity"],
        description: "A creative platform with AI-powered design and content tools.",
        strengths: [
            "Easy-to-use design interface",
            "Ready-made templates",
            "AI-assisted image and content creation"
        ],
        limitations: [
            "Some features require Canva Pro",
            "AI-generated designs may need editing",
            "Less control than professional design software"
        ],
        useCase: "Creating posters, social media graphics and presentations.",
        workflow: "Choose a design type → Enter your requirements → Generate a design → Customize and export.",
        link: "https://www.canva.com/"
    },

    {
        name: "Gamma AI",
        icon: "📊",
        categories: ["Design", "Productivity"],
        description: "An AI-powered platform for creating presentations and visual documents.",
        strengths: [
            "Quick presentation generation",
            "Automatic slide layouts",
            "Useful for visual storytelling"
        ],
        limitations: [
            "Generated slides may need editing",
            "Design customization can be limited",
            "Usage limits may apply"
        ],
        useCase: "Creating college presentations, business proposals and visual reports.",
        workflow: "Enter your presentation topic → Generate slides → Edit content → Export or share.",
        link: "https://gamma.app/"
    }

];


// ==========================================
// 2. SEARCH AI TOOLS
// ==========================================

function initializeSearch() {

    const toolsSection = document.querySelector("#tools");
    const toolsContainer = document.querySelector(".tools-container");

    if (!toolsSection || !toolsContainer) return;

    const searchBox = document.createElement("input");

    searchBox.type = "text";
    searchBox.placeholder = "🔍 Search AI tools...";

    searchBox.style.cssText = `
        display: block;
        width: 100%;
        max-width: 500px;
        margin: 0 auto 35px;
        padding: 16px 20px;
        background: #111629;
        border: 1px solid rgba(139,92,246,0.4);
        border-radius: 10px;
        color: white;
        font-size: 14px;
        outline: none;
    `;

    toolsContainer.parentNode.insertBefore(searchBox, toolsContainer);

    searchBox.addEventListener("input", function () {

        const searchValue = this.value.toLowerCase();

        const cards = toolsContainer.querySelectorAll(".tool-card");

        cards.forEach(card => {

            const text = card.textContent.toLowerCase();

            card.style.display = text.includes(searchValue)
                ? "block"
                : "none";

        });

    });

}


// ==========================================
// 3. CATEGORY SELECTION
// ==========================================

function initializeCategories() {

    const categoryCards = document.querySelectorAll(".category-card");

    categoryCards.forEach(card => {

        card.addEventListener("click", () => {

            const category = card.querySelector("h3").textContent;

            startRecommendation(category);

        });

    });

}


// ==========================================
// 4. SMART RECOMMENDATION SYSTEM
// ==========================================

function startRecommendation(selectedCategory = "") {

    // Remove existing modal if present

    const existingModal = document.querySelector(".recommend-modal");

    if (existingModal) {
        existingModal.remove();
    }

    // Create modal

    const modal = document.createElement("div");

    modal.className = "recommend-modal";

    modal.innerHTML = `

        <div class="recommend-box">

            <button class="close-modal">&times;</button>

            <div class="modal-header">

                <span>✨ SMART AI FINDER</span>

                <h2>Find Your Perfect AI Tool</h2>

                <p>Tell us what you want to accomplish.</p>

            </div>

            <form id="recommendForm">

                <label>1. Select Your Task Category</label>

                <select id="taskCategory" required>

                    <option value="">Choose a category</option>

                    <option value="Research">Research</option>

                    <option value="Writing">Writing</option>

                    <option value="Coding">Coding</option>

                    <option value="Design">Design</option>

                    <option value="Productivity">Productivity</option>

                </select>


                <label>2. What do you want to do?</label>

                <textarea
                    id="taskDescription"
                    placeholder="Example: I want to create a college research report..."
                    required
                ></textarea>


                <label>3. What output do you expect?</label>

                <select id="expectedOutput" required>

                    <option value="">Select expected output</option>

                    <option value="Text or Articles">Text or Articles</option>

                    <option value="Research and Information">Research and Information</option>

                    <option value="Code or Programming">Code or Programming</option>

                    <option value="Images or Graphics">Images or Graphics</option>

                    <option value="Presentations">Presentations</option>

                    <option value="Analysis and Reports">Analysis and Reports</option>

                </select>


                <label>4. What is your priority?</label>

                <select id="priority" required>

                    <option value="">Select your priority</option>

                    <option value="Free">Free tools</option>

                    <option value="Easy">Easy to use</option>

                    <option value="Quality">Best output quality</option>

                    <option value="Speed">Fast results</option>

                </select>


                <button type="submit" class="recommend-submit">

                    Find My AI Tools →

                </button>

            </form>

            <div id="recommendResults"></div>

        </div>

    `;


    document.body.appendChild(modal);

    // Preselect category if clicked from category card

    if (selectedCategory) {

        document.getElementById("taskCategory").value = selectedCategory;

    }

    // Close modal

    modal.querySelector(".close-modal").addEventListener("click", () => {

        modal.remove();

    });

    // Close by clicking outside

    modal.addEventListener("click", function (event) {

        if (event.target === modal) {

            modal.remove();

        }

    });

    // Form submission

    document.getElementById("recommendForm").addEventListener("submit", function (event) {

        event.preventDefault();

        const category = document.getElementById("taskCategory").value;

        const description = document.getElementById("taskDescription").value;

        const output = document.getElementById("expectedOutput").value;

        const priority = document.getElementById("priority").value;

        getRecommendations(category, description, output, priority);

    });

}


// ==========================================
// 5. FIND SUITABLE AI TOOLS
// ==========================================

function getRecommendations(category, description, output, priority) {

    const outputMatches = {

        "Text or Articles": ["ChatGPT", "Claude", "Gemini"],

        "Research and Information": ["Perplexity", "Gemini", "ChatGPT", "Claude"],

        "Code or Programming": ["GitHub Copilot", "ChatGPT", "Claude", "Gemini"],

        "Images or Graphics": ["Canva AI", "Gemini", "ChatGPT"],

        "Presentations": ["Gamma AI", "Canva AI"],

        "Analysis and Reports": ["Claude", "ChatGPT", "Gemini", "Perplexity"]

    };

    const keywords = description.toLowerCase();

    const priorityMatches = {

        "Free": ["Perplexity", "Gemini", "ChatGPT", "Canva AI"],

        "Easy": ["ChatGPT", "Canva AI", "Gemini"],

        "Quality": ["Claude", "ChatGPT", "Gemini"],

        "Speed": ["GitHub Copilot", "Gamma AI", "Perplexity"]

    };

    const scoredTools = aiTools.map(tool => {

        let score = 0;

        // Category matching
        if (tool.categories.includes(category)) {
            score += 5;
        }

        // Expected output matching
        if (outputMatches[output]?.includes(tool.name)) {
            score += 5;
        }

        // Priority matching
        if (priorityMatches[priority]?.includes(tool.name)) {
            score += 2;
        }

        // Requirement keyword matching
        const toolText = (
            tool.name + " " +
            tool.description + " " +
            tool.useCase + " " +
            tool.categories.join(" ")
        ).toLowerCase();

        const searchWords = keywords
            .split(/\s+/)
            .filter(word => word.length > 3);

        searchWords.forEach(word => {

            if (toolText.includes(word)) {
                score += 1;
            }

        });

        return {
            ...tool,
            score: score
        };

    });

    // Sort according to highest score
    scoredTools.sort((a, b) => b.score - a.score);

    // Only show relevant recommendations
    const recommendations = scoredTools
        .filter(tool => tool.score >= 5)
        .slice(0, 4);

    displayRecommendations(recommendations, description);

}


// ==========================================
// 6. DISPLAY RECOMMENDATIONS
// ==========================================

function displayRecommendations(recommendations, description) {

    const resultContainer = document.getElementById("recommendResults");

    resultContainer.innerHTML = "";

    if (recommendations.length === 0) {

        resultContainer.innerHTML = `

            <div class="no-results">

                <h3>😕 No exact match found!</h3>

                <p>Try selecting another category or expected output.</p>

            </div>

        `;

        return;

    }


    const heading = document.createElement("h2");

    heading.textContent = "🎯 Recommended AI Tools";

    heading.className = "result-heading";

    resultContainer.appendChild(heading);


    const subtitle = document.createElement("p");

    subtitle.textContent = `Based on your requirement: "${description}"`;

    subtitle.className = "result-subtitle";

    resultContainer.appendChild(subtitle);


    recommendations.forEach((tool, index) => {

        const card = document.createElement("div");

        card.className = "result-card";

        card.innerHTML = `

            <div class="result-title">

                <h3>${tool.icon} ${tool.name}</h3>

                <span>${index === 0 ? "⭐ Top Match" : "Recommended"}</span>

            </div>

            <p>${tool.description}</p>

            <div class="result-details">

                <h4>💪 Strengths</h4>

                <ul>

                    ${tool.strengths.map(item => `<li>${item}</li>`).join("")}

                </ul>


                <h4>⚠️ Limitations</h4>

                <ul>

                    ${tool.limitations.map(item => `<li>${item}</li>`).join("")}

                </ul>


                <h4>💡 Example Use Case</h4>

                <p>${tool.useCase}</p>


                <h4>🔄 Recommended Workflow</h4>

                <p>${tool.workflow}</p>

            </div>

            <a href="${tool.link}" target="_blank" rel="noopener noreferrer">

                Visit ${tool.name} ↗

            </a>

        `;

        resultContainer.appendChild(card);

    });

}


// ==========================================
// 7. KEYBOARD SUPPORT
// ==========================================

document.addEventListener("keydown", function (event) {

    if (event.key === "Escape") {

        const modal = document.querySelector(".recommend-modal");

        if (modal) modal.remove();

    }

});


// ==========================================
// 8. INITIALIZE WEBSITE
// ==========================================

document.addEventListener("DOMContentLoaded", function () {

    initializeSearch();

    initializeCategories();

    console.log("🚀 AI Tool Navigator Initialized Successfully!");

});