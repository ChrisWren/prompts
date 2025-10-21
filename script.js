document.addEventListener('DOMContentLoaded', () => {
    // Sample current events topics (can be updated with actual events)
    const sampleTopics = [
        'Climate change and rising temperatures',
        'Artificial Intelligence revolution',
        'Social media impact on mental health',
        'Space exploration and Mars missions',
        'Remote work culture shift',
        'Electric vehicles and sustainable transport',
        'Cryptocurrency and digital finance',
        'Political polarization',
        'Global pandemic recovery',
        'Renewable energy transition',
        'Social justice movements',
        'Privacy in the digital age',
        'Economic inequality',
        'Virtual reality and the metaverse',
        'Gene editing and biotechnology',
        'Misinformation and fake news',
        'Housing affordability crisis',
        'Mental health awareness',
        'Automation and job displacement',
        'Ocean pollution and plastic waste'
    ];

    // Song idea templates by genre
    const songTemplates = {
        pop: {
            name: 'Pop/Mainstream',
            icon: '🎤',
            templates: [
                {
                    title: 'Anthemic Hook',
                    description: 'A catchy, uplifting anthem about [TOPIC] with a memorable chorus that brings people together'
                },
                {
                    title: 'Personal Story',
                    description: 'A relatable narrative about how [TOPIC] affected your daily life, told through personal experiences'
                },
                {
                    title: 'Dance-Pop Energy',
                    description: 'An upbeat dance track that turns the tension around [TOPIC] into empowering movement and energy'
                },
                {
                    title: 'Emotional Ballad',
                    description: 'A heartfelt slow-burn about the human cost and emotional impact of [TOPIC]'
                }
            ]
        },
        rock: {
            name: 'Rock/Alternative',
            icon: '🎸',
            templates: [
                {
                    title: 'Protest Anthem',
                    description: 'A powerful, guitar-driven protest song challenging the status quo around [TOPIC]'
                },
                {
                    title: 'Grungy Reflection',
                    description: 'Raw, distorted guitars expressing frustration and disillusionment about [TOPIC]'
                },
                {
                    title: 'Arena Rock Epic',
                    description: 'An epic, building track that captures the magnitude and importance of [TOPIC]'
                },
                {
                    title: 'Alternative Introspection',
                    description: 'A moody, atmospheric piece exploring the psychological impact of [TOPIC]'
                }
            ]
        },
        hiphop: {
            name: 'Hip-Hop/Rap',
            icon: '🎧',
            templates: [
                {
                    title: 'Conscious Rap',
                    description: 'Lyrical storytelling with sharp social commentary on [TOPIC] and its impact on communities'
                },
                {
                    title: 'Trap Commentary',
                    description: 'Heavy 808s and rapid-fire verses breaking down the real talk about [TOPIC]'
                },
                {
                    title: 'Boom Bap Narrative',
                    description: 'Classic hip-hop beat with storytelling verses documenting the timeline of [TOPIC]'
                },
                {
                    title: 'Street Perspective',
                    description: 'Raw, authentic perspective on how [TOPIC] affects everyday people in the streets'
                }
            ]
        },
        country: {
            name: 'Country',
            icon: '🤠',
            templates: [
                {
                    title: 'Small Town Story',
                    description: 'A narrative about how [TOPIC] is changing life in small-town America'
                },
                {
                    title: 'Working Class Anthem',
                    description: 'A song for the everyday people dealing with the realities of [TOPIC]'
                },
                {
                    title: 'Nostalgic Reflection',
                    description: 'Reflecting on simpler times before [TOPIC] changed everything'
                },
                {
                    title: 'Honky-Tonk Truth',
                    description: 'An upbeat, foot-stomping track about facing [TOPIC] with resilience and humor'
                }
            ]
        },
        electronic: {
            name: 'Electronic/Dance',
            icon: '🎹',
            templates: [
                {
                    title: 'Progressive Build',
                    description: 'A building electronic journey that mirrors the escalation and evolution of [TOPIC]'
                },
                {
                    title: 'Synth-Wave Nostalgia',
                    description: 'Retro-futuristic synths exploring the intersection of past and future in [TOPIC]'
                },
                {
                    title: 'Club Banger',
                    description: 'High-energy dance floor anthem that transforms anxiety about [TOPIC] into collective movement'
                },
                {
                    title: 'Ambient Meditation',
                    description: 'Ethereal, atmospheric soundscape for processing and reflecting on [TOPIC]'
                }
            ]
        },
        indie: {
            name: 'Singer-Songwriter/Indie',
            icon: '🎵',
            templates: [
                {
                    title: 'Acoustic Confession',
                    description: 'Intimate, stripped-down reflection on personal feelings about [TOPIC]'
                },
                {
                    title: 'Indie Folk Tale',
                    description: 'Poetic storytelling with folk instrumentation weaving metaphors around [TOPIC]'
                },
                {
                    title: 'Lo-Fi Contemplation',
                    description: 'Bedroom-recorded honest thoughts and observations about [TOPIC]'
                },
                {
                    title: 'Quirky Perspective',
                    description: 'An unconventional, creative take on [TOPIC] with unexpected instruments and arrangements'
                }
            ]
        }
    };

    const eventTopicInput = document.getElementById('eventTopic');
    const randomEventBtn = document.getElementById('randomEventBtn');
    const generateBtn = document.getElementById('generateBtn');
    const genreFilter = document.getElementById('genreFilter');
    const ideasContainer = document.getElementById('ideas-container');

    // Get random topic
    randomEventBtn.addEventListener('click', () => {
        const randomTopic = sampleTopics[Math.floor(Math.random() * sampleTopics.length)];
        eventTopicInput.value = randomTopic;
    });

    // Generate song ideas
    generateBtn.addEventListener('click', () => {
        const topic = eventTopicInput.value.trim() || 'current events';
        const selectedGenre = genreFilter.value;
        generateIdeas(topic, selectedGenre);
    });

    // Allow Enter key to generate
    eventTopicInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            generateBtn.click();
        }
    });

    function generateIdeas(topic, genreFilter) {
        ideasContainer.innerHTML = '';

        const genres = genreFilter === 'all'
            ? Object.keys(songTemplates)
            : [genreFilter];

        genres.forEach(genreKey => {
            const genre = songTemplates[genreKey];
            const genreDiv = document.createElement('div');
            genreDiv.className = 'genre-category';

            let genreHTML = `
                <h3>${genre.icon} ${genre.name}</h3>
                <div class="ideas-grid">
            `;

            genre.templates.forEach(template => {
                const ideaText = template.description.replace(/\[TOPIC\]/g, topic);
                genreHTML += `
                    <div class="song-idea">
                        <h4>${template.title}</h4>
                        <p>${ideaText}</p>
                        <div class="idea-actions">
                            <button class="copy-btn" data-text="${template.title}: ${ideaText}">Copy</button>
                            <button class="expand-btn">Expand Idea</button>
                        </div>
                        <div class="expanded-content" style="display: none;">
                            <p><strong>Suggested Elements:</strong></p>
                            <ul>
                                ${generateSuggestions(genreKey, template.title, topic)}
                            </ul>
                        </div>
                    </div>
                `;
            });

            genreHTML += '</div>';
            genreDiv.innerHTML = genreHTML;
            ideasContainer.appendChild(genreDiv);
        });

        addInteractionListeners();
    }

    function generateSuggestions(genre, templateTitle, topic) {
        const suggestions = {
            pop: [
                'Verse 1: Personal experience or observation',
                'Pre-chorus: Building emotional intensity',
                'Chorus: Universal message everyone can sing along to',
                'Bridge: Moment of reflection or hope',
                'Production: Polished, radio-friendly sound with strong melody'
            ],
            rock: [
                'Intro: Powerful guitar riff or atmospheric build',
                'Verse: Raw storytelling with edge',
                'Chorus: Anthemic, singable hook',
                'Guitar solo: Emotional expression through instrumentation',
                'Production: Live, energetic sound with dynamic changes'
            ],
            hiphop: [
                'Beat: Consider tempo and mood that matches the message',
                'Verse 1: Set the scene and context',
                'Hook: Memorable, repeatable phrase',
                'Verse 2: Deeper dive, personal perspective',
                'Production: Strong bass, crisp drums, atmospheric elements'
            ],
            country: [
                'Opening: Set the scene (small town, rural imagery)',
                'Verse: Tell the story with specific details',
                'Chorus: Heartfelt, relatable message',
                'Instrumentation: Steel guitar, acoustic, fiddle',
                'Production: Warm, organic sound'
            ],
            electronic: [
                'Intro: Establish the atmosphere and mood',
                'Build-up: Layer synths and percussion',
                'Drop: Main hook with full production',
                'Breakdown: Stripped back moment',
                'Production: Clean, digital sound with creative sound design'
            ],
            indie: [
                'Arrangement: Start simple, add layers thoughtfully',
                'Lyrics: Honest, conversational, poetic',
                'Instrumentation: Acoustic guitars, keys, subtle electronics',
                'Vocals: Intimate, close-mic feeling',
                'Production: Warm, authentic, maybe intentionally imperfect'
            ]
        };

        return suggestions[genre].map(s => `<li>${s}</li>`).join('');
    }

    function addInteractionListeners() {
        // Copy buttons
        const copyButtons = document.querySelectorAll('.copy-btn');
        copyButtons.forEach(button => {
            button.addEventListener('click', () => {
                const text = button.getAttribute('data-text');
                navigator.clipboard.writeText(text).then(() => {
                    const originalText = button.textContent;
                    button.textContent = 'Copied!';
                    button.classList.add('copied');
                    setTimeout(() => {
                        button.textContent = originalText;
                        button.classList.remove('copied');
                    }, 2000);
                });
            });
        });

        // Expand buttons
        const expandButtons = document.querySelectorAll('.expand-btn');
        expandButtons.forEach(button => {
            button.addEventListener('click', () => {
                const songIdea = button.closest('.song-idea');
                const expandedContent = songIdea.querySelector('.expanded-content');
                const isVisible = expandedContent.style.display !== 'none';

                if (isVisible) {
                    expandedContent.style.display = 'none';
                    button.textContent = 'Expand Idea';
                } else {
                    expandedContent.style.display = 'block';
                    button.textContent = 'Collapse';
                }
            });
        });
    }

    // Initialize with a random topic
    randomEventBtn.click();
    generateBtn.click();
});
