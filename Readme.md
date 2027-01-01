# FirstFlow

**A calm, age-appropriate guide to help adolescents understand and feel prepared for their first period.**

[Visit FirstFlow](https://khairi-coder.github.io/firstflow/)

## The problem

A first period can arrive before someone understands what menstruation is. Without clear information or someone they feel comfortable asking, that experience can bring fear, confusion, embarrassment, and misinformation.

FirstFlow focuses on one specific gap: **adolescent menstrual health education and first-period preparedness**. It is designed to help young people understand what may happen, know what they can do, and recognise when to ask for support.

## Why this matters

Research in Nigeria points to a real need for better menstrual health education:

- A **2023 systematic review** of 13 studies on in-school adolescent girls in Nigeria reported poor menstrual knowledge among 82.6% of participants represented in the reviewed studies, negative attitudes among 70.3%, and inadequate preparation for the first menstrual period. These findings describe the studies reviewed; they should not be interpreted as a nationally representative estimate of every adolescent girl in Nigeria.
- **UNICEF Nigeria's 2025 story, _From Shame to Strength_,** describes how silence, stigma, and fear can shape girls' first-period experiences, while showing the value of supportive menstrual-health education.
- The **Federal Government of Nigeria and UNICEF's 2024 Situation Analysis** documents wider challenges affecting children and adolescents, including education and essential services. It reinforces that menstrual health is influenced by more than information alone; access to suitable facilities and support also matters.
- The **World Health Organization's 2026 menstrual health fact sheet** describes menstrual health as including timely access to accurate, age-appropriate information before the first menstrual cycle, as well as dignity, support, suitable facilities, and access to care.

These sources establish the need that informed FirstFlow's design. They do **not** demonstrate that FirstFlow has already improved health outcomes. Its impact still needs to be evaluated with users.

## How FirstFlow helps

FirstFlow turns the need for menstrual-health information into a simple learning journey:

- **Start here:** practical guidance for someone preparing for a first period or whose period has just started.
- **Learn:** clear explanations about menstruation and what to expect.
- **Questions & myths:** answers to common questions and respectful correction of misconceptions.
- **My First Period Ready Plan:** an interactive eight-step checklist for preparing supplies, identifying trusted support, and reviewing practical reminders. Users can print or reset the plan; selections are not saved or sent to a server.
- **First Period Simulator:** four everyday scenarios covering a period starting at school, needing a menstrual product, encountering a period myth, and experiencing cramps that interfere with daily activities. Users choose a response and receive supportive educational feedback. There are no grades, and simulator choices are not saved.

The experience is designed to be calm, focused, mobile-friendly, and easy to navigate rather than overwhelming users with too many choices.

## Intended health impact

FirstFlow aims to contribute to better menstrual-health literacy and first-period preparedness by helping adolescents:

1. Understand menstruation as a normal biological process.
2. Know practical steps they can take when a period starts.
3. Question common myths and stigma.
4. Identify situations in which they should seek help from a trusted adult or health professional.

The intended impact is improved understanding and preparedness—not diagnosis or treatment. FirstFlow does not claim measured health outcomes yet.

### How impact could be evaluated

A future, voluntary and privacy-conscious evaluation could compare participants' understanding before and after using FirstFlow. A short set of age-appropriate knowledge questions could assess understanding of menstruation, practical first-period responses, and when to seek help. Any testing with minors should use appropriate adult or school permission and avoid collecting names or unnecessary personal health information.

## Feasibility, privacy, and limitations

- FirstFlow is a browser-based website built with client-side web technologies. It does not require users to create an account to access its learning content.
- The simulator runs in the browser. Its choices are not saved by the simulator.
- The current project does not depend on a paid AI service, subscription API, or a custom backend.
- The content is educational and is not a substitute for individual medical advice, diagnosis, or treatment.
- FirstFlow cannot provide menstrual products, private toilets, water and sanitation facilities, or clinical care. It addresses an information and preparedness gap, not every barrier to menstrual health.
- Offline access has not been implemented or verified and is not claimed as a current feature.

## Built with

- **HTML:** structures the learning pages, simulator, guides, and Ready Plan.
- **Tailwind CSS:** styles the interface and makes layouts responsive across screen sizes.
- **JavaScript:** powers interactive features such as simulator feedback, quizzes, and Ready Plan progress and reset controls.
- **Vite:** runs the local development server and builds the multi-page site for deployment.
- **OpenAI Codex:** assisted with implementing and debugging code in the development workflow.
- **ChatGPT:** assisted with planning, feature ideas, research synthesis, and refining the project documentation.

Codex and ChatGPT were development aids, not runtime dependencies. FirstFlow does not require an AI API to run.

## Run locally

You will need Node.js and npm installed.

```bash
git clone https://github.com/khairi-coder/firstflow.git
cd firstflow
npm install
npm run dev
```

To create a production build:

```bash
npm run build
```

## Research and references

1. Uzoechi, C. A., Parsa, A. D., Mahmud, I., Alasqah, I., & Kabir, R. (2023). **Menstruation among In-School Adolescent Girls and Its Literacy and Practices in Nigeria: A Systematic Review.** *Medicina, 59*(12), 2073. https://doi.org/10.3390/medicina59122073
2. UNICEF Nigeria. (2025, June 12). **From Shame to Strength.** https://www.unicef.org/nigeria/stories/shame-strength
3. Federal Ministry of Budget and Economic Planning & UNICEF Nigeria. (2024). **The State of Nigeria's Children 2024: Summary of the Updated Situational Analysis of Children and Adolescents in Nigeria.** https://www.unicef.org/nigeria/reports/updated-situation-analysis-nigeria-2024
4. World Health Organization. (2026, June 18). **Menstrual health.** https://www.who.int/news-room/fact-sheets/detail/menstrual-health

---

FirstFlow is an educational project created to make first-period information easier to understand and less frightening to approach.
