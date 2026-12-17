const lessons={
  vitals:{
    title:"Vital signs",
    intro:"Vital signs are measurements that give healthcare professionals information about some of the body's basic functions.",
    terms:[
      ["Heart rate","The number of times the heart beats in one minute."],
      ["Blood pressure","The force of blood pushing against the walls of the arteries."],
      ["Respiratory rate","The number of breaths a person takes in one minute."],
      ["Temperature","A measurement of how warm or cool the body is."]
    ],
    question:"Which term describes the number of breaths taken in one minute?",
    options:["Heart rate","Respiratory rate","Blood pressure"],
    answer:"Respiratory rate",
    why:"Correct! Respiratory rate is the number of breaths taken in one minute."
  },
  symptoms:{
    title:"Symptoms & conditions",
    intro:"A symptom is something a person experiences or reports. A condition is a health problem or state.",
    terms:[
      ["Symptom","A change in health that a person experiences, such as nausea."],
      ["Diagnosis","The identification of a disease or condition."],
      ["Acute","Describes something that begins suddenly or lasts a relatively short time."],
      ["Chronic","Describes a condition that continues over a long period."]
    ],
    question:"What does chronic generally mean in healthcare?",
    options:["Lasting over a long period","Starting suddenly","A measurement"],
    answer:"Lasting over a long period",
    why:"That's right. Chronic describes a condition that continues over a long period."
  },
  wordparts:{
    title:"Medical terminology basics",
    intro:"Medical terms are often built from smaller word parts. Learn each part first, then combine them to understand a complete term.",
    terms:[
      ["Word root: cardi","The core word part that carries the main meaning. Cardi refers to the heart."],
      ["Prefix: hyper-","A word part placed at the beginning. Hyper- means high, excessive, or above normal."],
      ["Suffix: -itis","A word part placed at the end. -itis means inflammation."],
      ["Combining vowel: o","A vowel, often o, that helps connect a word root to another word part. Cardi/o is a combining form."],
      ["Build a word: cardi/o + -logy","Cardiology means the study of the heart. Cardi/o means heart and -logy means study of."]
    ],
    question:"What does the combining form cardi/o mean?",
    options:["Lung","Heart","Kidney"],
    answer:"Heart",
    why:"Correct! Cardi/o means heart. For example, cardiology is the study of the heart."
  }
};

const panel=document.getElementById("lesson-panel");
document.querySelectorAll("[data-lesson]").forEach(button=>{
  button.addEventListener("click",()=>{
    const lesson=lessons[button.dataset.lesson];
    document.getElementById("lesson-title").textContent=lesson.title;
    document.getElementById("lesson-intro").textContent=lesson.intro;
    const content=document.getElementById("lesson-content");
    content.replaceChildren();
    const list=document.createElement("div");
    list.className="term-list";
    lesson.terms.forEach(([term,definition])=>{
      const item=document.createElement("div");
      item.className="term";
      const heading=document.createElement("strong");
      heading.textContent=term;
      const detail=document.createElement("span");
      detail.textContent=definition;
      item.append(heading,detail);
      list.appendChild(item);
    });
    content.appendChild(list);
    document.getElementById("quiz-question").textContent=lesson.question;
    document.getElementById("quiz-feedback").textContent="";
    const options=document.getElementById("quiz-options");
    options.replaceChildren();
    lesson.options.forEach(option=>{
      const choice=document.createElement("button");
      choice.type="button";
      choice.textContent=option;
      choice.addEventListener("click",()=>{
        document.getElementById("quiz-feedback").textContent=
          option===lesson.answer?lesson.why:"Not quite. Review the terms above and try again.";
      });
      options.appendChild(choice);
    });
    panel.hidden=false;
    panel.scrollIntoView({behavior:"smooth",block:"start"});
  });
});
document.getElementById("close-lesson").addEventListener("click",()=>{panel.hidden=true;});
