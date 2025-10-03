document.addEventListener('DOMContentLoaded', () => {
    const prompts = {
        'Vibe Coding 🎧': [
            'What's your current coding mood when working on [var1]?',
            'What music are you listening to while coding [var1]?',
            'Share a code snippet you're proud of from [var1].',
            'What's a new tool or technology you're excited about for [var1]?',
            'Describe your ideal coding environment when you are in [var2].'
        ],
        'Music Discovery 🎶': [
            'What's a song you have on repeat right now from your time in [var2]?',
            'What's a new artist you've discovered from [var2]?',
            'What's a concert you'll never forget in [var2]?',
            'Create a mini-playlist for a specific mood (e.g., focus, workout, chill) inspired by [var2].',
            'What's a song that always makes you happy when you think of [var2]?'
        ],
        'Travel Journal ✈️': [
            'Where are you dreaming of traveling to next after [var2]?',
            'Share a travel photo from [var2].',
            'What's a travel tip you swear by for visiting [var2]?',
            'What's the most delicious food you've had while traveling in [var2]?',
            'Describe a place that took your breath away in [var2].'
        ]
    };

    const promptsContainer = document.getElementById('prompts-container');
    const var1Input = document.getElementById('variable1');
    const var2Input = document.getElementById('variable2');

    function renderPrompts() {
        let var1 = var1Input.value || '[var1]';
        let var2 = var2Input.value || '[var2]';
        promptsContainer.innerHTML = '';

        for (const category in prompts) {
            const categoryDiv = document.createElement('div');
            categoryDiv.className = 'prompt-category';
            let categoryHTML = `<h3>${category}</h3>`;

            prompts[category].forEach(promptTemplate => {
                const promptText = promptTemplate.replace(/\\[var1\\]/g, var1).replace(/\\[var2\\]/g, var2);
                categoryHTML += `
                    <div class="prompt">
                        <span class="prompt-text">${promptText}</span>
                        <button class="copy-btn">Copy</button>
                    </div>
                `;
            });
            categoryDiv.innerHTML = categoryHTML;
            promptsContainer.appendChild(categoryDiv);
        }

        addCopyListeners();
    }

    function addCopyListeners() {
        const copyButtons = document.querySelectorAll('.copy-btn');
        copyButtons.forEach(button => {
            button.addEventListener('click', () => {
                const promptText = button.previousElementSibling.textContent;
                navigator.clipboard.writeText(promptText).then(() => {
                    button.textContent = 'Copied!';
                    setTimeout(() => {
                        button.textContent = 'Copy';
                    }, 2000);
                });
            });
        });
    }

    var1Input.addEventListener('input', renderPrompts);
    var2Input.addEventListener('input', renderPrompts);

    renderPrompts();
});