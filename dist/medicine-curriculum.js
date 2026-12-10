export const medicineRoles = [
  {
    "id": "nurse",
    "name": "Registered Nurse",
    "description": "Nurses collect observations, keep clear patient records, and coordinate care. Practise those skills using invented case charts.",
    "icon": "🩺",
    "archetype": "The Careful Coordinator",
    "skills": [
      {
        "name": "Clinical documentation",
        "definition": "Record an observation with the correct person, time, value, and unit."
      },
      {
        "name": "Rate calculation",
        "definition": "Convert an observed count into a rate such as beats per minute."
      },
      {
        "name": "Chart checking",
        "definition": "Find mismatched identifiers, labels, or measurement units."
      },
      {
        "name": "Workflow planning",
        "definition": "Allocate work capacity to observation, record, and handover tasks."
      }
    ],
    "jobs": [
      {
        "rank": 1,
        "title": "Student Nurse",
        "learn": [
          {
            "title": "Identify the record",
            "body": "Patient records use identifiers such as a name and record number. Match both fictional identifiers before entering a reading."
          },
          {
            "title": "Keep value and unit",
            "body": "A temperature value needs a unit, such as degrees Celsius (°C). The time tells the next reader when that observation was recorded."
          }
        ],
        "quiz": {
          "question": "Which is a complete temperature entry?",
          "options": [
            "36.4",
            "Mira, N1: 36.4 °C at 09:00",
            "Mira: warm"
          ],
          "answer": 1,
          "explanation": "The complete entry includes the person, case ID, temperature value, unit, and time."
        },
        "task": {
          "type": "sequence",
          "title": "Record the Temperature",
          "instruction": "Training chart: Mira, case N1; thermometer 36.4 °C; time 09:00. Order the four form-entry steps.",
          "steps": [
            {
              "id": "save",
              "label": "Save the completed entry with time 09:00"
            },
            {
              "id": "enter",
              "label": "Enter 36.4 in the temperature field labelled °C"
            },
            {
              "id": "identify",
              "label": "Match Mira and N1 to the chart"
            },
            {
              "id": "read",
              "label": "Read the thermometer display: 36.4"
            }
          ],
          "solution": [
            "identify",
            "read",
            "enter",
            "save"
          ],
          "success": "Mira’s N1 chart records 36.4 °C at 09:00. Each part helps another reader identify the observation.",
          "hint": "Match the record first; save after entering the reading."
        }
      },
      {
        "rank": 2,
        "title": "Registered Nurse",
        "learn": [
          {
            "title": "Count and time",
            "body": "Pulse rate is recorded in beats per minute; breathing rate uses breaths per minute. A rate combines a count with the time over which it was counted."
          },
          {
            "title": "Scale to one minute",
            "body": "This invented animation repeats the same counts every 30 seconds. Two 30-second periods make one minute, so multiply each count by two."
          }
        ],
        "quiz": {
          "question": "A repeating training animation shows 30 beats in 30 seconds. Its rate is…",
          "options": [
            "60 beats/min",
            "30 beats/min",
            "15 beats/min"
          ],
          "answer": 0,
          "explanation": "The same count repeats twice in 60 seconds: 30 × 2 = 60 beats/min."
        },
        "task": {
          "type": "calibrate",
          "title": "Complete the Rate Chart",
          "instruction": "An invented animation repeats 36 pulse beats and 8 breaths every 30 seconds. Set the recorded rates per minute.",
          "fields": [
            {
              "id": "pulse",
              "label": "Pulse: beats/min",
              "min": 0,
              "max": 120,
              "step": 1
            },
            {
              "id": "breathing",
              "label": "Breathing: breaths/min",
              "min": 0,
              "max": 40,
              "step": 1
            }
          ],
          "solution": {
            "pulse": 72,
            "breathing": 16
          },
          "success": "36 × 2 = 72 beats/min; 8 × 2 = 16 breaths/min. The sliders record rates, not health judgements.",
          "hint": "There are two 30-second periods in a minute."
        }
      },
      {
        "rank": 3,
        "title": "Senior Nurse",
        "learn": [
          {
            "title": "Audit the labels",
            "body": "A number can be copied correctly while its label is wrong. Check the measurement name and unit as well as the patient identifiers."
          },
          {
            "title": "Match the unit",
            "body": "Temperature can be recorded in °C, while pulse uses beats/min. Flag a unit mismatch before someone relies on that chart entry."
          }
        ],
        "quiz": {
          "question": "Which unit belongs beside a recorded pulse rate?",
          "options": [
            "°C",
            "cm",
            "beats/min"
          ],
          "answer": 2,
          "explanation": "A pulse rate counts beats per minute; °C labels temperature and cm labels length."
        },
        "task": {
          "type": "evidence",
          "title": "Audit the Observation Chart",
          "instruction": "The fictional badge and chart should match. Which recording error is supported by these three readings?",
          "evidence": [
            {
              "label": "Case badge",
              "value": "Mira, N4"
            },
            {
              "label": "Chart identifiers",
              "value": "Mira, N4"
            },
            {
              "label": "Pulse field",
              "value": "72 °C"
            }
          ],
          "options": [
            "The chart has the wrong case ID",
            "The pulse field has the wrong unit",
            "The badge and chart names disagree"
          ],
          "solution": 1,
          "success": "The identifiers agree, but the pulse field uses a temperature unit. Its unit should be beats/min.",
          "hint": "Check what the unit says the number measures."
        }
      },
      {
        "rank": 4,
        "title": "Nurse Director",
        "learn": [
          {
            "title": "Plan a workload",
            "body": "A nursing team needs capacity for recording observations and handing information to colleagues. In this game, work tokens represent that planned capacity."
          },
          {
            "title": "Meet every need",
            "body": "Multiply each task count by its token cost, then add the results. A correct total still needs the correct amount assigned to each team."
          }
        ],
        "quiz": {
          "question": "Three observation rounds cost two work tokens each. Total?",
          "options": [
            "5 tokens",
            "6 tokens",
            "9 tokens"
          ],
          "answer": 1,
          "explanation": "3 rounds × 2 tokens per round = 6 tokens."
        },
        "task": {
          "type": "allocation",
          "title": "Plan the Training Ward",
          "instruction": "Assign all 16 whole work tokens. Meet each listed requirement exactly.",
          "total": 16,
          "requirements": [
            "Observation rounds: 3 × 2 tokens",
            "Record-check groups: 2 × 3 tokens",
            "Handover summaries: 4 × 1 token"
          ],
          "fields": [
            {
              "id": "observations",
              "label": "Observation tokens",
              "min": 0,
              "max": 16,
              "step": 1
            },
            {
              "id": "records",
              "label": "Record-check tokens",
              "min": 0,
              "max": 16,
              "step": 1
            },
            {
              "id": "handover",
              "label": "Handover tokens",
              "min": 0,
              "max": 16,
              "step": 1
            }
          ],
          "solution": {
            "observations": 6,
            "records": 6,
            "handover": 4
          },
          "success": "6 + 6 + 4 = 16. Observation rounds, record checks, and handovers all have their required capacity.",
          "hint": "Multiply each task count by its cost before adding."
        }
      }
    ],
    "industry": "medicine"
  },
  {
    "id": "doctor",
    "name": "Physician",
    "description": "Physicians combine observations, questions, and test results to investigate health problems. Explore evidence and research using invented training records.",
    "icon": "🔎",
    "archetype": "The Evidence Detective",
    "skills": [
      {
        "name": "Observation and hypothesis",
        "definition": "Separate a recorded fact from a proposed explanation."
      },
      {
        "name": "Evidence comparison",
        "definition": "Compare relevant test results before reviewing an explanation."
      },
      {
        "name": "Research graph reading",
        "definition": "Find and label the lowest and highest values in a study dataset."
      },
      {
        "name": "Review capacity planning",
        "definition": "Reserve enough work capacity for records, research checks, and team summaries."
      }
    ],
    "jobs": [
      {
        "rank": 1,
        "title": "Medical Student",
        "learn": [
          {
            "title": "Observation or idea?",
            "body": "An observation states what was recorded, such as eight completed forms. A hypothesis proposes an explanation, such as a reminder causing more completions."
          },
          {
            "title": "A fair comparison",
            "body": "Before-and-after counts can show that a number changed. They do not alone establish why it changed, because other conditions may also differ."
          }
        ],
        "quiz": {
          "question": "Which statement is an observation from a clinic study?",
          "options": [
            "Eight of ten forms were complete",
            "The reminder caused the increase",
            "Everyone liked the reminder"
          ],
          "answer": 0,
          "explanation": "Eight completed forms is a recorded count; the other statements need extra supporting evidence."
        },
        "task": {
          "type": "evidence",
          "title": "Check the Cause Claim",
          "instruction": "A fictional clinic report says, “The reminder caused more forms to be completed.” Why is that cause claim still unproven?",
          "evidence": [
            {
              "label": "Before reminder",
              "value": "6 of 10 forms complete"
            },
            {
              "label": "After reminder",
              "value": "8 of 10 forms complete"
            },
            {
              "label": "Comparison group",
              "value": "None was measured"
            }
          ],
          "options": [
            "There is no comparison group",
            "The after count is lower",
            "The counts were measured in °C"
          ],
          "solution": 0,
          "success": "The count increased, but there is no comparison group to help separate the reminder from other possible changes.",
          "hint": "A changed count and its cause are different claims."
        }
      },
      {
        "rank": 2,
        "title": "Physician",
        "learn": [
          {
            "title": "Ask a clear question",
            "body": "A useful question tells you which evidence to compare. In this invented study, the question is whether two samples keep giving different readings."
          },
          {
            "title": "Review the evidence",
            "body": "Compare results measured in the same units under the stated test conditions. Review those results before deciding whether your explanation still fits."
          }
        ],
        "quiz": {
          "question": "What makes two sample readings easier to compare?",
          "options": [
            "Different units and unknown settings",
            "Choosing only the larger result",
            "Matching units and stated test conditions"
          ],
          "answer": 2,
          "explanation": "Matching units and known conditions make the comparison meaningful."
        },
        "task": {
          "type": "sequence",
          "title": "Build the Evidence Review",
          "instruction": "Invented research samples: A = 4 and B = 7 signal units; repeat tests give A = 4 and B = 7. Order this study’s reasoning cycle.",
          "steps": [
            {
              "id": "compare",
              "label": "Compare the repeat tests: A 4, B 7 signal units"
            },
            {
              "id": "review",
              "label": "Review whether the repeated results support the difference"
            },
            {
              "id": "observe",
              "label": "Observe the first readings: A 4, B 7 signal units"
            },
            {
              "id": "question",
              "label": "Ask whether the difference appears on repeat testing"
            }
          ],
          "solution": [
            "observe",
            "question",
            "compare",
            "review"
          ],
          "success": "The repeated readings support a consistent difference in this small dataset. They do not identify an illness.",
          "hint": "Observe first, ask a question, compare the tests, then review."
        }
      },
      {
        "rank": 3,
        "title": "Specialist Physician",
        "learn": [
          {
            "title": "Read the sample range",
            "body": "The smallest and largest recorded values mark a dataset’s observed range. Guide lines can make those endpoints easier to see on a graph."
          },
          {
            "title": "Keep the context",
            "body": "These signal units and readings are invented for a research puzzle. This dataset’s endpoints describe its samples; they are not clinical health thresholds."
          }
        ],
        "quiz": {
          "question": "Research readings are 4, 7, 10, and 12. Which pair marks their range?",
          "options": [
            "7 and 10",
            "4 and 12",
            "0 and 12"
          ],
          "answer": 1,
          "explanation": "The smallest observed value is 4 and the largest is 12."
        },
        "task": {
          "type": "calibrate",
          "title": "Mark the Research Graph",
          "instruction": "Invented sample readings: 4, 7, 10, 12 signal units. Set guide lines at the lowest and highest observed values.",
          "fields": [
            {
              "id": "low",
              "label": "Lowest observed value",
              "min": 0,
              "max": 15,
              "step": 1
            },
            {
              "id": "high",
              "label": "Highest observed value",
              "min": 0,
              "max": 15,
              "step": 1
            }
          ],
          "solution": {
            "low": 4,
            "high": 12
          },
          "success": "The observed sample range runs from 4 to 12 signal units. The guide lines describe only this invented dataset.",
          "hint": "Find the smallest and largest numbers in the list."
        }
      },
      {
        "rank": 4,
        "title": "Medical Director",
        "learn": [
          {
            "title": "Reserve review time",
            "body": "Medical teams need time to review records and explain their findings to colleagues. This fictional department represents each activity with work tokens."
          },
          {
            "title": "Account for each cost",
            "body": "Different activities can have different token costs. Allocate each exact requirement before checking that the department total balances."
          }
        ],
        "quiz": {
          "question": "Four team summaries need two tokens each. How many tokens?",
          "options": [
            "8",
            "4",
            "6"
          ],
          "answer": 0,
          "explanation": "4 summaries × 2 tokens each = 8 tokens."
        },
        "task": {
          "type": "allocation",
          "title": "Plan the Review Session",
          "instruction": "Assign all 18 whole work tokens. Meet every requirement in the fictional department plan.",
          "total": 18,
          "requirements": [
            "Case-record reviews: 3 × 2 tokens",
            "Research-table checks: 4 × 1 token",
            "Team summaries: 4 × 2 tokens"
          ],
          "fields": [
            {
              "id": "records",
              "label": "Record-review tokens",
              "min": 0,
              "max": 18,
              "step": 1
            },
            {
              "id": "research",
              "label": "Research-check tokens",
              "min": 0,
              "max": 18,
              "step": 1
            },
            {
              "id": "summaries",
              "label": "Summary tokens",
              "min": 0,
              "max": 18,
              "step": 1
            }
          ],
          "solution": {
            "records": 6,
            "research": 4,
            "summaries": 8
          },
          "success": "6 + 4 + 8 = 18. All record reviews, research checks, and summaries fit the planned capacity.",
          "hint": "Multiply each number of activities by its token cost."
        }
      }
    ],
    "industry": "medicine"
  },
  {
    "id": "lab",
    "name": "Medical Technologist / Lab Technician",
    "description": "Laboratory professionals track specimens, use laboratory instruments, and check result quality. Work with invented specimen labels and instrument readings.",
    "icon": "🔬",
    "archetype": "The Precision Explorer",
    "skills": [
      {
        "name": "Microscope magnification",
        "definition": "Multiply eyepiece and objective magnifications to find total magnification."
      },
      {
        "name": "Specimen traceability",
        "definition": "Link each specimen to its request, barcode, result, and storage location."
      },
      {
        "name": "Quality control",
        "definition": "Compare check readings with a known reference and investigate mismatches."
      },
      {
        "name": "Batch capacity planning",
        "definition": "Reserve instrument slots for specimens and quality checks."
      }
    ],
    "jobs": [
      {
        "rank": 1,
        "title": "Lab Assistant",
        "learn": [
          {
            "title": "Two microscope lenses",
            "body": "The eyepiece is the lens you look through; the objective is the lens near the slide. Their magnifications work together to enlarge the view."
          },
          {
            "title": "Multiply magnifications",
            "body": "For this compound-microscope puzzle, total magnification equals eyepiece × objective. A 10× eyepiece and a 4× objective therefore give 40× total magnification."
          }
        ],
        "quiz": {
          "question": "A 10× eyepiece with a 4× objective gives…",
          "options": [
            "14×",
            "4×",
            "40×"
          ],
          "answer": 2,
          "explanation": "Multiply the lens magnifications: 10 × 4 = 40."
        },
        "task": {
          "type": "calibrate",
          "title": "Label the Microscope Views",
          "instruction": "Both training microscopes have a 10× eyepiece. Scope A has a 4× objective; scope B has a 10× objective. Set each total magnification.",
          "fields": [
            {
              "id": "scopeA",
              "label": "Scope A total magnification ×",
              "min": 1,
              "max": 120,
              "step": 1
            },
            {
              "id": "scopeB",
              "label": "Scope B total magnification ×",
              "min": 1,
              "max": 120,
              "step": 1
            }
          ],
          "solution": {
            "scopeA": 40,
            "scopeB": 100
          },
          "success": "Scope A: 10 × 4 = 40×. Scope B: 10 × 10 = 100×. The records now identify each view’s magnification.",
          "hint": "Multiply eyepiece by objective for each scope."
        }
      },
      {
        "rank": 2,
        "title": "Lab Technologist",
        "learn": [
          {
            "title": "Keep the specimen identity",
            "body": "A specimen is a sample sent for examination. Matching its label and request keeps the sample connected to the correct record."
          },
          {
            "title": "Make it traceable",
            "body": "A barcode and storage record help a team follow a specimen’s path. Record the rack location after placing it so the next person can find it."
          }
        ],
        "quiz": {
          "question": "Which storage record lets a teammate find the specimen?",
          "options": [
            "Specimen S2: rack B3",
            "A small tube",
            "Scan finished"
          ],
          "answer": 0,
          "explanation": "The specimen ID and rack location identify which sample to find and where to look."
        },
        "task": {
          "type": "sequence",
          "title": "Trace Specimen S2",
          "instruction": "Fictional specimen label and request both say S2; its barcode is S2. Store it in rack B3 and order the tracking steps.",
          "steps": [
            {
              "id": "log",
              "label": "Record specimen S2 in rack B3"
            },
            {
              "id": "place",
              "label": "Place the scanned specimen in rack B3"
            },
            {
              "id": "match",
              "label": "Match specimen label S2 to request S2"
            },
            {
              "id": "scan",
              "label": "Scan the specimen barcode S2"
            }
          ],
          "solution": [
            "match",
            "scan",
            "place",
            "log"
          ],
          "success": "S2’s label, request, barcode, and rack B3 record form a traceable chain.",
          "hint": "Match the request before scanning; record the location after placing."
        }
      },
      {
        "rank": 3,
        "title": "Senior Lab Technologist",
        "learn": [
          {
            "title": "Use a known reference",
            "body": "A quality-control reference has an expected result for checking an instrument. In this invented simulator, the reference must read exactly 5 signal units."
          },
          {
            "title": "Review and repeat",
            "body": "An unexpected reference result needs review before specimen results are used. In this simulator, the team checks the setup and repeats the reference under its protocol. A continued mismatch stays flagged."
          }
        ],
        "quiz": {
          "question": "Expected reference: 5; two readings: 7 and 7. What should the training team do?",
          "options": [
            "Call every specimen normal",
            "Flag the repeated mismatch",
            "Ignore the reference"
          ],
          "answer": 1,
          "explanation": "The reference check still fails after repetition, so the run needs review."
        },
        "task": {
          "type": "evidence",
          "title": "Find the Quality-Control Error",
          "instruction": "The simulator requires exactly 5 signal units. After a setup check, the team repeats the reference. Which error remains?",
          "evidence": [
            {
              "label": "Expected reference",
              "value": "5 signal units"
            },
            {
              "label": "First check",
              "value": "7 signal units"
            },
            {
              "label": "Repeat after setup check",
              "value": "7 signal units"
            }
          ],
          "options": [
            "A repeated −2-unit offset on this reference",
            "Both checks exactly match the reference",
            "A repeated +2-unit offset on this reference"
          ],
          "solution": 2,
          "success": "Both readings are 2 units above the reference. This repeated +2 difference is flagged for review.",
          "hint": "Subtract expected from observed: 7 − 5."
        }
      },
      {
        "rank": 4,
        "title": "Laboratory Director",
        "learn": [
          {
            "title": "Plan the whole batch",
            "body": "An instrument schedule needs room for specimen groups and quality checks. Leaving out checks would make a batch plan incomplete."
          },
          {
            "title": "Count check capacity",
            "body": "A reference checks a known signal, while a blank helps reveal unwanted signal. This fictional schedule assigns explicit slot costs to both kinds of check."
          }
        ],
        "quiz": {
          "question": "Three reference groups require two instrument slots each. Total?",
          "options": [
            "3 slots",
            "5 slots",
            "6 slots"
          ],
          "answer": 2,
          "explanation": "3 groups × 2 slots per group = 6 slots."
        },
        "task": {
          "type": "allocation",
          "title": "Schedule the Laboratory Batch",
          "instruction": "Assign all 16 whole instrument slots. Include specimens, references, and blanks at their exact listed costs.",
          "total": 16,
          "requirements": [
            "Specimen groups: 4 × 2 slots",
            "Reference groups: 3 × 2 slots",
            "Blank groups: 2 × 1 slot"
          ],
          "fields": [
            {
              "id": "specimens",
              "label": "Specimen slots",
              "min": 0,
              "max": 16,
              "step": 1
            },
            {
              "id": "references",
              "label": "Reference slots",
              "min": 0,
              "max": 16,
              "step": 1
            },
            {
              "id": "blanks",
              "label": "Blank slots",
              "min": 0,
              "max": 16,
              "step": 1
            }
          ],
          "solution": {
            "specimens": 8,
            "references": 6,
            "blanks": 2
          },
          "success": "8 + 6 + 2 = 16 slots. The full batch includes both specimen work and quality checks.",
          "hint": "Multiply each group count by the slots it needs."
        }
      }
    ],
    "industry": "medicine"
  },
  {
    "id": "therapist",
    "name": "Physical Therapist",
    "description": "Physical therapists assess movement and help people work toward functional goals. Explore fictional joint-angle records, access measurements, and equipment plans.",
    "icon": "🦾",
    "archetype": "The Movement Coach",
    "skills": [
      {
        "name": "Joint-angle documentation",
        "definition": "Record a joint measurement in degrees with its case ID and joint name."
      },
      {
        "name": "Change over time",
        "definition": "Subtract an earlier comparable measurement from a later one."
      },
      {
        "name": "Access measurement",
        "definition": "Compare equipment dimensions with the space available."
      },
      {
        "name": "Equipment preparation",
        "definition": "Plan the exact equipment needed at assessment and demonstration stations."
      }
    ],
    "jobs": [
      {
        "rank": 1,
        "title": "Therapy Student",
        "learn": [
          {
            "title": "Measure an angle",
            "body": "A goniometer is an instrument used to measure joint angles. An angle record uses degrees and names the joint being measured."
          },
          {
            "title": "Document the details",
            "body": "A useful record links the angle to the correct person, joint, and time. This puzzle copies an existing fictional chart; it asks for no body movement."
          }
        ],
        "quiz": {
          "question": "Which chart entry is clearest?",
          "options": [
            "PT1: 40",
            "PT1, elbow: 40 degrees at 10:00",
            "A large movement"
          ],
          "answer": 1,
          "explanation": "The case ID, joint name, value, unit, and time make the observation clear."
        },
        "task": {
          "type": "sequence",
          "title": "Copy the Joint-Angle Record",
          "instruction": "Fictional chart: case PT1, elbow angle 40 degrees, time 10:00. Order the four steps to create its record.",
          "steps": [
            {
              "id": "read",
              "label": "Read the chart’s elbow angle: 40 degrees"
            },
            {
              "id": "identify",
              "label": "Match case PT1 and the elbow record"
            },
            {
              "id": "save",
              "label": "Save the completed record with time 10:00"
            },
            {
              "id": "enter",
              "label": "Enter 40 in the elbow field labelled degrees"
            }
          ],
          "solution": [
            "identify",
            "read",
            "enter",
            "save"
          ],
          "success": "PT1’s elbow record reads 40 degrees at 10:00. The angle is linked to its joint and observation time.",
          "hint": "Identify the chart first; save the complete entry last."
        }
      },
      {
        "rank": 2,
        "title": "Physical Therapist",
        "learn": [
          {
            "title": "Calculate a change",
            "body": "Subtract the earlier angle from the later angle to find the recorded change. A positive result means the recorded angle increased."
          },
          {
            "title": "Compare like with like",
            "body": "Keep the case, joint, units, and recording method the same when comparing visits. A numerical change describes the measurements; it does not by itself choose an exercise."
          }
        ],
        "quiz": {
          "question": "An earlier joint angle is 20 degrees and the later angle is 35. Recorded increase?",
          "options": [
            "55 degrees",
            "20 degrees",
            "15 degrees"
          ],
          "answer": 2,
          "explanation": "35 − 20 = 15 degrees."
        },
        "task": {
          "type": "calibrate",
          "title": "Calculate Chart Changes",
          "instruction": "Invented comparable records: joint A, 20 → 35 degrees; joint B, 30 → 42 degrees. Set each recorded increase.",
          "fields": [
            {
              "id": "jointA",
              "label": "Joint A increase: degrees",
              "min": 0,
              "max": 30,
              "step": 1
            },
            {
              "id": "jointB",
              "label": "Joint B increase: degrees",
              "min": 0,
              "max": 30,
              "step": 1
            }
          ],
          "solution": {
            "jointA": 15,
            "jointB": 12
          },
          "success": "Joint A increased by 35 − 20 = 15 degrees; joint B increased by 42 − 30 = 12 degrees.",
          "hint": "For each joint, subtract the earlier value from the later value."
        }
      },
      {
        "rank": 3,
        "title": "Senior Physical Therapist",
        "learn": [
          {
            "title": "Measure access",
            "body": "An access check compares equipment size with available space. Include the chair’s full width when comparing it with an opening."
          },
          {
            "title": "Describe the obstacle",
            "body": "A doorway narrower than the chair cannot admit that chair. State the measured mismatch clearly so the team knows which part of the model environment needs review."
          }
        ],
        "quiz": {
          "question": "A model chair is 64 cm wide. Which listed opening is wider?",
          "options": [
            "70 cm",
            "60 cm",
            "64 cm"
          ],
          "answer": 0,
          "explanation": "70 cm is greater than 64 cm; that comparison describes width only."
        },
        "task": {
          "type": "evidence",
          "title": "Check the Model Doorway",
          "instruction": "A training model chair stops at a doorway. Which obstacle is directly supported by the recorded measurements?",
          "evidence": [
            {
              "label": "Full chair width",
              "value": "64 cm"
            },
            {
              "label": "Doorway opening",
              "value": "60 cm"
            },
            {
              "label": "Wheel check",
              "value": "Wheels turn freely"
            }
          ],
          "options": [
            "The wheels cannot turn",
            "The doorway is narrower than the chair",
            "The chair is narrower than the doorway"
          ],
          "solution": 1,
          "success": "The chair is 64 cm wide but the opening is only 60 cm, a 4 cm mismatch.",
          "hint": "Compare the chair’s full width with the opening width."
        }
      },
      {
        "rank": 4,
        "title": "Rehabilitation Director",
        "learn": [
          {
            "title": "Prepare the stations",
            "body": "Rehabilitation teams prepare equipment for assessment, records, and demonstrations. A clear setup list tells each station what it needs before the session begins."
          },
          {
            "title": "Count each category",
            "body": "Multiply the station count by the items needed per station. Check each equipment category as well as the overall item total."
          }
        ],
        "quiz": {
          "question": "Two demonstration routes need three cones each. Total?",
          "options": [
            "5 cones",
            "6 cones",
            "3 cones"
          ],
          "answer": 1,
          "explanation": "2 routes × 3 cones per route = 6 cones."
        },
        "task": {
          "type": "allocation",
          "title": "Prepare the Training Space",
          "instruction": "Allocate all 16 whole equipment items. Meet each exact requirement for this fictional setup.",
          "total": 16,
          "requirements": [
            "Assessment tables: 3 × 2 measurement cards",
            "Record desks: 4 × 1 clipboard",
            "Demonstration routes: 2 × 3 cones"
          ],
          "fields": [
            {
              "id": "cards",
              "label": "Measurement cards",
              "min": 0,
              "max": 16,
              "step": 1
            },
            {
              "id": "clipboards",
              "label": "Clipboards",
              "min": 0,
              "max": 16,
              "step": 1
            },
            {
              "id": "cones",
              "label": "Cones",
              "min": 0,
              "max": 16,
              "step": 1
            }
          ],
          "solution": {
            "cards": 6,
            "clipboards": 4,
            "cones": 6
          },
          "success": "6 measurement cards + 4 clipboards + 6 cones = 16 items. Every station has its listed equipment.",
          "hint": "Multiply station count by items per station."
        }
      }
    ],
    "industry": "medicine"
  }
];
