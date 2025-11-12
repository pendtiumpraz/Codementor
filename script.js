document.addEventListener('DOMContentLoaded', () => {
    // Navigation handling
    const navLinks = document.querySelectorAll('nav a');
    const sections = document.querySelectorAll('section');
    
    // Initialize animations for dashboard on first load
    const dashboard = document.getElementById('dashboard');
    if (dashboard && dashboard.classList.contains('active-section')) {
        setTimeout(() => {
            animateProgressBars();
            animateDashboardStats();
        }, 300);
    }
    
    // Pagination handling - Fix for all pagination types
    function initializePagination() {
        // Handle regular page buttons in challenges and projects
        document.querySelectorAll('.pagination .page-btn').forEach(button => {
            button.addEventListener('click', function() {
                const pageNumber = this.getAttribute('data-page');
                const section = this.closest('section');
                if (!section || !pageNumber) return;
                
                // Remove active class from all buttons in this pagination
                const paginationBtns = this.closest('.pagination').querySelectorAll('.page-btn');
                paginationBtns.forEach(btn => btn.classList.remove('active'));
                this.classList.add('active');
                
                // Handle different section types
                if (section.id === 'challenges') {
                    // Hide all pages first
                    section.querySelectorAll('.challenge-list').forEach(page => {
                        page.classList.remove('active-page');
                    });
                    // Show the selected page
                    const activePage = section.querySelector(`.challenge-list.page-${pageNumber}`);
                    if (activePage) activePage.classList.add('active-page');
                }
                else if (section.id === 'projects') {
                    // Hide all pages first
                    section.querySelectorAll('.projects-grid').forEach(page => {
                        page.classList.remove('active-page');
                    });
                    // Show the selected page
                    const activePage = section.querySelector(`.projects-grid.page-${pageNumber}`);
                    if (activePage) activePage.classList.add('active-page');
                }
            });
        });
        
        // Handle pagination buttons with learning-page-X format
        document.querySelectorAll('.pagination .pagination-btn').forEach(button => {
            button.addEventListener('click', function() {
                const pageId = this.getAttribute('data-page');
                const section = this.closest('section');
                if (!section || !pageId) return;
                
                // Remove active class from all buttons in this pagination
                const paginationBtns = this.closest('.pagination').querySelectorAll('.pagination-btn');
                paginationBtns.forEach(btn => btn.classList.remove('active'));
                this.classList.add('active');
                
                if (section.id === 'learn') {
                    // Hide all learning pages first
                    section.querySelectorAll('.learning-topics-page').forEach(page => {
                        page.classList.remove('active');
                    });
                    // Show the selected page
                    const activePage = document.getElementById(pageId);
                    if (activePage) activePage.classList.add('active');
                }
            });
        });
    }
    
    // Initialize pagination when the page loads
    initializePagination();
    
    navLinks.forEach(link => {
        if (!link) return;
        
        link.addEventListener('click', (e) => {
            e.preventDefault();
            
            // Remove active class from all links
            navLinks.forEach(l => {
                if (l) l.classList.remove('active');
            });
            
            // Add active class to clicked link
            link.classList.add('active');
            
            // Hide all sections
            sections.forEach(section => {
                if (section) section.classList.remove('active-section');
            });
            
            // Show the corresponding section
            const sectionId = link.getAttribute('data-section');
            if (!sectionId) return;
            
            const targetSection = document.getElementById(sectionId);
            if (targetSection) targetSection.classList.add('active-section');
            
            // Menampilkan AI response yang sesuai dengan tab yang aktif
            showActiveTab(sectionId);
            
            // Animate elements if dashboard is selected
            if (sectionId === 'dashboard') {
                setTimeout(() => {
                    animateProgressBars();
                    animateDashboardStats();
                }, 300);
            }
            
            // Close sidebar on mobile after navigation
            if (window.innerWidth <= 768) {
                const sidebar = document.querySelector('.sidebar');
                if (sidebar) sidebar.classList.remove('active');
            }
        });
    });

    // FAQ Interactions
    const faqQuestions = document.querySelectorAll('.faq-question');
    faqQuestions.forEach(question => {
        if (!question) return;
        
        question.addEventListener('click', () => {
            const answer = question.nextElementSibling;
            if (!answer) return;
            
            const icon = question.querySelector('i');
            
            // Toggle answer visibility
            if (answer.style.maxHeight) {
                answer.style.maxHeight = null;
                if (icon) {
                    icon.classList.remove('fa-chevron-up');
                    icon.classList.add('fa-chevron-down');
                }
            } else {
                answer.style.maxHeight = answer.scrollHeight + 'px';
                if (icon) {
                    icon.classList.remove('fa-chevron-down');
                    icon.classList.add('fa-chevron-up');
                }
            }
        });
    });
    
    // Hide all FAQ answers initially
    document.querySelectorAll('.faq-answer').forEach(answer => {
        if (answer) answer.style.maxHeight = null;
    });
    
    // Animate dashboard stats
    function animateDashboardStats() {
        const statNumbers = document.querySelectorAll('.stat-number');
        statNumbers.forEach(stat => {
            if (!stat) return;
            
            const finalValue = parseInt(stat.textContent);
            if (isNaN(finalValue)) return;
            
            let currentValue = 0;
            const increment = finalValue / 30; // Animate in 30 steps
            const interval = setInterval(() => {
                currentValue += increment;
                if (currentValue >= finalValue) {
                    clearInterval(interval);
                    stat.textContent = finalValue;
                } else {
                    stat.textContent = Math.round(currentValue);
                }
            }, 20);
        });
    }

    // Hamburger menu toggle
    const hamburgerMenu = document.querySelector('.hamburger-menu');
    if (hamburgerMenu) {
        hamburgerMenu.addEventListener('click', () => {
            const sidebar = document.querySelector('.sidebar');
            if (sidebar) {
                sidebar.classList.toggle('active');
            }
        });
    }
    
    // Challenge filter buttons
    const filterButtons = document.querySelectorAll('.filter-btn');
    const challenges = document.querySelectorAll('.challenge');
    
    filterButtons.forEach(button => {
        if (!button) return;
        
        button.addEventListener('click', () => {
            // Remove active class from all buttons
            filterButtons.forEach(btn => {
                if (btn) btn.classList.remove('active');
            });
            
            // Add active class to clicked button
            button.classList.add('active');
            
            const filter = button.getAttribute('data-filter');
            if (!filter) return;
            
            // Show/hide challenges based on filter
            challenges.forEach(challenge => {
                if (!challenge) return;
                
                if (filter === 'all' || challenge.getAttribute('data-difficulty') === filter) {
                    challenge.style.display = 'flex';
                } else {
                    challenge.style.display = 'none';
                }
            });
        });
    });
    
    // Copy Response button
    const copyResponseBtn = document.getElementById('copy-response');
    if (copyResponseBtn) {
        copyResponseBtn.addEventListener('click', () => {
            const responseContent = document.getElementById('ai-response')?.innerText || '';
            navigator.clipboard.writeText(responseContent)
                .then(() => {
                    // Show a temporary tooltip or notification
                    const button = document.getElementById('copy-response');
                    if (button) {
                        const originalIcon = button.innerHTML;
                        button.innerHTML = '<i class="fas fa-check"></i>';
                        setTimeout(() => {
                            button.innerHTML = originalIcon;
                        }, 2000);
                    }
                })
                .catch(err => {
                    console.error('Could not copy text: ', err);
                });
        });
    } else {
        console.warn("Element with ID 'copy-response' not found");
    }
    
    // Clear response button
    const clearResponseBtn = document.getElementById('clear-response');
    if (clearResponseBtn) {
        clearResponseBtn.addEventListener('click', () => {
            const responseDiv = document.getElementById('ai-response');
            if (responseDiv) {
                responseDiv.innerHTML = `
                    <div class="welcome-message">
                        <h3>Welcome to CodeMentor AI!</h3>
                        <p>Select a learning topic, try a coding challenge, or ask any programming question to get started.</p>
                    </div>
                `;
            }
        });
    } else {
        console.warn("Element with ID 'clear-response' not found");
    }
    
    // Learning topics handling
    const topics = document.querySelectorAll('.topic');
    topics.forEach(topic => {
        if (topic) {
            topic.addEventListener('click', () => {
                const topicName = topic.getAttribute('data-topic');
                if (!topicName) return;
                
                showLoadingOverlay();
                
                // Generate content based on the selected topic
                generateTopicContent(topicName)
                    .then(response => {
                        updateAIResponse(response);
                        hideLoadingOverlay();
                    })
                    .catch(error => {
                        handleError(error);
                        hideLoadingOverlay();
                    });
            });
        }
    });
    
    // Challenge handling
    challenges.forEach(challenge => {
        if (challenge) {
            challenge.addEventListener('click', () => {
                const challengeTitle = challenge.querySelector('h3')?.textContent;
                if (!challengeTitle) return;
                
                showLoadingOverlay();
                
                // Generate challenge details
                generateChallengeDetails(challengeTitle)
                    .then(response => {
                        updateAIResponse(response);
                        hideLoadingOverlay();
                    })
                    .catch(error => {
                        handleError(error);
                        hideLoadingOverlay();
                    });
            });
        }
    });
    
    // Recommended items handling
    const recommendedItems = document.querySelectorAll('.recommended-item');
    recommendedItems.forEach(item => {
        if (item) {
            item.addEventListener('click', () => {
                const title = item.querySelector('h4')?.textContent;
                if (!title) return;
                
                showLoadingOverlay();
                
                // Generate content based on the recommendation
                const prompt = `Give me a detailed lesson on ${title}. Include code examples, explanations and best practices.`;
                
                askAI(prompt)
                    .then(response => {
                        updateAIResponse(response);
                        hideLoadingOverlay();
                    })
                    .catch(error => {
                        handleError(error);
                        hideLoadingOverlay();
                    });
            });
        }
    });
    
    // Ask button handling
    const askButton = document.getElementById('ask-button');
    if (askButton) {
        askButton.addEventListener('click', () => {
            const questionInput = document.getElementById('learn-question');
            if (!questionInput) return;
            
            const question = questionInput.value.trim();
            if (!question) return;
            
            showLoadingOverlay();
            askAI(question)
                .then(response => {
                    updateAIResponse(response);
                    hideLoadingOverlay();
                })
                .catch(error => {
                    handleError(error);
                    hideLoadingOverlay();
                });
        });
    } else {
        console.warn("Element with ID 'ask-button' not found");
    }
    
    // Generate challenge button handling
    const generateChallengeBtn = document.getElementById('generate-challenge');
    if (generateChallengeBtn) {
        generateChallengeBtn.addEventListener('click', () => {
            const challengePromptInput = document.getElementById('custom-challenge-prompt');
            if (!challengePromptInput) return;
            
            const challengePrompt = challengePromptInput.value.trim();
            if (!challengePrompt) return;
            
            showLoadingOverlay();
            generateCustomChallenge(challengePrompt)
                .then(response => {
                    updateAIResponse(response);
                    hideLoadingOverlay();
                })
                .catch(error => {
                    handleError(error);
                    hideLoadingOverlay();
                });
        });
    } else {
        console.warn("Element with ID 'generate-challenge' not found");
    }
    
    // Explain code button handling
    const explainBtn = document.getElementById('explain-btn');
    if (explainBtn) {
        explainBtn.addEventListener('click', () => {
            const explanationInput = document.getElementById('explanation-input');
            if (!explanationInput) return;
            
            const code = explanationInput.value.trim();
            if (!code) {
                // Tampilkan pesan error jika tidak ada kode
                const responseContainer = document.querySelector('#explain-ai-response .response-content');
                if (responseContainer) {
                    responseContainer.innerHTML = `
                        <div style="color: var(--danger-color); padding: 15px; border: 1px solid var(--danger-color); border-radius: var(--border-radius-sm); margin-bottom: 15px;">
                            <i class="fas fa-exclamation-circle"></i> Please paste some code to explain.
                        </div>
                        <div class="welcome-message">
                            <h2>Code Explanation Assistant 🔍</h2>
                            <p>Paste your code in the text area above, and I'll provide a detailed explanation.</p>
                        </div>
                    `;
                }
                
                const explainAiResponse = document.getElementById('explain-ai-response');
                if (explainAiResponse) {
                    explainAiResponse.style.display = 'block';
                }
                return;
            }
            
            showLoadingOverlay();
            
            // Get selected language
            const codeLangSelect = document.getElementById('code-lang-select');
            const selectedLang = codeLangSelect ? codeLangSelect.value : 'javascript';
            
            // Generate explanation
            explainCode(code, selectedLang)
                .then(response => {
                    updateAIResponse(response);
                    hideLoadingOverlay();
                })
                .catch(error => {
                    handleError(error);
                    hideLoadingOverlay();
                });
        });
    } else {
        console.warn("Element with ID 'explain-btn' not found");
    }
    
    // Debug code button handling
    const debugBtn = document.getElementById('debug-btn');
    if (debugBtn) {
        debugBtn.addEventListener('click', () => {
            const debugInput = document.getElementById('debug-input');
            if (!debugInput) return;
            
            const code = debugInput.value.trim();
            const debugIssue = document.getElementById('debug-issue');
            const description = debugIssue ? debugIssue.value.trim() : '';
            
            if (!code) {
                // Tampilkan pesan error jika tidak ada kode
                const responseContainer = document.querySelector('#debug-ai-response .response-content');
                if (responseContainer) {
                    responseContainer.innerHTML = `
                        <div style="color: var(--danger-color); padding: 15px; border: 1px solid var(--danger-color); border-radius: var(--border-radius-sm); margin-bottom: 15px;">
                            <i class="fas fa-exclamation-circle"></i> Please paste some code to debug.
                        </div>
                        <div class="welcome-message">
                            <h2>Debug Assistant 🐛</h2>
                            <p>Paste your code and describe the issue you're experiencing.</p>
                        </div>
                    `;
                }
                
                const debugAiResponse = document.getElementById('debug-ai-response');
                if (debugAiResponse) {
                    debugAiResponse.style.display = 'block';
                }
                return;
            }
            
            showLoadingOverlay();
            
            // Get selected language
            const debugLangSelect = document.getElementById('debug-lang-select');
            const selectedLang = debugLangSelect ? debugLangSelect.value : 'javascript';
            
            // Debug code
            debugCode(code, description, selectedLang)
                .then(response => {
                    updateAIResponse(response);
                    hideLoadingOverlay();
                })
                .catch(error => {
                    handleError(error);
                    hideLoadingOverlay();
                });
        });
    } else {
        console.warn("Element with ID 'debug-btn' not found");
    }
    
    // Project button handling
    const projectButtons = document.querySelectorAll('.project-btn');
    projectButtons.forEach(button => {
        button.addEventListener('click', (e) => {
            e.stopPropagation();
            const projectCard = button.closest('.project-card');
            const projectTitle = projectCard.querySelector('h3').textContent;
            const projectStatus = projectCard.querySelector('.project-status').textContent;
            const buttonText = button.textContent;
            
            let prompt;
            if (buttonText === 'Continue' || buttonText === 'Start') {
                prompt = `I want to work on my "${projectTitle}" project. It is currently "${projectStatus}". Can you help me with the next steps and provide guidance on how to proceed?`;
            } else if (buttonText === 'View') {
                prompt = `I have completed my "${projectTitle}" project. Can you help me review it, suggest improvements, and provide ideas for extending it?`;
            }
            
            showLoadingOverlay();
            askAI(prompt)
                .then(response => {
                    updateAIResponse(response);
                    hideLoadingOverlay();
                })
                .catch(error => {
                    handleError(error);
                    hideLoadingOverlay();
                });
        });
    });
    
    // Add new project card handling
    document.querySelector('.add-project-card').addEventListener('click', () => {
        const prompt = "I want to start a new coding project. Can you suggest some interesting project ideas that would help me improve my skills? For each idea, provide a brief description and the technologies I would need to use.";
        
        showLoadingOverlay();
        askAI(prompt)
            .then(response => {
                updateAIResponse(response);
                hideLoadingOverlay();
            })
            .catch(error => {
                handleError(error);
                hideLoadingOverlay();
            });
    });
    
    // API interaction functions
    async function callAI(prompt) {
        // Replace with your actual API key in a production environment
        // NEVER expose your API key in client-side code in a real application
        // This is for demonstration purposes only
        const API_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiJuaXZpYXNla3NpQGdtYWlsLmNvbSIsImlhdCI6MTczODk4NjA3OH0.Yu0lSOnRbKsaXeR5joxClbbzSBlUu61llDQJWmnttmY';
        const API_URL = 'https://api.hyperbolic.xyz/v1/chat/completions';
        
        try {
            const response = await fetch(API_URL, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${API_KEY}`
                },
                body: JSON.stringify({
                    model: 'deepseek-ai/DeepSeek-V3',
                    messages: [
                        {
                            role: 'system',
                            content: 'You are CodeMentor AI, an expert coding tutor that helps people learn programming concepts, explains code, and helps debug issues. You provide clear, concise, and correct code examples when appropriate. Format code examples using markdown code blocks with the appropriate language specified.'
                        },
                        {
                            role: 'user',
                            content: prompt
                        }
                    ],
                    max_tokens: 10000,
                    temperature: 0.1,
                    top_p: 0.9,
                    stream: false
                })
            });
            
            if (!response.ok) {
                throw new Error(`API Error: ${response.status}`);
            }
            
            const data = await response.json();
            return data.choices[0].message.content;
        } catch (error) {
            console.error('Error calling AI:', error);
            throw error;
        }
    }
    
    // Topic-specific prompts
    async function generateTopicContent(topic) {
        const topicPrompts = {
            'javascript-basics': "Teach me the basics of JavaScript programming. Cover variables, data types, functions, and control flow. Include simple code examples for each concept.",
            'html-css': "Explain the fundamentals of HTML and CSS for web development. Cover the basic structure of an HTML document, common tags, and how to style elements with CSS. Include simple examples.",
            'python': "Teach me the basics of Python programming. Cover variables, data types, functions, loops, and control flow. Include simple code examples for each concept.",
            'java': "Explain the fundamentals of Java programming. Cover classes, objects, inheritance, polymorphism, and exception handling. Include simple code examples.",
            'cpp': "Teach me the basics of C++ programming. Cover variables, data types, functions, classes, and memory management. Include simple code examples for each concept.",
            'csharp': "Explain the fundamentals of C# programming. Cover classes, objects, LINQ, and working with the .NET framework. Include simple code examples.",
            'golang': "Teach me the basics of Go programming. Cover goroutines, channels, interfaces, and error handling. Include simple code examples for each concept.",
            'ruby': "Explain the fundamentals of Ruby programming. Cover classes, modules, blocks, and metaprogramming. Include simple code examples.",
            'php': "Teach me the basics of PHP programming for web development. Cover variables, functions, classes, and how to interact with databases. Include simple code examples.",
            'swift': "Explain the fundamentals of Swift programming for iOS development. Cover variables, optionals, classes, structs, and UI elements. Include simple code examples.",
            'kotlin': "Teach me the basics of Kotlin programming for Android development. Cover variables, null safety, coroutines, and building Android UIs. Include simple code examples.",
            'rust': "Explain the fundamentals of Rust programming. Cover ownership, borrowing, lifetimes, and traits. Include simple code examples.",
            'algorithms': "Explain fundamental algorithms and data structures for beginners. Cover arrays, linked lists, stacks, queues, and simple search algorithms. Provide JavaScript implementations.",
            'apis': "Teach me how to work with web APIs using JavaScript. Explain what APIs are, how to make requests, and how to handle responses. Include a simple example using the Fetch API.",
            'react-basics': "Teach me the basics of React. Cover components, props, state, and hooks. Include simple examples for each concept.",
            'node-express': "Explain how to build server-side applications with Node.js and Express. Cover routing, middleware, and API creation."
        };
        
        return await callAI(topicPrompts[topic] || "Please provide an overview of programming fundamentals.");
    }
    
    async function generateChallengeDetails(challenge) {
        const prompt = `Provide a detailed coding challenge for: ${challenge}. Include:
        1. A clear problem statement
        2. Example inputs and expected outputs
        3. Constraints or requirements
        4. Hints for approaching the solution
        5. A step-by-step walkthrough of the solution
        6. The complete solution code in JavaScript
        `;
        
        return await callAI(prompt);
    }
    
    async function askAI(question) {
        return await callAI(question);
    }
    
    async function generateCustomChallenge(challengePrompt) {
        const prompt = `Create a coding challenge based on this request: "${challengePrompt}". Include:
        1. A clear problem statement
        2. Example inputs and expected outputs
        3. Constraints or requirements
        4. Hints for approaching the solution
        5. A step-by-step walkthrough of the solution
        6. The complete solution code in JavaScript
        `;
        
        return await callAI(prompt);
    }
    
    async function explainCode(code, language) {
        const prompt = `Explain the following ${language} code in detail. Break down what each part does, any patterns used, and how it works:
        
        \`\`\`${language}
        ${code}
        \`\`\`
        
        Be thorough but clear in your explanation, assuming I'm learning to code. Include:
        1. Overview of what the code does
        2. Explanation of each function or block
        3. Key programming concepts used
        4. Any potential improvements or best practices`;
        
        return await callAI(prompt);
    }
    
    async function debugCode(code, description, language) {
        const prompt = `Debug the following ${language} code and explain any issues found:
        
        \`\`\`${language}
        ${code}
        \`\`\`
        
        ${description ? `Additional context about the issue: ${description}` : ''}
        
        Please provide:
        1. Identification of any errors or bugs in the code
        2. Explanation of why these issues are problematic
        3. A fixed version of the code with comments explaining the changes
        4. Optimization suggestions and best practices
        5. A summary of what was fixed`;
        
        return await callAI(prompt);
    }
    
    // Helper functions - Perbaikan fungsi updateAIResponse
    function updateAIResponse(content) {
        // Tentukan tab yang aktif saat ini
        const activeSection = document.querySelector('nav a.active').getAttribute('data-section');
        
        // Tentukan target container berdasarkan tab yang aktif
        let responseContainerId = `${activeSection}-ai-response`;
        
        // Khusus untuk dashboard, gunakan learn-ai-response karena dashboard tidak memiliki AI response sendiri
        if (activeSection === 'dashboard' || activeSection === 'progress' || activeSection === 'pricing') {
            responseContainerId = 'learn-ai-response';
        }
        
        // Dapatkan response content container dari section yang aktif
        const responseContainer = document.querySelector(`#${responseContainerId} .response-content`);
        
        if (!responseContainer) {
            console.error(`Response container not found for section: ${activeSection}`);
            return;
        }
        
        // Proses markdown
        const html = marked.parse(content);
        responseContainer.innerHTML = html;
        
        // Tampilkan container respons AI jika tidak terlihat
        const aiResponseContainer = document.getElementById(responseContainerId);
        if (aiResponseContainer) {
            aiResponseContainer.style.display = 'block';
        }
        
        // Apply syntax highlighting to code blocks
        document.querySelectorAll('pre code').forEach((block) => {
            hljs.highlightElement(block);
        });
        
        // Log untuk debugging
        console.log(`Updated AI response in container: ${responseContainerId}`);
    }
    
    function showLoadingOverlay() {
        const overlay = document.getElementById('loading-overlay');
        overlay.style.display = 'flex';
    }
    
    function hideLoadingOverlay() {
        const overlay = document.getElementById('loading-overlay');
        overlay.style.display = 'none';
    }
    
    function handleError(error) {
        // Tentukan tab yang aktif saat ini
        const activeSection = document.querySelector('nav a.active').getAttribute('data-section');
        
        // Tentukan target container berdasarkan tab yang aktif
        let responseContainerId = `${activeSection}-ai-response`;
        
        // Khusus untuk dashboard, gunakan learn-ai-response karena dashboard tidak memiliki AI response sendiri
        if (activeSection === 'dashboard' || activeSection === 'progress' || activeSection === 'pricing') {
            responseContainerId = 'learn-ai-response';
        }
        
        // Dapatkan response content container dari section yang aktif
        const responseContainer = document.querySelector(`#${responseContainerId} .response-content`);
        
        if (!responseContainer) {
            console.error(`Response container not found for section: ${activeSection}`);
            return;
        }
        
        responseContainer.innerHTML = `
            <div style="color: var(--danger-color); padding: 20px; border: 1px solid var(--danger-color); border-radius: var(--border-radius);">
                <h3>Error</h3>
                <p>Something went wrong while connecting to the AI service. Please try again later.</p>
                <p>Technical details: ${error.message || 'Unknown error'}</p>
            </div>
        `;
        
        // Tampilkan container respons AI jika tidak terlihat
        const aiResponseContainer = document.getElementById(responseContainerId);
        if (aiResponseContainer) {
            aiResponseContainer.style.display = 'block';
        }
    }

    // Set some initial animations for the dashboard
    function animateProgressBars() {
        const progressBars = document.querySelectorAll('.progress-bar, .skill-bar');
        progressBars.forEach(bar => {
            const width = bar.style.width;
            bar.style.width = '0';
            setTimeout(() => {
                bar.style.width = width;
            }, 300);
        });
    }

    // Download Modal Functions
    const downloadModal = document.getElementById('download-modal');
    const downloadCodeBtns = document.querySelectorAll('.download-code-btn');
    const closeModal = document.querySelector('.close-modal');
    const downloadFileBtn = document.getElementById('download-file');
    const downloadZipBtn = document.getElementById('download-zip');
    const fileFormatSelect = document.getElementById('file-format');

    let currentResponseSection = '';

    // Open Download Modal
    downloadCodeBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            currentResponseSection = this.getAttribute('data-section');
            downloadModal.style.display = 'block';
            
            // Set appropriate default format based on section
            switch(currentResponseSection) {
                case 'learn':
                case 'challenges':
                case 'projects':
                    fileFormatSelect.value = 'js';
                    break;
                case 'explain':
                case 'debug':
                    // Try to detect language from code or use default
                    const codeSection = currentResponseSection === 'explain' ? 
                        document.getElementById('code-lang-select') : 
                        document.getElementById('debug-lang-select');
                    
                    if (codeSection) {
                        const selectedLang = codeSection.value;
                        switch(selectedLang) {
                            case 'javascript': fileFormatSelect.value = 'js'; break;
                            case 'typescript': fileFormatSelect.value = 'ts'; break;
                            case 'python': fileFormatSelect.value = 'py'; break;
                            case 'java': fileFormatSelect.value = 'java'; break;
                            case 'csharp': fileFormatSelect.value = 'cs'; break;
                            case 'cpp': fileFormatSelect.value = 'cpp'; break;
                            case 'c': fileFormatSelect.value = 'c'; break;
                            case 'go': fileFormatSelect.value = 'go'; break;
                            case 'swift': fileFormatSelect.value = 'swift'; break;
                            case 'kotlin': fileFormatSelect.value = 'kt'; break;
                            case 'ruby': fileFormatSelect.value = 'rb'; break;
                            case 'php': fileFormatSelect.value = 'php'; break;
                            case 'rust': fileFormatSelect.value = 'rs'; break;
                            case 'scala': fileFormatSelect.value = 'scala'; break;
                            case 'r': fileFormatSelect.value = 'r'; break;
                            case 'dart': fileFormatSelect.value = 'dart'; break;
                            case 'sql': fileFormatSelect.value = 'sql'; break;
                            case 'html': fileFormatSelect.value = 'html'; break;
                            case 'css': fileFormatSelect.value = 'css'; break;
                            case 'xml': fileFormatSelect.value = 'xml'; break;
                            case 'shell': fileFormatSelect.value = 'sh'; break;
                            case 'powershell': fileFormatSelect.value = 'ps1'; break;
                            default: fileFormatSelect.value = 'txt';
                        }
                    }
                    break;
                default:
                    fileFormatSelect.value = 'txt';
            }
        });
    });

    // Close Download Modal
    closeModal.addEventListener('click', function() {
        downloadModal.style.display = 'none';
    });

    // Close on outside click
    window.addEventListener('click', function(event) {
        if (event.target === downloadModal) {
            downloadModal.style.display = 'none';
        }
    });

    // Download as Individual File
    downloadFileBtn.addEventListener('click', function() {
        // Get response content based on current section
        const responseElement = document.querySelector(`#${currentResponseSection}-ai-response .response-content`);
        
        if (!responseElement) return;
        
        // Extract code content (this needs to be customized based on your content structure)
        let content = '';
        
        // Check if there are code blocks
        const codeBlocks = responseElement.querySelectorAll('pre code');
        
        if (codeBlocks.length > 0) {
            // Use the first code block
            content = codeBlocks[0].textContent;
        } else {
            // Fallback to full response text
            content = responseElement.textContent;
        }
        
        // Create filename with correct extension
        const format = fileFormatSelect.value;
        const timestamp = new Date().toISOString().replace(/[:.]/g, '-');
        const filename = `codementor_${currentResponseSection}_${timestamp}.${format}`;
        
        // Pastikan direktori /code sudah ada
        try {
            // Buat folder code jika belum ada (hanya berfungsi jika ada akses file system)
            const codeFolder = './code';
            
            // Create and trigger download
            downloadTextAsFile(content, filename);
            
            // Tambahan: Simpan file langsung ke folder /code menggunakan Server API (jika tersedia)
            // Alternatif: bisa menggunakan teknologi seperti Electron.js untuk akses file system langsung
            saveToCodeFolder(content, filename);
        } catch (e) {
            console.error("Error saving to code folder:", e);
            
            // Fallback: download reguler
            downloadTextAsFile(content, filename);
        }
    });

    // Fungsi untuk mencoba menyimpan langsung ke folder code (perlu server side)
    function saveToCodeFolder(content, filename) {
        // Untuk implementasi ini, kita perlu API server side
        // Contoh kode berikut hanya demonstrasi dan memerlukan backend
        
        try {
            const formData = new FormData();
            const fileBlob = new Blob([content], { type: 'text/plain' });
            
            formData.append('file', fileBlob, filename);
            formData.append('path', 'code');
            
            // Ini hanya contoh penerapan - dalam aplikasi nyata memerlukan endpoint server
            fetch('/api/save-file', {
                method: 'POST',
                body: formData
            })
            .then(response => {
                if (response.ok) {
                    console.log("File saved successfully to /code folder");
                } else {
                    throw new Error("Failed to save to code folder");
                }
            })
            .catch(error => {
                console.error("Error saving to server:", error);
            });
        } catch (e) {
            console.error("Error in save attempt:", e);
        }
    }

    // Download as ZIP
    downloadZipBtn.addEventListener('click', function() {
        // Get response content based on current section
        const responseElement = document.querySelector(`#${currentResponseSection}-ai-response .response-content`);
        
        if (!responseElement) {
            console.error(`Response container not found for section: ${currentResponseSection}`);
            return;
        }
        
        // Find all code blocks in the response
        const codeBlocks = responseElement.querySelectorAll('pre code');
        
        if (codeBlocks.length === 0) {
            alert('No code blocks found to download.');
            return;
        }
        
        try {
            // Create new ZIP file
            const zip = new JSZip();
            
            // Add each code block to the ZIP
            codeBlocks.forEach((block, index) => {
                const format = detectLanguage(block) || 'txt';
                const filename = `snippet_${index+1}.${format}`;
                zip.file(filename, block.textContent);
            });
            
            // Generate and download ZIP
            zip.generateAsync({type:"blob"})
                .then(function(content) {
                    const timestamp = new Date().toISOString().replace(/[:.]/g, '-');
                    const zipFilename = `codementor_${currentResponseSection}_${timestamp}.zip`;
                    
                    // Use FileSaver.js to save the ZIP
                    saveAs(content, zipFilename);
                    
                    // Show notification
                    const notification = document.createElement('div');
                    notification.className = 'download-notification';
                    notification.innerHTML = `<i class="fas fa-check-circle"></i> ZIP file created with ${codeBlocks.length} code snippets`;
                    document.body.appendChild(notification);
                    
                    // Remove notification after 5 seconds
                    setTimeout(() => {
                        notification.classList.add('fade-out');
                        setTimeout(() => {
                            document.body.removeChild(notification);
                        }, 500);
                    }, 5000);
                    
                    // Close the modal
                    downloadModal.style.display = 'none';
                })
                .catch(function(error) {
                    console.error("Error creating ZIP file:", error);
                    alert("There was an error creating the ZIP file. Please try again.");
                });
        } catch (e) {
            console.error("Error in ZIP creation:", e);
            alert("Error: " + e.message);
        }
    });

    // Helper function to download text as a file
    function downloadTextAsFile(text, filename) {
        // Tentukan path folder /code di dalam project
        const codeFolderPath = './code/';
        const fullPath = codeFolderPath + filename;
        
        const blob = new Blob([text], { type: 'text/plain' });
        const url = window.URL.createObjectURL(blob);
        
        // Cara 1: Gunakan element anchor dengan download attribute (browser standard)
        const a = document.createElement('a');
        a.href = url;
        a.download = filename;
        document.body.appendChild(a);
        a.click();
        
        // Cleanup
        window.URL.revokeObjectURL(url);
        document.body.removeChild(a);
        
        // Tampilkan notifikasi ke user
        const notification = document.createElement('div');
        notification.className = 'download-notification';
        notification.innerHTML = `<i class="fas fa-check-circle"></i> File ${filename} telah didownload.<br>Lokasi: C:\\Users\\Asus\\Documents\\Memory\\code`;
        document.body.appendChild(notification);
        
        // Hilangkan notifikasi setelah 5 detik
        setTimeout(() => {
            notification.classList.add('fade-out');
            setTimeout(() => {
                document.body.removeChild(notification);
            }, 500);
        }, 5000);
        
        // Tutup modal download
        downloadModal.style.display = 'none';
    }

    // Helper function to detect language from code (improved version)
    function detectLanguage(codeElement) {
        // First, check for explicit language class from highlight.js
        const className = codeElement.className || '';
        
        // Check for hljs class prefixes
        if (className.includes('language-')) {
            const matches = className.match(/language-(\w+)/);
            if (matches && matches[1]) {
                const lang = matches[1].toLowerCase();
                
                // Map common language classes to file extensions
                switch(lang) {
                    case 'javascript': return 'js';
                    case 'typescript': return 'ts';
                    case 'python': return 'py';
                    case 'java': return 'java';
                    case 'cpp': case 'c++': return 'cpp';
                    case 'c': return 'c';
                    case 'csharp': case 'c#': return 'cs';
                    case 'php': return 'php';
                    case 'ruby': return 'rb';
                    case 'go': case 'golang': return 'go';
                    case 'rust': return 'rs';
                    case 'html': return 'html';
                    case 'css': return 'css';
                    case 'xml': return 'xml';
                    case 'json': return 'json';
                    case 'yaml': case 'yml': return 'yml';
                    case 'bash': case 'shell': return 'sh';
                    case 'sql': return 'sql';
                    case 'markdown': case 'md': return 'md';
                    default: return lang; // Use the language name as extension for others
                }
            }
        }
        
        // Check content for language patterns as fallback
        const content = codeElement.textContent || '';
        
        // Look for language indicators in the first few lines
        const firstLines = content.split('\n').slice(0, 5).join('\n');
        
        if (firstLines.includes('function') || firstLines.includes('const ') || 
            firstLines.includes('let ') || firstLines.includes('var ') ||
            /\)\s*{/.test(firstLines)) {
            return 'js';
        }
        
        if (firstLines.includes('import ') && firstLines.includes('from ')) {
            return firstLines.includes('React') ? 'jsx' : 'js';
        }
        
        if (firstLines.includes('def ') && firstLines.includes(':')) {
            return 'py';
        }
        
        if (firstLines.includes('class ') && firstLines.includes('{') && 
            (firstLines.includes('public ') || firstLines.includes('private '))) {
            return 'java';
        }
        
        if (firstLines.includes('#include') || firstLines.includes('int main(')) {
            return 'cpp';
        }
        
        if (firstLines.includes('<!DOCTYPE html>') || firstLines.includes('<html>')) {
            return 'html';
        }
        
        if (firstLines.includes('@media') || firstLines.includes('{') && 
           (firstLines.includes('color:') || firstLines.includes('margin:'))) {
            return 'css';
        }
        
        // Default to text if we can't determine the language
        return 'txt';
    }

    // Section Visibility Toggle
    function showActiveTab(tabId) {
        // Hide all AI responses first
        const allResponses = document.querySelectorAll('.ai-response-container');
        allResponses.forEach(response => {
            response.style.display = 'none';
        });
        
        // Show only the active tab's response
        const activeResponse = document.getElementById(`${tabId}-ai-response`);
        if (activeResponse) {
            activeResponse.style.display = 'block';
        }
        
        // ... existing showActiveTab code ...
    }

    // Customize select elements
    const selectElements = document.querySelectorAll('select');
    selectElements.forEach(select => {
        select.classList.add('custom-select');
        
        // Menambahkan event listener untuk menyesuaikan posisi dropdown
        select.addEventListener('mousedown', function(e) {
            // Reset posisi scroll ke atas supaya dropdown muncul di posisi yang tepat
            setTimeout(() => {
                this.scrollTop = 0;
            }, 0);
        });
        
        // Event listener untuk styling saat dropdown sudah terbuka
        select.addEventListener('change', function() {
            // Animation effect saat option dipilih
            this.classList.add('option-selected');
            setTimeout(() => {
                this.classList.remove('option-selected');
            }, 300);
        });
    });
    
    // Add focus style untuk filter controls
    const filterControls = document.querySelectorAll('.filter-controls');
    filterControls.forEach(container => {
        const selects = container.querySelectorAll('select');
        selects.forEach(select => {
            // Tambahkan special class untuk filter select
            select.classList.add('filter-select');
        });
    });

    // Tambahkan event listener untuk topic/language yang lebih spesifik
    const languageTopics = document.querySelectorAll('.topic');
    languageTopics.forEach(topic => {
        topic.addEventListener('click', function() {
            console.log("Language topic clicked:", this.getAttribute('data-topic'));
            const topicName = this.getAttribute('data-topic');
            
            if (!topicName) {
                console.error("No data-topic attribute found on clicked element");
                return;
            }
            
            // Menambahkan visual feedback untuk menunjukkan item yang dipilih
            languageTopics.forEach(t => t.classList.remove('selected-topic'));
            this.classList.add('selected-topic');
            
            showLoadingOverlay();
            
            // Generate content berdasarkan topik yang dipilih
            generateTopicContent(topicName)
                .then(response => {
                    // Tampilkan respons di container yang sesuai
                    updateAIResponse(response);
                    
                    // Pastikan container respons terlihat
                    const learnResponse = document.getElementById('learn-ai-response');
                    if (learnResponse) {
                        learnResponse.style.display = 'block';
                        
                        // Scroll ke respons
                        setTimeout(() => {
                            learnResponse.scrollIntoView({ behavior: 'smooth', block: 'start' });
                        }, 100);
                    }
                    
                    hideLoadingOverlay();
                })
                .catch(error => {
                    console.error("Error generating topic content:", error);
                    handleError(error);
                    hideLoadingOverlay();
                });
        });
    });

    // Implement search functionality
    const searchBars = document.querySelectorAll('.search-bar input');
    searchBars.forEach(searchInput => {
        if (!searchInput) return;
        
        searchInput.addEventListener('input', function() {
            const searchTerm = this.value.trim().toLowerCase();
            const section = this.closest('section');
            
            if (!section) {
                // Handle global search in top bar
                handleGlobalSearch(searchTerm);
                return;
            }
            
            // Section-specific search
            const sectionId = section.id;
            
            switch(sectionId) {
                case 'learn':
                    searchTopics(searchTerm);
                    break;
                case 'challenges':
                    searchChallenges(searchTerm);
                    break;
                case 'projects':
                    searchProjects(searchTerm);
                    break;
                default:
                    // Handle other sections
                    break;
            }
        });
    });

    // Function to search learning topics
    function searchTopics(searchTerm) {
        const topics = document.querySelectorAll('.topic');
        let hasResults = false;
        
        topics.forEach(topic => {
            const title = topic.querySelector('h3')?.textContent.toLowerCase() || '';
            const description = topic.querySelector('p')?.textContent.toLowerCase() || '';
            const matches = title.includes(searchTerm) || description.includes(searchTerm);
            
            if (matches || searchTerm === '') {
                topic.style.display = 'flex';
                hasResults = true;
            } else {
                topic.style.display = 'none';
            }
        });
        
        // Show "no results" message if needed
        const learningTopics = document.querySelectorAll('.learning-topics');
        learningTopics.forEach(topicSection => {
            const noResultsMsg = topicSection.querySelector('.no-results-message');
            
            if (!hasResults && !noResultsMsg && searchTerm !== '') {
                const message = document.createElement('div');
                message.className = 'no-results-message';
                message.innerHTML = `
                    <div style="text-align: center; padding: 30px; color: rgba(255, 255, 255, 0.7);">
                        <i class="fas fa-search" style="font-size: 2rem; margin-bottom: 15px;"></i>
                        <h3>No results found</h3>
                        <p>Try a different search term</p>
                    </div>
                `;
                topicSection.appendChild(message);
            } else if ((hasResults || searchTerm === '') && noResultsMsg) {
                noResultsMsg.remove();
            }
        });
    }

    // Function to search challenges
    function searchChallenges(searchTerm) {
        const challenges = document.querySelectorAll('.challenge');
        let hasResults = false;
        
        challenges.forEach(challenge => {
            const title = challenge.querySelector('h3')?.textContent.toLowerCase() || '';
            const description = challenge.querySelector('p')?.textContent.toLowerCase() || '';
            const difficulty = challenge.getAttribute('data-difficulty')?.toLowerCase() || '';
            
            const matches = title.includes(searchTerm) || 
                          description.includes(searchTerm) || 
                          difficulty.includes(searchTerm);
            
            if (matches || searchTerm === '') {
                challenge.style.display = 'flex';
                hasResults = true;
            } else {
                challenge.style.display = 'none';
            }
        });
        
        // Show "no results" message if needed
        const challengeLists = document.querySelectorAll('.challenge-list');
        challengeLists.forEach(list => {
            const noResultsMsg = list.querySelector('.no-results-message');
            
            if (!hasResults && !noResultsMsg && searchTerm !== '') {
                const message = document.createElement('div');
                message.className = 'no-results-message';
                message.innerHTML = `
                    <div style="text-align: center; padding: 30px; color: rgba(255, 255, 255, 0.7);">
                        <i class="fas fa-search" style="font-size: 2rem; margin-bottom: 15px;"></i>
                        <h3>No results found</h3>
                        <p>Try a different search term</p>
                    </div>
                `;
                list.appendChild(message);
            } else if ((hasResults || searchTerm === '') && noResultsMsg) {
                noResultsMsg.remove();
            }
        });
    }

    // Function to search projects
    function searchProjects(searchTerm) {
        const projects = document.querySelectorAll('.project-card');
        let hasResults = false;
        
        projects.forEach(project => {
            const title = project.querySelector('h3')?.textContent.toLowerCase() || '';
            const description = project.querySelector('.project-description')?.textContent.toLowerCase() || '';
            const status = project.querySelector('.project-status')?.textContent.toLowerCase() || '';
            
            const matches = title.includes(searchTerm) || 
                          description.includes(searchTerm) || 
                          status.includes(searchTerm);
            
            if (matches || searchTerm === '') {
                project.style.display = 'flex';
                hasResults = true;
            } else {
                project.style.display = 'none';
            }
        });
        
        // Don't hide the "add project" card
        const addProjectCard = document.querySelector('.add-project-card');
        if (addProjectCard) {
            addProjectCard.style.display = 'flex';
        }
        
        // Show "no results" message if needed
        const projectGrids = document.querySelectorAll('.projects-grid');
        projectGrids.forEach(grid => {
            const noResultsMsg = grid.querySelector('.no-results-message');
            
            if (!hasResults && !noResultsMsg && searchTerm !== '') {
                const message = document.createElement('div');
                message.className = 'no-results-message';
                message.innerHTML = `
                    <div style="text-align: center; padding: 30px; color: rgba(255, 255, 255, 0.7);">
                        <i class="fas fa-search" style="font-size: 2rem; margin-bottom: 15px;"></i>
                        <h3>No results found</h3>
                        <p>Try a different search term</p>
                    </div>
                `;
                grid.appendChild(message);
            } else if ((hasResults || searchTerm === '') && noResultsMsg) {
                noResultsMsg.remove();
            }
        });
    }

    // Function to handle global search (top search bar)
    function handleGlobalSearch(searchTerm) {
        // For the global search, we can navigate to relevant section
        // or show a dropdown with results
        if (searchTerm.length < 2) return; // Only search for terms with at least 2 characters
        
        const searchResults = [];
        
        // Search topics
        document.querySelectorAll('.topic').forEach(topic => {
            const title = topic.querySelector('h3')?.textContent || '';
            const description = topic.querySelector('p')?.textContent || '';
            const topicName = topic.getAttribute('data-topic');
            
            if ((title.toLowerCase().includes(searchTerm) || 
                 description.toLowerCase().includes(searchTerm)) && 
                topicName) {
                searchResults.push({
                    type: 'topic',
                    title: title,
                    description: description,
                    element: topic,
                    section: 'learn'
                });
            }
        });
        
        // Search challenges
        document.querySelectorAll('.challenge').forEach(challenge => {
            const title = challenge.querySelector('h3')?.textContent || '';
            const description = challenge.querySelector('p')?.textContent || '';
            
            if (title.toLowerCase().includes(searchTerm) || 
                description.toLowerCase().includes(searchTerm)) {
                searchResults.push({
                    type: 'challenge',
                    title: title,
                    description: description,
                    element: challenge,
                    section: 'challenges'
                });
            }
        });
        
        // Search projects
        document.querySelectorAll('.project-card:not(.add-project-card)').forEach(project => {
            const title = project.querySelector('h3')?.textContent || '';
            const description = project.querySelector('.project-description')?.textContent || '';
            
            if (title.toLowerCase().includes(searchTerm) || 
                description.toLowerCase().includes(searchTerm)) {
                searchResults.push({
                    type: 'project',
                    title: title,
                    description: description,
                    element: project,
                    section: 'projects'
                });
            }
        });
        
        // Display search results dropdown
        showSearchResults(searchResults);
    }

    // Function to display global search results
    function showSearchResults(results) {
        // Remove existing dropdown if present
        const existingDropdown = document.querySelector('.search-results-dropdown');
        if (existingDropdown) {
            existingDropdown.remove();
        }
        
        if (results.length === 0) return;
        
        // Create dropdown
        const dropdown = document.createElement('div');
        dropdown.className = 'search-results-dropdown';
        
        // Organize results by section
        const resultsBySection = {
            'learn': [],
            'challenges': [],
            'projects': []
        };
        
        results.forEach(result => {
            resultsBySection[result.section].push(result);
        });
        
        // Create HTML content
        let dropdownHTML = '';
        
        // Topics section
        if (resultsBySection.learn.length > 0) {
            dropdownHTML += `<div class="search-results-section">
                <h4>Learning Topics</h4>
                <ul>`;
            
            resultsBySection.learn.forEach(result => {
                dropdownHTML += `<li data-section="${result.section}" data-element-id="${result.element.id || ''}" data-topic="${result.element.getAttribute('data-topic') || ''}">
                    <i class="fas fa-book"></i>
                    <div>
                        <p class="result-title">${result.title}</p>
                        <p class="result-description">${result.description.substring(0, 60)}${result.description.length > 60 ? '...' : ''}</p>
                    </div>
                </li>`;
            });
            
            dropdownHTML += `</ul></div>`;
        }
        
        // Challenges section
        if (resultsBySection.challenges.length > 0) {
            dropdownHTML += `<div class="search-results-section">
                <h4>Challenges</h4>
                <ul>`;
            
            resultsBySection.challenges.forEach(result => {
                dropdownHTML += `<li data-section="${result.section}" data-element-id="${result.element.id || ''}">
                    <i class="fas fa-code"></i>
                    <div>
                        <p class="result-title">${result.title}</p>
                        <p class="result-description">${result.description.substring(0, 60)}${result.description.length > 60 ? '...' : ''}</p>
                    </div>
                </li>`;
            });
            
            dropdownHTML += `</ul></div>`;
        }
        
        // Projects section
        if (resultsBySection.projects.length > 0) {
            dropdownHTML += `<div class="search-results-section">
                <h4>Projects</h4>
                <ul>`;
            
            resultsBySection.projects.forEach(result => {
                dropdownHTML += `<li data-section="${result.section}" data-element-id="${result.element.id || ''}">
                    <i class="fas fa-folder"></i>
                    <div>
                        <p class="result-title">${result.title}</p>
                        <p class="result-description">${result.description.substring(0, 60)}${result.description.length > 60 ? '...' : ''}</p>
                    </div>
                </li>`;
            });
            
            dropdownHTML += `</ul></div>`;
        }
        
        dropdown.innerHTML = dropdownHTML;
        
        // Position the dropdown
        const searchBar = document.querySelector('.top-bar .search-bar');
        searchBar.appendChild(dropdown);
        
        // Add event listeners to results
        dropdown.querySelectorAll('li').forEach(item => {
            item.addEventListener('click', function() {
                const section = this.getAttribute('data-section');
                const topicName = this.getAttribute('data-topic');
                
                // Navigate to the correct section
                const sectionLink = document.querySelector(`nav a[data-section="${section}"]`);
                if (sectionLink) {
                    sectionLink.click();
                }
                
                // Close dropdown
                dropdown.remove();
                
                // If it's a topic, trigger the click on it
                if (topicName) {
                    setTimeout(() => {
                        const topic = document.querySelector(`.topic[data-topic="${topicName}"]`);
                        if (topic) {
                            topic.click();
                        }
                    }, 300);
                }
            });
        });
        
        // Close dropdown when clicking outside
        document.addEventListener('click', function closeDropdown(e) {
            if (!dropdown.contains(e.target) && !searchBar.contains(e.target)) {
                dropdown.remove();
                document.removeEventListener('click', closeDropdown);
            }
        });
    }

    // Code Preview Functionality
    const previewCodeBtn = document.getElementById('preview-code-btn');
    const codePreviewModal = document.getElementById('code-preview-modal');
    const closePreviewModal = document.querySelector('.close-preview-modal');
    const previewFrame = document.getElementById('preview-frame');
    
    if (previewCodeBtn) {
        previewCodeBtn.addEventListener('click', () => {
            const explanationInput = document.getElementById('explanation-input');
            if (!explanationInput) return;
            
            const code = explanationInput.value.trim();
            if (!code) {
                alert('Please enter some HTML/CSS code to preview');
                return;
            }
            
            const codeLangSelect = document.getElementById('code-lang-select');
            const selectedLang = codeLangSelect ? codeLangSelect.value : 'javascript';
            
            // Only allow preview for HTML and CSS
            if (selectedLang !== 'html' && selectedLang !== 'css') {
                alert('Preview is only available for HTML and CSS code');
                return;
            }
            
            // Display the modal
            if (codePreviewModal) {
                codePreviewModal.style.display = 'block';
                
                // Create content for the iframe
                let iframeContent = '';
                
                if (selectedLang === 'html') {
                    // For HTML, use the code directly
                    iframeContent = code;
                } else if (selectedLang === 'css') {
                    // For CSS, wrap it in a basic HTML structure with a demo element
                    iframeContent = `
                    <!DOCTYPE html>
                    <html>
                    <head>
                        <style>${code}</style>
                    </head>
                    <body>
                        <div class="demo-element">CSS Demo Element</div>
                        <div class="container">
                            <h1>CSS Preview</h1>
                            <p>This is a paragraph to demonstrate your CSS.</p>
                            <button>Button Element</button>
                            <ul>
                                <li>List Item 1</li>
                                <li>List Item 2</li>
                                <li>List Item 3</li>
                            </ul>
                        </div>
                    </body>
                    </html>`;
                }
                
                // Set the content of the iframe
                if (previewFrame) {
                    const frameDoc = previewFrame.contentDocument || previewFrame.contentWindow.document;
                    frameDoc.open();
                    frameDoc.write(iframeContent);
                    frameDoc.close();
                }
            }
        });
    }
    
    // Close the preview modal
    if (closePreviewModal) {
        closePreviewModal.addEventListener('click', () => {
            if (codePreviewModal) {
                codePreviewModal.style.display = 'none';
            }
        });
    }
    
    // Close preview modal when clicking outside
    window.addEventListener('click', (event) => {
        if (event.target === codePreviewModal) {
            codePreviewModal.style.display = 'none';
        }
    });
    
    // Update all instances of the user profile and notification badges for consistency
    const updateUserInterface = () => {
        // Update the page title to include notification count
        document.title = "CodeMentor AI (3) - Premium Coding Education Platform";
        
        // Update all profile info sections
        document.querySelectorAll('.profile-info span').forEach(span => {
            span.textContent = "John Doe";
        });
        
        // Update all notification badges for consistency
        document.querySelectorAll('.badge').forEach(badge => {
            if (badge.parentElement && badge.parentElement.classList.contains('notifications')) {
                badge.className = 'notification-badge';
            }
        });
    };
    
    // Call the update function
    updateUserInterface();

    // Dropdown blur effect
    // Function to add backdrop blur when dropdowns are opened
    function setupDropdownBlurEffect() {
        // Only target the top-bar select elements
        const navbarSelects = document.querySelectorAll('.top-bar select, .user-profile select');
        
        // Create a backdrop element specifically for navbar dropdowns
        const navbarDropdownBackdrop = document.createElement('div');
        navbarDropdownBackdrop.className = 'navbar-dropdown-backdrop';
        document.body.appendChild(navbarDropdownBackdrop);
        
        navbarSelects.forEach(select => {
            // Add event listeners only to navbar selects
            select.addEventListener('mousedown', function(e) {
                // Before the dropdown opens
                this.style.zIndex = '100000';
                navbarDropdownBackdrop.style.display = 'block';
                
                // Move this dropdown above everything else
                const parent = this.closest('.top-bar');
                if (parent) {
                    parent.style.zIndex = '9999';
                }
                
                // Ensure section titles are lower
                document.querySelectorAll('.section-title, h1, h2, h3').forEach(el => {
                    el.style.zIndex = '5';
                });
            });
            
            // Handle closing of dropdown
            select.addEventListener('blur', function() {
                // Reset z-index on blur
                setTimeout(() => {
                    this.style.zIndex = '';
                    navbarDropdownBackdrop.style.display = 'none';
                }, 200); // Small delay to allow for option selection
            });
            
            select.addEventListener('change', function() {
                // Reset z-index on change
                this.style.zIndex = '';
                navbarDropdownBackdrop.style.display = 'none';
            });
        });
        
        // Add event listener to backdrop to close dropdowns
        navbarDropdownBackdrop.addEventListener('click', function() {
            this.style.display = 'none';
            document.activeElement.blur(); // Remove focus from any select
        });
    }
    
    // Initialize backdrop blur effect
    setupDropdownBlurEffect();

    // Replace the custom dropdown function with our targeted fix
    function setupCustomSelectDropdowns() {
        // This function will be empty since we're not using custom dropdowns anymore
        console.log('Using native select elements with targeted fixes for navbar dropdowns');
    }

    // Add this function to ensure dropdowns always appear on top
    document.addEventListener('DOMContentLoaded', function() {
        // Target all select elements
        const allSelects = document.querySelectorAll('select');
        
        allSelects.forEach(select => {
            // When a select is clicked or focused
            ['mousedown', 'focus'].forEach(eventType => {
                select.addEventListener(eventType, function() {
                    // Set highest possible z-index
                    this.style.zIndex = '9999999';
                    
                    // Make sure headings are behind
                    document.querySelectorAll('h1, h2, h3, .section-title, .section-title h1').forEach(heading => {
                        heading.style.zIndex = '1';
                    });
                    
                    // Ensure parent containers don't interfere
                    let parent = this.parentElement;
                    while (parent && parent !== document.body) {
                        if (getComputedStyle(parent).position !== 'static') {
                            parent.style.zIndex = '9999998';
                        }
                        parent = parent.parentElement;
                    }
                });
            });
            
            // Reset z-index when dropdown is closed
            select.addEventListener('blur', function() {
                setTimeout(() => {
                    this.style.zIndex = '';
                }, 300); // Small delay to make sure select fully closes
            });
        });
        
        // Special fix for the specific "All Categories" and "All Levels" dropdowns
        const categoryLevelSelects = document.querySelectorAll('.filter-controls select, .filters select');
        categoryLevelSelects.forEach(select => {
            select.style.zIndex = '9999999';
        });
    });

    // Fix sidebar clickability
    document.addEventListener('DOMContentLoaded', function() {
        // Ensure sidebar links are clickable
        const sidebarLinks = document.querySelectorAll('.sidebar nav a');
        sidebarLinks.forEach(link => {
            // Apply styles that ensure clickability
            link.style.pointerEvents = 'auto';
            link.style.cursor = 'pointer';
            link.style.zIndex = '9000';
            link.style.position = 'relative';
            
            // Reapply click handler to make sure it works
            const originalSection = link.getAttribute('data-section');
            link.addEventListener('click', function(e) {
                e.preventDefault();
                e.stopPropagation();
                
                // Remove active class from all links
                sidebarLinks.forEach(l => l.classList.remove('active'));
                
                // Add active class to clicked link
                this.classList.add('active');
                
                // Show corresponding section
                document.querySelectorAll('section').forEach(section => {
                    section.classList.remove('active-section');
                });
                
                const targetSection = document.getElementById(originalSection);
                if (targetSection) {
                    targetSection.classList.add('active-section');
                }
                
                console.log('Navigation clicked:', originalSection);
            });
        });
    });
}); 