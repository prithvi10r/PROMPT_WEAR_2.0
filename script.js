async function simulateAIGeneration() {
    const promptBox = document.getElementById("ai-prompt").value;
    const mockup = document.getElementById("mockup-display");

    if (!promptBox.trim()) {
        alert("Please enter a design prompt first!");
        return;
    }

    mockup.innerHTML = `
        <span style="color: var(--primary-accent);">
            Generating graphic... ⚡
        </span>
    `;

    try {
        const response = await fetch(
            "http://127.0.0.1:5000/generate",
            {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    prompt: promptBox
                })
            }
        );

        if (!response.ok) {
            throw new Error(`Server Error: ${response.status}`);
        }

        const data = await response.json();

        console.log("NVIDIA Response:", data);

        if (
            !data.artifacts ||
            !data.artifacts.length ||
            !data.artifacts[0].base64
        ) {
            throw new Error("No image returned from API");
        }

        const imageSrc =
            `data:image/jpeg;base64,${data.artifacts[0].base64}`;

        mockup.innerHTML = `
            <img
                src="${imageSrc}"
                alt="Generated Graphic"
                style="
                    width:180px;
                    height:180px;
                    object-fit:contain;
                    border-radius:8px;
                    border:2px dashed var(--primary-accent);
                    background:#000;
                "
            />

            <span
                style="
                    font-size:0.8rem;
                    color:var(--text-muted);
                    margin-top:10px;
                    display:block;
                "
            >
                Applied to ${currentGarment}
            </span>
        `;

        generatedDesignStatus = promptBox;

    } catch (error) {

        console.error(error);

        mockup.innerHTML = `
            <span style="color:#ff4444;font-weight:bold;">
                Generation Failed!
            </span>

            <br>

            <span style="font-size:0.8rem;color:var(--text-muted);">
                ${error.message}
            </span>
        `;
    }
}