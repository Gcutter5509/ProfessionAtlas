import type { GuideSection } from "./guides";

export type GuideTranslation = {
  title: string;
  excerpt: string;
  category: string;
  sections: GuideSection[];
};

export const GUIDES_EN: Record<string, GuideTranslation> = {
  "kak-vybrat-professiyu": {
    title: "How to Choose a Profession After Grade 9 or 11: A Step-by-Step Plan Without Panic",
    excerpt:
      "A practical roadmap for high school students and parents: how to separate your own interests from outside expectations, compare 3–5 options, and test-drive a career before applying.",
    category: "Choosing a Path",
    sections: [
      {
        heading: "Why you shouldn't look for “one profession for life”",
        paragraphs: [
          "Most graduates put off the decision until the final month before admissions because the choice feels irreversible. In reality, today's job market is much more flexible: on average, people change specializations two or three times over their career, and core skills—analytics, communication, working with text, numbers, or technology—transfer easily across related fields.",
          "Your goal in grades 9–11 isn't to guess the perfect job title for the next 40 years, but to choose a strong starting direction for the next 5–7 years where you will enjoy learning and solving real problems.",
        ],
      },
      {
        heading: "Step 1. Identify the types of tasks that don't drain your energy",
        paragraphs: [
          "Instead of asking “Who do I want to be?”, try a more concrete question: “What do I enjoy doing every day?” Some students are perfectly comfortable spending hours with spreadsheets, blueprints, and code; others get tired of a screen quickly and feel energized by talking to people, organizing teams, or working with their hands.",
          "A great starting point is E. A. Klimov's Differential Diagnostic Questionnaire (DDO). It groups all professions into five types based on the primary focus of work: nature, technology, people, sign systems, and artistic imagery. Take the test on our site and look at your top two types—the best-fitting careers often sit right at their intersection.",
        ],
        bullets: [
          "“Sign Systems + Technology” — software development, cybersecurity, industrial automation (ICS/SCADA) engineering, data analytics.",
          "“People + Nature” — medicine, veterinary science, ecology, agronomy.",
          "“People + Artistic Imagery” — UX/UI design, marketing, journalism, architecture.",
          "“People + Sign Systems” — law, finance, language teaching, HR, and logistics.",
        ],
      },
      {
        heading: "Step 2. Build a shortlist of 5–7 professions and check the market",
        paragraphs: [
          "Don't stop at two popular labels like “IT specialist” or “lawyer.” Open the profession catalog, filter it by your school subjects, and bookmark 5–7 options across different fields.",
          "Next, check the real situation in your city or the country where you plan to work: how many open vacancies employers post, what skills they expect from entry-level candidates, and what the median market salary looks like. Sometimes a lesser-known engineering or medical specialty offers a much more stable start than an overcrowded field with fierce competition.",
        ],
      },
      {
        heading: "Step 3. Test the profession in practice before submitting applications",
        paragraphs: [
          "The biggest source of disappointment in the second year of study is the gap between an appealing degree title and the everyday routine of the job. Before picking a university or college, spend a couple of weekends doing some “field research”:",
        ],
        bullets: [
          "Open 10–15 real job listings for that profession and carefully read the “Responsibilities” section.",
          "Talk to someone who has worked in the field for at least 2–3 years: ask what they enjoy and what frustrates them during a typical workday.",
          "Attend an open house at a university or college and review the actual curriculum—the list of courses across years 1–4.",
          "Try completing a small beginner task on your own: build a simple web page, analyze a legal case, draft a technical drawing, or run a practice lesson.",
        ],
      },
      {
        heading: "How to discuss your choice with your parents",
        paragraphs: [
          "Family disagreements usually aren't about the profession itself—they come from parents worrying about their child's financial stability. If you come to the conversation prepared with facts—a list of universities, required exam subjects, real job openings in your city, and entry-level vs. experienced salaries—the discussion almost always becomes constructive.",
        ],
      },
    ],
  },
  "kolledzh-ili-vuz": {
    title: "College vs. University: An Honest Comparison of Timelines, Salaries, and Career Paths",
    excerpt:
      "When it pays off to enter college after grade 9, and which professions strictly require a university degree. We break down the pros, limitations, and the combined track.",
    category: "Education",
    sections: [
      {
        heading: "The biggest myth: “you can't earn well without a university degree”",
        paragraphs: [
          "Across Kazakhstan and neighboring countries, the job market has long faced a severe shortage of skilled tradespeople and technical specialists. An experienced welder, electrician, auto mechanic, all-around chef, or industrial equipment technician often earns as much as office professionals with a university degree—and sometimes more—while starting to earn an income 2–3 years earlier than their peers.",
          "That said, choosing between a vocational college (TVET) and a university isn't about prestige—it depends on the specific profession and your plans for the next few years.",
        ],
      },
      {
        heading: "When college after grade 9 or 11 is a strong choice",
        paragraphs: [
          "College gives you a practical profession in 2–4 years, with a large share of time dedicated to workshops and hands-on apprenticeships. Many programs offer tuition-free state-funded seats, and admission is based on school grades without the stress of the UNT exam.",
        ],
        bullets: [
          "You value hands-on practice and want to become financially independent by age 18–20.",
          "You're considering applied professions: electrician, welder, auto mechanic, chef, nurse, hairstylist, mechatronics technician, or software technician.",
          "You want to experience the profession in practice first and later enroll in an accelerated 2–3 year university degree program.",
        ],
      },
      {
        heading: "Where a university degree is mandatory",
        paragraphs: [
          "In several fields, a university diploma is either required by law or serves as a strict entry filter for employers. You cannot enter these roles with only a college diploma or short courses:",
        ],
        bullets: [
          "Medicine: general practitioner, surgeon, dentist (bachelor's degree, internship, and residency—6 to 9 years total).",
          "Law and civil service: attorney, judge, prosecutor, corporate lawyer.",
          "Advanced engineering, architecture, and science: building architect, civil engineer, physicist, biotechnologist, mining engineer.",
          "High school teaching and academic research careers.",
        ],
      },
      {
        heading: "The combined track: college + university",
        paragraphs: [
          "More and more students are choosing a two-step path: they enroll in a specialized college after grade 9, graduate and land their first job by age 19, and then complete a university degree on an accelerated track. By age 22, they hold both a university degree and 2–3 years of real work experience—a major advantage over graduates with no experience.",
        ],
      },
    ],
  },
  "vybor-predmetov-ent": {
    title: "How to Choose Your UNT Profile Subjects and Which Degrees They Unlock",
    excerpt:
      "A breakdown of the most popular UNT profile subject combinations in Kazakhstan, the professions they open up, and how to keep your options safe when choosing.",
    category: "UNT & Admissions",
    sections: [
      {
        heading: "Why your subject combination matters more than it seems",
        paragraphs: [
          "In Kazakhstan, the educational program group (EPG) you can apply to for a state grant is strictly tied to your two UNT profile subjects. If you abruptly change your mind six months before the exam—say, switching from “Biology + Chemistry” to “Mathematics + Computer Science”—you may not have enough time to prepare thoroughly.",
          "That's why it's best to decide on your combination at the end of grade 10 or the beginning of grade 11, giving yourself a full academic year for structured preparation and practice tests.",
        ],
      },
      {
        heading: "Main profile subject combinations and their professions",
        paragraphs: [
          "On the Profession Atlas home page, you can filter the catalog directly by your UNT subject pair. Here is how the main tracks break down:",
        ],
        bullets: [
          "Mathematics + Computer Science: software developer, frontend developer, data analyst, QA engineer, cybersecurity specialist, AI/ML engineer, game developer.",
          "Mathematics + Physics: power engineer, civil engineer, petroleum engineer, mining engineer, mechatronics engineer, surveyor, pilot, physicist.",
          "Biology + Chemistry: general practitioner, surgeon, dentist, pharmacist, biotechnologist, veterinarian, medical laboratory technician.",
          "Mathematics + Geography: financial analyst, accountant, logistics specialist, economist, sales and business manager.",
          "World History + Fundamentals of Law / Foreign Language: lawyer, civil servant, translator, foreign language teacher, tourism manager.",
          "Creative Exam: architect, graphic and UX/UI designer, interior designer, journalist, videographer, musician, sports coach.",
        ],
      },
      {
        heading: "How to pick a “broad” combination if you're still undecided",
        paragraphs: [
          "If you haven't settled on a single specialty yet, choose a combination with the largest number of degree programs and state grants. Historically, Kazakhstan allocates the most grants to engineering, IT, and teaching programs—meaning “Mathematics + Physics” and “Mathematics + Computer Science.”",
          "Before making your final choice, be sure to verify the current list of educational program groups and minimum threshold scores on the official National Testing Center website (testcenter.kz) and the websites of your target universities.",
        ],
      },
    ],
  },
  "kak-poluchit-grant": {
    title: "How to Win a State Grant in Kazakhstan: Preparation and Application Strategy",
    excerpt:
      "How to plan a year of UNT prep, rank your 4 universities strategically on the grant application, and avoid losing points to avoidable organizational mistakes.",
    category: "UNT & Admissions",
    sections: [
      {
        heading: "Where effective grant preparation begins",
        paragraphs: [
          "A high UNT score is rarely the result of last-month cramming. A steady pace works far better: take a diagnostic mock test at the start of the year, list your weak topics across all five subjects, and practice standard exam tasks consistently for 1 to 1.5 hours a day.",
          "Don't neglect the mandatory subjects: Reading Literacy, Mathematical Literacy, and History of Kazakhstan account for a substantial portion of your total score and often decide the grant competition when applicants tie on profile subjects.",
        ],
      },
      {
        heading: "Use every available exam attempt",
        paragraphs: [
          "Applicants in Kazakhstan have two official main UNT attempts to compete for a state grant (May–July), plus additional paid attempts (January, March, August) for fee-paying admission and realistic exam practice.",
          "Take the January or March session even if you don't feel 100% ready: you'll get used to the testing interface, the countdown timer, and the exam room environment, which dramatically lowers stress during the main UNT.",
        ],
      },
      {
        heading: "How to strategically list 4 universities on your grant application",
        paragraphs: [
          "When applying for a state educational grant, you can list up to four universities and up to four educational program groups. A common mistake is listing four top-tier universities with the highest cutoff scores and missing out on all of them.",
          "A balanced distribution strategy is much more reliable:",
        ],
        bullets: [
          "Choice 1 — your dream university (even if your score is right on the edge of last year's cutoff).",
          "Choices 2 and 3 — strong, realistic universities where your score is 5–10 points above last year's cutoff.",
          "Choice 4 — a dependable safety net (a regional university or a related educational program group with lower competition).",
        ],
      },
      {
        heading: "Additional opportunities: targeted quotas and local grants",
        paragraphs: [
          "Beyond the general national competition, there are rural quotas, the “Serpin” quota, grants from local executive authorities (akimats), and internal university discounts or scholarships for olympiad winners and “Altyn Belgi” medalists. Check the “Admissions” pages of universities in your city—some programs have separate application deadlines.",
        ],
      },
    ],
  },
  "metodika-klimova": {
    title: "What Is the Klimov Test (DDO) and How to Read Your Results",
    excerpt:
      "An overview of E. A. Klimov's classic career orientation method: what the 5 career types mean, why there are no “bad” results, and what to do if your scores are tied.",
    category: "Methods & Tests",
    sections: [
      {
        heading: "Why Klimov's method is still relevant today",
        paragraphs: [
          "Psychologist Evgeny Alexandrovich Klimov developed the Differential Diagnostic Questionnaire (DDO) back in the 1970s, yet it remains one of the clearest and most reliable starting assessments for school students. Its strength lies in simplicity: rather than assigning complex psychological labels, it classifies professions by what you spend most of your workday interacting with.",
        ],
      },
      {
        heading: "Five profession types by focus of work",
        paragraphs: [
          "The test presents 20 pairs of activities, and each type appears exactly 8 times. The maximum score for any single category is 8:",
        ],
        bullets: [
          "Human–Nature (N): plants, animals, microorganisms, climate, and ecology (agronomist, veterinarian, ecologist, biotechnologist).",
          "Human–Technology (T): machines, mechanisms, electronics, energy, and materials (engineer, electrician, pilot, mechatronics engineer, auto mechanic).",
          "Human–People (H): teaching, healthcare, counseling, management, and helping others (doctor, teacher, psychologist, lawyer, HR specialist, manager).",
          "Human–Sign Systems (S): text, numbers, formulas, diagrams, maps, and source code (software developer, data analyst, accountant, translator).",
          "Human–Artistic Image (A): visual art, design, music, writing, and performance (designer, architect, videographer, journalist, musician).",
        ],
      },
      {
        heading: "How to interpret your scores",
        paragraphs: [
          "Scoring 6–8 points in one type is a clear sign of a strong, steady interest. Don't overlook your second-highest type either: modern careers are almost always hybrid. For instance, a frontend developer combines “Sign Systems” and “Artistic Image,” while a surgeon blends “People” and “Technology.”",
          "If all five scales land around 3–5 points, that's not an error. It simply means you have broad interests that are still taking shape. In that case, rely more on real-world exploration: workplace visits, clubs, hackathons, and comparing concrete job duties in our catalog.",
        ],
      },
    ],
  },
  "oshibki-pri-vybore": {
    title: "7 Common Mistakes When Choosing a Career and How to Avoid Them",
    excerpt:
      "Following friends, chasing trendy salaries without liking the daily work, and confusing a school subject with a real job—here are the main traps to watch out for.",
    category: "Choosing a Path",
    sections: [
      {
        heading: "Mistake 1. Looking only at top-end salaries",
        paragraphs: [
          "The big numbers in salary rankings almost always reflect senior specialists with 5+ years of experience. Reaching that level takes years of focused growth, continuous learning, and tackling hard problems. If the day-to-day work bores you, burnout arrives long before the high paycheck does.",
        ],
      },
      {
        heading: "Mistake 2. Equating a school subject with a profession",
        paragraphs: [
          "Enjoying literature class doesn't necessarily mean you'll enjoy working as a journalist or editor under tight deadlines; loving video games isn't the same as writing code and hunting bugs for 8 hours a day. Always look at actual job duties, not just subject titles.",
        ],
      },
      {
        heading: "Mistake 3. Choosing “for company” or under pressure",
        paragraphs: [
          "Applying to the same university as your best friend or picking a major just to keep relatives happy is the most common reason students switch faculties in their second year. Advice from loved ones is valuable, but you're the one who will show up to that job every day.",
        ],
      },
      {
        heading: "4 more traps to keep in mind",
        paragraphs: [
          "Before submitting your applications, make sure you haven't fallen into any of these common blind spots:",
        ],
        bullets: [
          "Ignoring working conditions: night shifts, frequent travel, working outdoors in the cold, high stress—or, conversely, sitting in front of a screen for 8 hours straight.",
          "Judging a career by movies and social media: TV shows highlight the 5% of dramatic moments while leaving out the 95% of routine work and paperwork.",
          "Overlooking local demand: some niche specialties only have openings in one or two major cities or strictly as remote roles.",
          "Underestimating trades and applied professions: today, a skilled technical specialist is just as in demand as a graduate of a prestigious economics faculty.",
        ],
      },
    ],
  },
  "pervaya-rabota-bez-opyta": {
    title: "How to Find Your First Job or Internship Without Experience While Studying",
    excerpt:
      "Why you shouldn't wait for graduation to enter the job market: building a portfolio, student internships, pet projects, and essentials for your first resume.",
    category: "Career Start",
    sections: [
      {
        heading: "When to start looking for your first hands-on experience",
        paragraphs: [
          "The smartest strategy is not to wait for your diploma, but to start gathering practical experience in your 2nd or 3rd year of university—or your 2nd year of college. By graduation, a resume with two internships or a couple of completed projects is dramatically stronger than a bare diploma, even one earned with honors.",
        ],
      },
      {
        heading: "What to put on your resume when you have no formal work history",
        paragraphs: [
          "Employers hiring for entry-level roles (intern / junior) know that students don't have five years of experience. They look for initiative, foundational skills, and genuine interest in the field. You can fill the “experience” section with:",
        ],
        bullets: [
          "Coursework and personal projects (pet projects): a website, bot, design mockup, market research study, article, technical blueprint, or video.",
          "Participation in hackathons, case championships, academic olympiads, and volunteer initiatives.",
          "Required college or university internships at companies—treat them not as a formality, but as an extended job interview.",
          "A short, honest cover letter explaining why this specific company interests you and how you can contribute right away.",
        ],
      },
      {
        heading: "Where students can find internships",
        paragraphs: [
          "Major banks, telecom operators, industrial groups, and IT companies regularly run paid summer internships and bootcamps for students. Follow the careers pages of leading employers, tech park Telegram channels, and your university's career center, and filter listings on hh using the “No experience” filter.",
        ],
      },
    ],
  },
  "vostrebovannye-sfery": {
    title: "In-Demand Fields and Professions: What to Look at Beyond High Salaries",
    excerpt:
      "How to evaluate a career's 5–10 year outlook: automation resilience, job market demand, barrier to entry, and remote work flexibility.",
    category: "Job Market",
    sections: [
      {
        heading: "How demand for professions is evolving",
        paragraphs: [
          "Advances in AI and automation rarely eliminate entire professions overnight, but they reshape what each role requires. Demand is shrinking fastest for repetitive manual data entry and templated writing, while growing for specialists who can direct technology effectively, work with physical equipment, or take responsibility for decisions affecting human health and safety.",
        ],
      },
      {
        heading: "Four criteria of a resilient profession",
        paragraphs: [
          "When choosing a field with the next 10 years in mind, evaluate it across four dimensions at once:",
        ],
        bullets: [
          "Steady demand in your city and country: check the “Job Market” section on our home page to see how many real openings exist right now.",
          "Resilience to automation: medicine, engineering, construction, education, energy, logistics, and complex software development remain in high demand even as AI grows rapidly.",
          "A clear career ladder: whether you can advance from intern to senior specialist, team lead, or launch your own practice.",
          "Portability of skills: whether you can work remotely or relocate to another city or country without retraining from scratch.",
        ],
      },
      {
        heading: "Balancing trends with fundamentals",
        paragraphs: [
          "Trendy fields quickly become crowded with beginners, whereas foundational sectors—energy, construction, healthcare, agritech, data engineering, and cybersecurity—provide stable employment for decades. The strongest choice is where your personal strengths intersect with real economic demand.",
        ],
      },
    ],
  },
};
