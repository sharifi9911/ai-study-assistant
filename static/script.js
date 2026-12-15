
const studyText = document.getElementById("studyText");
const result = document.getElementById("result");

const explainBtn = document.getElementById("explainBtn");
const summaryBtn = document.getElementById("summaryBtn");
const questionsBtn = document.getElementById("questionsBtn");
const questionCount = document.getElementById("questionCount");
const buttons = [explainBtn, summaryBtn, questionsBtn];

const copyBtn = document.getElementById("copyBtn");
const copyStatus = document.getElementById("copyStatus");

copyBtn.addEventListener("click", async function () {
    try {
        await navigator.clipboard.writeText(result.textContent);
        copyStatus.textContent = "Copied!";
    } catch (error) {
        copyStatus.textContent = "Unable to copy the answer.";
    }
});

async function handleStudyAction(action) {
    copyBtn.disabled = true;
    copyStatus.textContent = "";
    const text = studyText.value.trim();

    if (text === "") {
        result.textContent = "Please enter your study text first.";
        return;
    }

    if (text.length > 3000) {
        result.textContent = "Maximum 3000 characters allowed.";
        return;
    }

    buttons.forEach(button => button.disabled = true);
    result.textContent = "AI is generating your response...";

    try {
        const response = await fetch("/api/study", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
    text: text,
    action: action,
    language: document.getElementById("language").value,
    difficulty: document.getElementById("difficulty").value,
    question_count: action === "questions"
        ? Number(questionCount.value)
        : 5
})
        });

        const data = await response.json();

        if (!response.ok) {
            result.textContent = data.error || "Something went wrong.";
            return;
        }

        result.textContent = data.result;
        copyBtn.disabled = false;

    } catch (error) {
        result.textContent =
            "Unable to connect to the AI server. Please try again.";
    } finally {
        buttons.forEach(button => button.disabled = false);
    }
}

explainBtn.addEventListener("click", function () {
    handleStudyAction("explain");
});

summaryBtn.addEventListener("click", function () {
    handleStudyAction("summarize");
});

questionsBtn.addEventListener("click", function () {
    handleStudyAction("questions");
});



const themeBtn = document.getElementById("themeBtn");

function setTheme(dark) {
    document.body.classList.toggle("dark-mode", dark);
    themeBtn.textContent = dark ? "Light Mode" : "Dark Mode";
    themeBtn.setAttribute("aria-pressed", String(dark));
    localStorage.setItem("studyTheme", dark ? "dark" : "light");
}

setTheme(localStorage.getItem("studyTheme") === "dark");

themeBtn.addEventListener("click", function () {
    setTheme(!document.body.classList.contains("dark-mode"));
});
