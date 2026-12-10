import {hospitalRoles,tasksFor} from './hospital-data.js?v=18';
import {hospitalSave} from './hospital-state.js?v=18';
import {roleById} from './curriculum.js?v=18';
import {jobState} from './learning-state.js?v=18';

export const rafflesCareersUrl='https://www.rafflesmedicalgroup.com/careers-at-raffles/';
export const hospitalCareerPaths={
  "nurse": {
    "subjects": [
      {
        "name": "Science",
        "reason": "Discover how our bodies work."
      },
      {
        "name": "Maths",
        "reason": "Read measurements and spot changes in a chart."
      },
      {
        "name": "English",
        "reason": "Listen carefully and explain care clearly."
      }
    ],
    "later": "Explore a nursing diploma or degree, with supervised practice caring for patients. Biology and other sciences can help you learn more about the body.",
    "sourceLabel": "Explore NYP Nursing",
    "sourceUrl": "https://www.nyp.edu.sg/student/study/schools/health-social-sciences/diploma-nursing"
  },
  "doctor": {
    "subjects": [
      {
        "name": "Science",
        "reason": "Investigate how the body works and use clues."
      },
      {
        "name": "Maths",
        "reason": "Make sense of measurements and results."
      },
      {
        "name": "English",
        "reason": "Ask helpful questions and listen to patients."
      }
    ],
    "later": "As you grow, explore Chemistry and Biology or Physics. Doctors study for a medical degree and continue with supervised clinical training.",
    "sourceLabel": "Explore NUS Medicine",
    "sourceUrl": "https://medicine.nus.edu.sg/prospective-students/nus-medicine-pre-requisites/"
  },
  "surgeon": {
    "subjects": [
      {
        "name": "Science",
        "reason": "Learn about organs and how the body fits together."
      },
      {
        "name": "Maths",
        "reason": "Practise careful measurements and problem-solving."
      },
      {
        "name": "English",
        "reason": "Give clear explanations and work with a team."
      }
    ],
    "later": "Start by training as a doctor, then continue into specialist surgical training. Chemistry and Biology or Physics are useful subjects to explore as you grow.",
    "sourceLabel": "Explore specialist doctor training",
    "sourceUrl": "https://sab.healthprofessionals.gov.sg/specialist-training/general-information-on-training-programmes/"
  },
  "lab": {
    "subjects": [
      {
        "name": "Science",
        "reason": "Observe tiny details and explore how tests work."
      },
      {
        "name": "Maths",
        "reason": "Measure carefully and compare results."
      },
      {
        "name": "English",
        "reason": "Follow instructions and record what you find."
      }
    ],
    "later": "Explore biomedical science and medical laboratory training. Biology, Chemistry and Maths help you prepare for studying samples and carrying out tests.",
    "sourceLabel": "Explore SP Biomedical Science",
    "sourceUrl": "https://www.sp.edu.sg/courses/schools/cls/biomedical-science"
  },
  "therapist": {
    "subjects": [
      {
        "name": "Science",
        "reason": "Discover how muscles, bones and movement work."
      },
      {
        "name": "PE",
        "reason": "Notice balance, coordination and movement."
      },
      {
        "name": "English",
        "reason": "Explain activities and encourage others."
      },
      {
        "name": "Maths",
        "reason": "Track movement and progress."
      }
    ],
    "later": "Explore a physiotherapy degree with clinical placements. Biology, Physics and other sciences or Maths can support your later studies.",
    "sourceLabel": "Explore SIT Physiotherapy",
    "sourceUrl": "https://www.singaporetech.edu.sg/undergraduate-programmes/physiotherapy"
  },
  "pharmacy": {
    "subjects": [
      {
        "name": "Science",
        "reason": "Explore materials and how medicines work."
      },
      {
        "name": "Maths",
        "reason": "Practise accurate counting and measurements."
      },
      {
        "name": "English",
        "reason": "Read information and explain it clearly."
      }
    ],
    "later": "Explore a Pharmacy degree, practical training and professional registration. Chemistry is especially important, alongside Biology, Physics or Maths.",
    "sourceLabel": "Explore NUS Pharmacy",
    "sourceUrl": "https://pharmacy.nus.edu.sg/study/undergraduate/bachelor-of-pharmacy/"
  }
};

export function unlockedHospitalCareers(){return hospitalRoles.filter(r=>{const studyRole=roleById(r.id);return tasksFor(r.id).some(t=>hospitalSave.done.includes(t.id))||!!studyRole?.jobs.some((_,i)=>jobState(studyRole,i).done);});}
