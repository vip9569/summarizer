const HF_TOKEN = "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"; // 🔑 replace with your real key
const HF_MODEL = "facebook/bart-large-cnn";

// const HF_TOKEN = "hf_your_api_key_here"; // ⚠️ Do not use in production

document.getElementById("summarizeBtn").addEventListener("click", async () => {
  let [tab] = await chrome.tabs.query({ active: true, currentWindow: true });

  chrome.scripting.executeScript(
    {
      target: { tabId: tab.id },
      function: () => document.body.innerText,
    },
    async (results) => {
      try {
        const pageText = results[0].result;

        // const response = await fetch(
        //   "https://api-inference.huggingface.co/models/facebook/bart-large-cnn",
        //   {
        //     method: "POST",
        //     headers: {
        //       Authorization: `Bearer ${HF_TOKEN}`,
        //       "Content-Type": "application/json",
        //     },
        //     body: JSON.stringify({ inputs: pageText }),
        //   }
        // );

        // if (!response.ok) {
        //   throw new Error(await response.text());
        // }

        // const data = await response.json();
        // console.log("Summary:", data);

        document.getElementById("summary").textContent = pageText;
        //   data[0]?.summary_text || "Error: " + JSON.stringify(data);
      } catch (err) {
        console.error("Summarization failed:", err);
        document.getElementById("summary").textContent =
          "Error: " + err.message;
      }
    }
  );
});
