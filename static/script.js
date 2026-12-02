
const studyText = document.getElementById("studyText");
const result = document.getElementById("result");

const explainBtn = document.getElementById("explainBtn");
const summaryBtn = document.getElementById("summaryBtn");
const questionsBtn = document.getElementById("questionsBtn");
const questionCount = document.getElementById("questionCount");
const buttons = [explainBtn, summaryBtn, questionsBtn];

async function handleStudyAction(action) {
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

