export const personal = {
    name: 'Meghna Thakur',
    tagline: 'AI Researcher & LLM Engineer',
    headline: 'I build intelligent systems that think, reason, and create.',
    bio: 'Computer Science Engineer specializing in Large Language Models, Agentic AI, and Retrieval-Augmented Generation. Currently a Research Intern at IIT Mandi, working on program synthesis and automated code generation using multi-agent LLM architectures.',
    email: 'thakurmeghna072@gmail.com',
    phone: '+91 7018814766',
    location: 'Himachal Pradesh, India',
    linkedin: 'https://www.linkedin.com/in/meghna-thakur-05b558322/',
}

export const education = [
    {
        degree: 'B.Tech in Computer Science & Engineering',
        school: 'University School of Studies, HPTU',
        period: '2023 — 2026',
        location: 'Himachal Pradesh',
    },
    {
        degree: 'Diploma in Computer Science Engineering',
        school: 'Government Polytechnic Sundernagar',
        period: '2020 — 2023',
        location: 'Himachal Pradesh',
    },
    {
        degree: 'Secondary School (Class X)',
        school: 'Vardhaman Mahaveer Public School',
        period: '2018 — 2019',
        location: 'Himachal Pradesh',
    },
]

export const experiences = [
    {
        title: 'Research Intern — Agentic AI & Program Synthesis',
        company: 'IIT Mandi',
        period: 'Jan 2026 — Present',
        current: true,
        points: [
            'Designed an agentic AI system for automated q/kdb+ code generation, execution, validation, and self-repair using LLMs.',
            'Built a Windows-compatible execution sandbox interfacing with live q.exe via IPC for real-time code execution.',
            'Integrated RAG using a vector store over q documentation to improve code correctness.',
            'Developed a multi-iteration repair loop translating runtime errors into NL hints for automatic correction.',
            'Evaluated with HumanEval-style benchmarks (164 tasks), tracking Pass@1 and repair performance.',
        ],
        tags: ['Agentic AI', 'RAG', 'LLMs', 'Code Generation', 'IPC'],
    },
    {
        title: 'Research Intern — AI/ML & Healthcare',
        company: 'IIT Mandi',
        period: 'Jun 2025 — Aug 2025',
        current: false,
        points: [
            'Built an LLM-based patient eligibility evaluation tool using NLP on unstructured medical data.',
            'Integrated and optimized LLM pipelines using LangChain and Hugging Face.',
            'Worked with DeepSeek, LLaMA, and Mistral for healthcare applications.',
        ],
        tags: ['Healthcare AI', 'LangChain', 'NLP', 'LLaMA'],
    },
]

export const projects = [
    {
        title: 'PDFtive — AI Learning Assistant',
        year: '2026',
        description: 'NotebookLM-style AI that answers questions from uploaded PDFs with page-level citations, powered by semantic search.',
        tech: ['Python', 'FastAPI', 'React', 'FAISS', 'Sentence Transformers'],
    },
    {
        title: 'Agentic AI Code Generator',
        year: '2026',
        description: 'End-to-end system for automated code generation, execution, and self-repair using multi-agent LLM architecture with RAG.',
        tech: ['Python', 'LLMs', 'RAG', 'Vector Store', 'IPC'],
    },
    {
        title: 'Document Intelligence Chatbot',
        year: '2025',
        description: 'Multimodal RAG chatbot with text and diagram comprehension using FAISS retrieval and Vision-Language Models.',
        tech: ['LangChain', 'FAISS', 'BLIP', 'HuggingFace', 'Gradio'],
    },
    {
        title: 'SkillBoost AI — Local LLM Chat',
        year: '2025',
        description: 'Privacy-first ChatGPT alternative using locally hosted LLMs via Ollama with dynamic model switching.',
        tech: ['Python', 'Ollama', 'LLaMA2', 'Mistral', 'GLM'],
    },
    {
        title: 'Patient Eligibility Evaluation',
        year: '2025',
        description: 'AI system evaluating patient eligibility for clinical trials using LLMs and NLP on unstructured medical text.',
        tech: ['LLMs', 'NLP', 'DeepSeek', 'LLaMA', 'Prompt Engineering'],
    },
    {
        title: 'Sales Analysis Dashboard',
        year: '2026',
        description: 'Interactive Power BI dashboard for total sales, cost, and transaction analysis across regions and brands.',
        tech: ['Power BI', 'DAX', 'Power Query', 'Excel'],
    },
]

export const skills = {
    'Languages & Frameworks': ['Python', 'React.js', 'FastAPI', 'JavaScript', 'HTML / CSS', 'DAX'],
    'AI / ML & LLMs': ['Large Language Models', 'LangChain', 'Hugging Face', 'RAG Systems', 'Prompt Engineering', 'FAISS'],
    'Models': ['LLaMA', 'Mistral', 'DeepSeek', 'GLM', 'BLIP', 'Sentence Transformers'],
    'Tools & Platforms': ['Ollama', 'Power BI', 'Gradio', 'Git / GitHub', 'PyMuPDF', 'Cloud (IBM)'],
}

export const certifications = [
    { name: 'Cloud Computing', org: 'IBM', date: 'Jun 2025' },
    { name: 'Ethical Hacking', org: 'Internshala', date: 'Jun 2025' },
    { name: 'Prompt Engineering', org: 'IBM', date: 'Jun 2025' },
    { name: 'Python Programming', org: 'Solitaire Infosys', date: 'Nov 2022' },
]

export const leadership = [
    {
        title: 'Corporal (CPL) — National Cadet Corps',
        badge: 'NCC C Certificate',
        period: '2022 — 2023',
        points: [
            'Held rank of Corporal demonstrating leadership, discipline, and command.',
            'Qualified the Combined Entrance Examination (CEE).',
            'Participated in drills, training camps, and national service activities.',
        ],
    },
    {
        title: 'Virtual Labs Interaction Program',
        badge: 'IIT Delhi',
        period: '2024',
        points: [
            'Gained exposure to simulation-based and remote laboratory platforms.',
        ],
    },
]
