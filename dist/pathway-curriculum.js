export const pathwayRoles = [
  {
    "id": "corporate-analyst",
    "industry": "finance",
    "icon": "📊",
    "archetype": "The Planner",
    "description": "Help a company plan its money, pay its bills, and save for future projects.",
    "skills": [
      {
        "name": "Budgeting",
        "definition": "Plan how to use money."
      },
      {
        "name": "Cash flow",
        "definition": "Track cash in and out."
      },
      {
        "name": "Forecasting",
        "definition": "Estimate future results."
      },
      {
        "name": "Variance",
        "definition": "Compare actual and planned."
      }
    ],
    "relatedRoles": [
      "Junior financial analyst",
      "FP&A",
      "Treasury",
      "Cost accountant",
      "Strategic finance"
    ],
    "jobs": [
      {
        "id": "job-1",
        "title": "Budget",
        "learn": [
          {
            "title": "Budget limits",
            "body": "A budget assigns limited cash. Stay within the total."
          },
          {
            "title": "Cash flow",
            "body": "Cash flow tracks money in and out. Reserves cover later bills."
          }
        ],
        "quiz": {
          "question": "Cash flow tracks…",
          "options": [
            "Money in and out",
            "Logo colour",
            "Poster designs"
          ],
          "answer": 0,
          "explanation": "Cash flow means cash in and out."
        },
        "task": {
          "type": "allocation",
          "title": "Budget",
          "instruction": "Share all $1,000. Minimums: operations $500, equipment $300, reserve $200.",
          "total": 1000,
          "fields": [
            {
              "id": "operations",
              "label": "Operations $",
              "min": 0,
              "max": 1000,
              "step": 100
            },
            {
              "id": "equipment",
              "label": "Equipment $",
              "min": 0,
              "max": 1000,
              "step": 100
            },
            {
              "id": "reserve",
              "label": "Reserve $",
              "min": 0,
              "max": 1000,
              "step": 100
            }
          ],
          "minimums": {
            "operations": 500,
            "equipment": 300,
            "reserve": 200
          },
          "solution": {
            "operations": 500,
            "equipment": 300,
            "reserve": 200
          },
          "hint": "Add the minimums.",
          "success": "$500 + $300 + $200 = $1,000."
        }
      }
    ],
    "name": "Corporate financial analyst"
  },
  {
    "id": "fintech-analyst",
    "industry": "finance",
    "icon": "🔍",
    "archetype": "The Detective",
    "description": "Use data and technology to understand digital payments and spot patterns that need checking.",
    "skills": [
      {
        "name": "Data filtering with SQL / Python",
        "definition": "SQL asks a database for matching records. Python can apply rules to a list of payments."
      },
      {
        "name": "Pattern spotting",
        "definition": "Spot unusual events."
      },
      {
        "name": "Rule checking",
        "definition": "Apply conditions fairly."
      },
      {
        "name": "Clear reporting",
        "definition": "Explain data findings."
      }
    ],
    "relatedRoles": [
      "Financial data analyst",
      "Fraud analyst",
      "Fintech product ops",
      "Quant assistant",
      "Business ops"
    ],
    "jobs": [
      {
        "id": "job-2",
        "title": "Payments",
        "learn": [
          {
            "title": "Payment filter",
            "body": "Fintech mixes finance with technology. A data filter can follow a rule: same card, two payments above $80 within five minutes."
          },
          {
            "title": "Review flags",
            "body": "SQL and Python can help a team find records that match rules. A flag asks someone to review a payment; an unusual pattern does not prove fraud."
          }
        ],
        "quiz": {
          "question": "A review flag means…",
          "options": [
            "Proven fraud",
            "A rule matched",
            "Delete payment"
          ],
          "answer": 1,
          "explanation": "A match needs review."
        },
        "task": {
          "type": "evidence",
          "title": "Payments",
          "instruction": "Same-day log. Flag TWO payments above $80 on one card within five minutes. Choose the supported conclusion.",
          "evidence": [
            {
              "label": "Card A · 10:02",
              "value": "$90"
            },
            {
              "label": "Card B · 10:04",
              "value": "$100"
            },
            {
              "label": "Card A · 10:05",
              "value": "$95"
            },
            {
              "label": "Card C · 10:06",
              "value": "$25"
            }
          ],
          "options": [
            "Flag B: $100 is enough",
            "Flag C: latest payment",
            "Flag A: >$80 twice, 3 minutes apart"
          ],
          "solution": 2,
          "hint": "Check card, amount, time.",
          "success": "A matches: request review."
        }
      }
    ],
    "name": "Fintech analyst"
  },
  {
    "id": "wealth-adviser",
    "industry": "finance",
    "icon": "🌱",
    "archetype": "The Guide",
    "description": "Listen to a person’s goals and help them understand savings, planning, and uncertainty.",
    "skills": [
      {
        "name": "Goal setting",
        "definition": "Set measurable targets."
      },
      {
        "name": "Savings maths",
        "definition": "Split a goal by months."
      },
      {
        "name": "Risk",
        "definition": "Understand uncertain results."
      },
      {
        "name": "Listening",
        "definition": "Hear client preferences."
      }
    ],
    "relatedRoles": [
      "Associate adviser",
      "Wealth client associate",
      "Private banking",
      "Paraplanner",
      "Investment solutions"
    ],
    "jobs": [
      {
        "id": "job-3",
        "title": "Savings plan",
        "learn": [
          {
            "title": "Savings maths",
            "body": "Monthly saving = goal ÷ months. Ignore interest and fees."
          },
          {
            "title": "Practice risk",
            "body": "Steady tokens keep points; variable may gain or lose. Follow Ari’s choice."
          }
        ],
        "quiz": {
          "question": "Variable tokens can…",
          "options": [
            "Always gain",
            "Stay certain",
            "Gain or lose"
          ],
          "answer": 2,
          "explanation": "Results can vary."
        },
        "task": {
          "type": "calibrate",
          "title": "Savings plan",
          "instruction": "Ari starts at $0; goal $600 in six months, no interest or fees. Set monthly saving and exactly 8 of 10 tokens on steady.",
          "fields": [
            {
              "id": "monthly",
              "label": "Monthly saving $",
              "min": 0,
              "max": 200,
              "step": 10
            },
            {
              "id": "steady",
              "label": "Steady tokens",
              "min": 0,
              "max": 10,
              "step": 1
            }
          ],
          "solution": {
            "monthly": 100,
            "steady": 8
          },
          "hint": "$600 ÷ 6; steady = 8.",
          "success": "$100/month; 8 steady, 2 variable."
        }
      }
    ],
    "name": "Wealth adviser"
  },
  {
    "id": "commercial-credit",
    "industry": "finance",
    "icon": "🏦",
    "archetype": "The Checker",
    "description": "Check business records and repayment figures to help a banking team understand a loan request.",
    "skills": [
      {
        "name": "Repayment maths",
        "definition": "Subtract costs from income."
      },
      {
        "name": "Credit analysis",
        "definition": "Study repayment evidence."
      },
      {
        "name": "Documents",
        "definition": "Check figures agree."
      },
      {
        "name": "Judgement",
        "definition": "Notice missing evidence."
      }
    ],
    "relatedRoles": [
      "Credit risk",
      "Commercial lending",
      "Business relationship manager",
      "Loan underwriter",
      "Branch ops"
    ],
    "jobs": [
      {
        "id": "job-4",
        "title": "Cash left",
        "learn": [
          {
            "title": "Cash left",
            "body": "Cash left = income − existing costs, before a new loan payment."
          },
          {
            "title": "More evidence",
            "body": "Cash left alone cannot decide a loan. Here, just calculate it."
          }
        ],
        "quiz": {
          "question": "$700 minus $550 leaves…",
          "options": [
            "$150",
            "$550",
            "$1,250"
          ],
          "answer": 0,
          "explanation": "$700 − $550 = $150."
        },
        "task": {
          "type": "match",
          "title": "Cash left",
          "instruction": "Match income minus existing monthly costs. Use each answer once.",
          "rows": [
            {
              "id": "maple",
              "label": "Maple: in $600; costs $420"
            },
            {
              "id": "pine",
              "label": "Pine: in $500; costs $380"
            },
            {
              "id": "oak",
              "label": "Oak: in $800; costs $560"
            }
          ],
          "options": [
            "$120",
            "$180",
            "$240"
          ],
          "solution": {
            "maple": 1,
            "pine": 0,
            "oak": 2
          },
          "hint": "Income − costs.",
          "success": "Maple $180; Pine $120; Oak $240."
        }
      }
    ],
    "name": "Commercial bank credit analyst"
  },
  {
    "id": "investment-banking",
    "industry": "finance",
    "icon": "💼",
    "archetype": "The Investigator",
    "description": "Help organizations understand business value and ways to raise money for projects.",
    "skills": [
      {
        "name": "Valuation",
        "definition": "Estimate company value."
      },
      {
        "name": "DCF basics",
        "definition": "Value future cash today."
      },
      {
        "name": "Comparison",
        "definition": "Use the same assumptions."
      },
      {
        "name": "Assumptions",
        "definition": "State model rules."
      }
    ],
    "relatedRoles": [
      "Investment banking analyst",
      "Equity research",
      "Sales and trading",
      "Debt syndication",
      "Capital markets"
    ],
    "jobs": [
      {
        "id": "job-5",
        "title": "Company values",
        "learn": [
          {
            "title": "DCF basics",
            "body": "DCF means discounted cash flow: future cash valued today. At 10%, $110 in one year becomes $110 ÷ 1.10 = $100."
          },
          {
            "title": "Fair comparison",
            "body": "Use one rate and timing. Toy firms have one payment and no other value. Real models need more assumptions."
          }
        ],
        "quiz": {
          "question": "Discount one year at 10% by…",
          "options": [
            "Multiplying by 10",
            "Dividing by 1.10",
            "Adding $10"
          ],
          "answer": 1,
          "explanation": "Divide future cash by 1.10."
        },
        "task": {
          "type": "evidence",
          "title": "Company values",
          "instruction": "Cash shown arrives in one year; firms have no other value. At 10%, value today = cash ÷ 1.10. Select the ranking.",
          "evidence": [
            {
              "label": "Nova",
              "value": "$220"
            },
            {
              "label": "Lumen",
              "value": "$165"
            },
            {
              "label": "Comet",
              "value": "$110"
            }
          ],
          "options": [
            "Nova $200 > Lumen $150 > Comet $100",
            "Lumen $165 > Nova $110 > Comet $100",
            "Comet $220 > Lumen $165 > Nova $110"
          ],
          "solution": 0,
          "hint": "Check: value × 1.10.",
          "success": "Nova $200; Lumen $150; Comet $100."
        }
      }
    ],
    "name": "Investment banking analyst"
  },
  {
    "id": "classroom-teacher",
    "industry": "education",
    "icon": "📚",
    "archetype": "The Guide",
    "description": "Plan lessons, explain ideas, and check what each child understands.",
    "skills": [
      {
        "name": "Lesson planning",
        "definition": "Organise learning steps."
      },
      {
        "name": "Modelling",
        "definition": "Show worked examples."
      },
      {
        "name": "Practice",
        "definition": "Support learners trying."
      },
      {
        "name": "Assessment",
        "definition": "Check understanding."
      }
    ],
    "relatedRoles": [
      "Teacher",
      "STEM specialist",
      "Teaching assistant",
      "Relief teacher",
      "Department coordinator"
    ],
    "jobs": [
      {
        "id": "job-6",
        "title": "Lesson order",
        "learn": [
          {
            "title": "Learning goal",
            "body": "Today’s goal: identify half of a shape."
          },
          {
            "title": "Lesson routine",
            "body": "Routine: goal, example, guided practice, individual check."
          }
        ],
        "quiz": {
          "question": "Which checks learning?",
          "options": [
            "Count chairs",
            "Repeat the answer",
            "Ask each pupil about a new shape"
          ],
          "answer": 2,
          "explanation": "A new shape checks understanding."
        },
        "task": {
          "type": "sequence",
          "title": "Lesson order",
          "instruction": "Order this lesson: goal, model, practice, check.",
          "steps": [
            {
              "id": "practice",
              "label": "Pairs practise with support"
            },
            {
              "id": "check",
              "label": "Each pupil identifies half of a new shape"
            },
            {
              "id": "goal",
              "label": "Goal: identify one half"
            },
            {
              "id": "model",
              "label": "Show two equal shape parts"
            }
          ],
          "solution": [
            "goal",
            "model",
            "practice",
            "check"
          ],
          "hint": "Goal first, check last.",
          "success": "Goal → model → practice → check."
        }
      }
    ],
    "name": "Classroom teacher"
  },
  {
    "id": "digital-learning",
    "industry": "education",
    "icon": "💻",
    "archetype": "The Builder",
    "description": "Build digital lessons that people can use in different ways, with clear activities and useful feedback.",
    "skills": [
      {
        "name": "ADDIE",
        "definition": "Use five design phases."
      },
      {
        "name": "Storyboarding",
        "definition": "Plan learning screens."
      },
      {
        "name": "Accessibility",
        "definition": "Remove learning barriers."
      },
      {
        "name": "Evaluation",
        "definition": "Use results to improve."
      }
    ],
    "relatedRoles": [
      "Instructional designer",
      "E-learning developer",
      "Product specialist",
      "Curriculum developer",
      "Learning experience designer"
    ],
    "jobs": [
      {
        "id": "job-7",
        "title": "Digital lesson",
        "learn": [
          {
            "title": "ADDIE",
            "body": "ADDIE: Analyse, Design, Develop, Implement, Evaluate."
          },
          {
            "title": "Access",
            "body": "Plan and test captions, contrast and keyboard controls."
          }
        ],
        "quiz": {
          "question": "How can speech be read?",
          "options": [
            "Accurate captions",
            "More music",
            "Smaller buttons"
          ],
          "answer": 0,
          "explanation": "Captions show speech as text."
        },
        "task": {
          "type": "sequence",
          "title": "Digital lesson",
          "instruction": "Order ADDIE milestones. Implement and Evaluate share the final milestone.",
          "steps": [
            {
              "id": "develop",
              "label": "Build and test accessible prototype"
            },
            {
              "id": "analyse",
              "label": "Ask learner goals and access needs"
            },
            {
              "id": "pilot",
              "label": "Pilot lesson and evaluate"
            },
            {
              "id": "design",
              "label": "Plan activities and access"
            }
          ],
          "solution": [
            "analyse",
            "design",
            "develop",
            "pilot"
          ],
          "hint": "Needs, plan, build, pilot.",
          "success": "Analyse → Design → Develop → pilot."
        }
      }
    ],
    "name": "Digital learning designer"
  },
  {
    "id": "academic-adviser",
    "industry": "education",
    "icon": "🎓",
    "archetype": "The Planner",
    "description": "Help students understand course choices, entry requirements, and timetables.",
    "skills": [
      {
        "name": "Prerequisites",
        "definition": "Check required courses."
      },
      {
        "name": "Timetabling",
        "definition": "Find suitable class times."
      },
      {
        "name": "Course plans",
        "definition": "Choose courses for goals."
      },
      {
        "name": "Records",
        "definition": "Check course records."
      }
    ],
    "relatedRoles": [
      "Admissions",
      "Academic adviser",
      "Student services",
      "Programme coordinator",
      "Registrar"
    ],
    "jobs": [
      {
        "id": "job-8",
        "title": "Course match",
        "learn": [
          {
            "title": "Prerequisites",
            "body": "Pass a prerequisite course before taking the next course."
          },
          {
            "title": "Course fit",
            "body": "Check both prerequisites and available class times."
          }
        ],
        "quiz": {
          "question": "Data Lab needs Math 1, Tue 10. Who fits?",
          "options": [
            "Math 1; busy Tue 10",
            "No Math 1; free Tue 10",
            "Math 1; free Tue 10"
          ],
          "answer": 2,
          "explanation": "Both conditions must fit."
        },
        "task": {
          "type": "match",
          "title": "Course match",
          "instruction": "Match passed prerequisites AND free time. Students are free only when listed. Use each course once.",
          "rows": [
            {
              "id": "sana",
              "label": "Sana: Math 1 passed; free Tue 10"
            },
            {
              "id": "eli",
              "label": "Eli: Writing 1 passed; free Tue 10"
            },
            {
              "id": "bo",
              "label": "Bo: Math 1 passed; free Wed 10"
            }
          ],
          "options": [
            "Statistics: needs Math 1; Wed 10",
            "Data Lab: needs Math 1; Tue 10",
            "Essay Studio: needs Writing 1; Tue 10"
          ],
          "solution": {
            "sana": 1,
            "eli": 2,
            "bo": 0
          },
          "hint": "Check prerequisite and time.",
          "success": "Sana: Data; Eli: Essay; Bo: Statistics."
        }
      }
    ],
    "name": "University academic adviser"
  },
  {
    "id": "workplace-trainer",
    "industry": "education",
    "icon": "🛠️",
    "archetype": "The Coach",
    "description": "Find skills people need at work, plan practice, and check whether the training helped.",
    "skills": [
      {
        "name": "Needs analysis",
        "definition": "Find missing skills."
      },
      {
        "name": "Training plans",
        "definition": "Plan focused practice."
      },
      {
        "name": "Facilitation",
        "definition": "Guide learning activities."
      },
      {
        "name": "Transfer",
        "definition": "Check skills at work."
      }
    ],
    "relatedRoles": [
      "L&D specialist",
      "Corporate trainer",
      "Talent development",
      "Onboarding",
      "Organisation development"
    ],
    "jobs": [
      {
        "id": "job-9",
        "title": "Training plan",
        "learn": [
          {
            "title": "Skill gaps",
            "body": "Compare needed and demonstrated skills to find gaps."
          },
          {
            "title": "Practice plan",
            "body": "Here, practise five minutes per missed task. Then check progress."
          }
        ],
        "quiz": {
          "question": "Choose training because…",
          "options": [
            "Its poster is bright",
            "Evidence shows a skill gap",
            "Slides are ready"
          ],
          "answer": 1,
          "explanation": "Training should address a work need."
        },
        "task": {
          "type": "allocation",
          "title": "Training plan",
          "instruction": "Missed tasks: safety 6, spreadsheets 4, service 2. Give each at least 5 practice minutes. Use all 60 minutes.",
          "total": 60,
          "fields": [
            {
              "id": "safety",
              "label": "Safety minutes",
              "min": 0,
              "max": 60,
              "step": 5
            },
            {
              "id": "spreadsheets",
              "label": "Spreadsheet minutes",
              "min": 0,
              "max": 60,
              "step": 5
            },
            {
              "id": "service",
              "label": "Service minutes",
              "min": 0,
              "max": 60,
              "step": 5
            }
          ],
          "minimums": {
            "safety": 30,
            "spreadsheets": 20,
            "service": 10
          },
          "solution": {
            "safety": 30,
            "spreadsheets": 20,
            "service": 10
          },
          "hint": "Task count × 5.",
          "success": "30 + 20 + 10 = 60 minutes."
        }
      }
    ],
    "name": "Workplace trainer"
  }
];
