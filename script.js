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
    questions:[
      {q:"Which term describes the number of breaths taken in one minute?",options:["Heart rate","Respiratory rate","Blood pressure"],answer:"Respiratory rate",why:"Correct! Respiratory rate is the number of breaths taken in one minute."}
    ]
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
    questions:[
      {q:"What does chronic generally mean in healthcare?",options:["Lasting over a long period","Starting suddenly","A measurement"],answer:"Lasting over a long period",why:"That's right. Chronic describes a condition that continues over a long period."}
    ]
  },
  wordparts:{
    title:"Medical terminology basics: how words are built",
    intro:"Medical terminology becomes easier when you learn to recognize the building blocks. A medical word may contain a prefix, a word root, a combining vowel, and a suffix. Each part contributes a clue to the complete meaning.",
    sections:[
      {title:"1. The word root: the central meaning",text:"The root is the core part of a medical word. It usually identifies a body part, organ, tissue, or system.",examples:[["cardi","heart"],["gastr","stomach"],["neur","nerve"],["nephr","kidney"],["dermat","skin"],["oste","bone"],["hepat","liver"],["pulmon","lung"]]},
      {title:"2. The prefix: a clue at the beginning",text:"A prefix is placed before the root. It can describe location, number, time, or amount. Not every medical word has a prefix.",examples:[["hyper-","high, excessive, or above normal"],["hypo-","low, below, or deficient"],["brady-","slow"],["tachy-","fast"],["peri-","around"],["sub-","under or below"]]},
      {title:"3. The suffix: a clue at the end",text:"A suffix is placed after the root or combining form. It often tells us about a condition, disease, procedure, or specialty.",examples:[["-itis","inflammation"],["-logy","study of"],["-algia","pain"],["-ectomy","surgical removal"],["-osis","condition or abnormal state"],["-emia","blood condition"]]},
      {title:"4. The combining vowel: the connector",text:"A combining vowel, most often o, joins a root to another word part when needed. It makes the term easier to pronounce. The root plus its combining vowel is called a combining form.",examples:[["cardi + o","cardi/o"],["gastr + o","gastr/o"],["neur + o","neur/o"],["nephr + o","nephr/o"]]},
      {title:"5. Put the clues together",text:"Read the word parts and combine their meanings. The order and spelling rules help the word flow naturally.",examples:[["gastr + -itis","gastritis = inflammation of the stomach"],["cardi/o + -logy","cardiology = study of the heart"],["neur/o + -logy","neurology = study of the nervous system"],["hyper- + tension","hypertension = high blood pressure"]]}
    ],
    questions:[
      {q:"In the word gastritis, what does the root gastr mean?",options:["Heart","Stomach","Nerve"],answer:"Stomach",why:"Correct! Gastr is the root meaning stomach."},
      {q:"What is a prefix?",options:["A word part at the beginning","A word part at the end","A vowel connecting word parts"],answer:"A word part at the beginning",why:"Exactly. A prefix comes before the root and adds a clue to the meaning."},
      {q:"What does the suffix -itis mean?",options:["Study of","Pain","Inflammation"],answer:"Inflammation",why:"Correct. The suffix -itis means inflammation."},
      {q:"What is the combining form of neur?",options:["neur/o","neuro-itis","-logy"],answer:"neur/o",why:"Yes. A combining form is a root plus its combining vowel: neur/o."},
      {q:"Why is the o dropped in gastr + -itis = gastritis?",options:["The suffix begins with a vowel","The root has no meaning","All combining vowels are always removed"],answer:"The suffix begins with a vowel",why:"Well done. The combining vowel is usually dropped before a suffix that begins with a vowel, such as -itis. It is usually kept before a consonant-starting suffix, as in cardi/o + -logy = cardiology."}
    ]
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

    if(lesson.sections){
      lesson.sections.forEach(section=>{
        const block=document.createElement("section");
        block.className="teaching-section";
        const heading=document.createElement("h3");
        heading.textContent=section.title;
        const paragraph=document.createElement("p");
        paragraph.textContent=section.text;
        block.append(heading,paragraph);
        const grid=document.createElement("div");
        grid.className="example-grid";
        section.examples.forEach(([term,meaning])=>{
          const example=document.createElement("div");
          example.className="example-chip";
          const termText=document.createElement("strong");
          termText.textContent=term;
          const meaningText=document.createElement("span");
          meaningText.textContent=meaning;
          example.append(termText,meaningText);
          grid.appendChild(example);
        });
        block.appendChild(grid);
        content.appendChild(block);
      });

      const lab=document.createElement("section");
      lab.className="word-lab";
      lab.setAttribute("aria-labelledby","word-lab-title");
      const labTag=document.createElement("p");
      labTag.className="lesson-tag";
      labTag.textContent="INTERACTIVE WORD PLAYGROUND";
      const labTitle=document.createElement("h3");
      labTitle.id="word-lab-title";
      labTitle.textContent="Play with the word parts";
      const labIntro=document.createElement("p");
      labIntro.textContent="Look at each medical term, find the word part that answers the clue, and see how the pieces create meaning.";
      const labWord=document.createElement("div");
      labWord.className="lab-word";
      const labPrompt=document.createElement("p");
      labPrompt.className="lab-prompt";
      const labChoices=document.createElement("div");
      labChoices.className="lab-choices";
      const labFeedback=document.createElement("p");
      labFeedback.className="lab-feedback";
      labFeedback.setAttribute("aria-live","polite");
      const labNext=document.createElement("button");
      labNext.type="button";
      labNext.className="next-question";
      labNext.textContent="Next word →";
      labNext.hidden=true;
      const activities=[
        {word:"hypoglycemia",parts:"hypo- + glyc + -emia",clue:"Which word part means sugar?",choices:["hypo-","glyc","-emia"],answer:"glyc",explain:"Exactly. glyc refers to sugar; hypo- means low, and -emia refers to a blood condition. Together, they describe a low blood glucose level."},
        {word:"neuralgia",parts:"neur + -algia",clue:"Which word part means pain?",choices:["neur","-algia","-logy"],answer:"-algia",explain:"Correct. neur refers to a nerve, and -algia means pain. Neuralgia means nerve pain."},
        {word:"nephrectomy",parts:"nephr + -ectomy",clue:"Which word part means kidney?",choices:["nephr","-ectomy","cardi"],answer:"nephr",explain:"That's right. nephr refers to the kidney, and -ectomy means surgical removal. Nephrectomy is the surgical removal of a kidney."}
      ];
      let labIndex=0;
      function showLabActivity(){
        const activity=activities[labIndex];
        labWord.textContent=activity.word;
        labPrompt.textContent=activity.clue;
        labFeedback.textContent="";
        labChoices.replaceChildren();
        labNext.hidden=true;
        activity.choices.forEach(choiceText=>{
          const choice=document.createElement("button");
          choice.type="button";
          choice.textContent=choiceText;
          choice.addEventListener("click",()=>{
            if(choiceText===activity.answer){
              labFeedback.textContent=activity.explain;
              labChoices.querySelectorAll("button").forEach(button=>button.disabled=true);
              labNext.textContent=labIndex===activities.length-1?"Start again ↻":"Next word →";
              labNext.hidden=false;
            }else{
              labFeedback.textContent="Not quite. Think about the clue, then try again.";
            }
          });
          labChoices.appendChild(choice);
        });
      }
      labNext.addEventListener("click",()=>{
        labIndex=(labIndex+1)%activities.length;
        showLabActivity();
      });
      lab.append(labTag,labTitle,labIntro,labWord,labPrompt,labChoices,labFeedback,labNext);
      content.appendChild(lab);


      // Listen, repeat, and use the terms in a sentence.
      const speaking=document.createElement("section");
      speaking.className="speaking-lab";
      speaking.setAttribute("aria-labelledby","speaking-title");
      const speakingTag=document.createElement("p");
      speakingTag.className="lesson-tag";
      speakingTag.textContent="PRONUNCIATION · LISTENING · SPEAKING";
      const speakingTitle=document.createElement("h3");
      speakingTitle.id="speaking-title";
      speakingTitle.textContent="Hear it. Say it. Use it.";
      const speakingIntro=document.createElement("p");
      speakingIntro.className="speaking-intro";
      speakingIntro.textContent="Choose Listen to hear the word spoken aloud by your browser. Then repeat it slowly, notice the stressed syllable, and practise the example sentence.";
      const soundStatus=document.createElement("p");
      soundStatus.className="sound-status";
      soundStatus.setAttribute("aria-live","polite");
      const pronunciationWords=[
        {word:"gastritis",parts:"gas · TRY · tis",stress:"Stress the middle syllable.",meaning:"Inflammation of the stomach.",sentence:"The report describes gastritis."},
        {word:"hypoglycemia",parts:"hy · poh · gly · SEE · mee · uh",stress:"Stress the fourth syllable: SEE.",meaning:"A blood glucose level that is lower than normal.",sentence:"The patient has hypoglycemia."},
        {word:"tachycardia",parts:"tak · ih · KAR · dee · uh",stress:"Stress the third syllable: KAR.",meaning:"A faster-than-normal heart rate.",sentence:"The monitor shows tachycardia."}
      ];
      pronunciationWords.forEach(item=>{
        const card=document.createElement("article");
        card.className="pronunciation-card";
        const word=document.createElement("h4");
        word.textContent=item.word;
        const syllables=document.createElement("p");
        syllables.className="syllable-guide";
        syllables.textContent=item.parts;
        const stress=document.createElement("p");
        stress.className="stress-guide";
        stress.textContent=item.stress;
        const meaning=document.createElement("p");
        meaning.className="pronunciation-meaning";
        meaning.textContent=item.meaning;
        const listen=document.createElement("button");
        listen.type="button";
        listen.className="listen-button";
        listen.textContent="▶ Listen";
        listen.setAttribute("aria-label","Listen to "+item.word);
        listen.addEventListener("click",()=>{
          if(!("speechSynthesis" in window) || !("SpeechSynthesisUtterance" in window)){
            soundStatus.textContent="Audio playback is not supported in this browser. You can still use the syllable guide to practise.";
            return;
          }
          window.speechSynthesis.cancel();
          const utterance=new SpeechSynthesisUtterance(item.word);
          utterance.lang="en-CA";
          utterance.rate=0.82;
          utterance.onstart=()=>{soundStatus.textContent="Playing "+item.word+"… Listen, then repeat it aloud.";};
          utterance.onend=()=>{soundStatus.textContent="Your turn: repeat "+item.word+" aloud.";};
          utterance.onerror=()=>{soundStatus.textContent="The browser could not play the audio. Check your device sound settings or try another browser.";};
          window.speechSynthesis.speak(utterance);
        });
        const sentence=document.createElement("p");
        sentence.className="practice-sentence";
        sentence.textContent="Try this sentence: “"+item.sentence+"”";
        const practicedLabel=document.createElement("label");
        practicedLabel.className="practised-check";
        const practiced=document.createElement("input");
        practiced.type="checkbox";
        const practicedText=document.createElement("span");
        practicedText.textContent="I listened and practised saying this word";
        practicedLabel.append(practiced,practicedText);
        card.append(word,syllables,stress,meaning,listen,sentence,practicedLabel);
        speaking.appendChild(card);
      });
      speaking.append(speakingTag,speakingTitle,speakingIntro);
      // Move the introduction before the cards for a clear reading order.
      speaking.insertBefore(speakingTag,speakingTitle);
      speaking.insertBefore(speakingTitle,speakingIntro);
      speaking.insertBefore(speakingIntro,speaking.firstChild);
      speaking.appendChild(soundStatus);
      content.appendChild(speaking);

      const useIt=document.createElement("section");
      useIt.className="communication-practice";
      const useTitle=document.createElement("h3");
      useTitle.textContent="Use medical words in clear English";
      const useText=document.createElement("p");
      useText.textContent="A medical term becomes useful when you can use it in a complete sentence. Read each example aloud and notice how the term fits naturally into the sentence.";
      const useExamples=document.createElement("ul");
      ["The patient has gastritis.","The patient reports neuralgia.","The monitor shows tachycardia."].forEach(line=>{
        const li=document.createElement("li");
        li.textContent=line;
        useExamples.appendChild(li);
      });
      useIt.append(useTitle,useText,useExamples);
      content.appendChild(useIt);

      const rule=document.createElement("aside");
      rule.className="word-rule";
      rule.innerHTML="<strong>Important spelling rule</strong><p>Keep the combining vowel before a suffix that begins with a consonant: cardi/o + -logy = cardiology. Usually drop it before a suffix that begins with a vowel: gastr + -itis = gastritis.</p>";
      content.appendChild(rule);
    }else{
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
    }

    const quiz=document.querySelector(".quiz");
    const questionArea=document.getElementById("quiz-question");
    const optionsArea=document.getElementById("quiz-options");
    const feedback=document.getElementById("quiz-feedback");
    const questions=lesson.questions || [{q:lesson.question,options:lesson.options,answer:lesson.answer,why:lesson.why}];
    let current=0;
    function showQuestion(){
      const item=questions[current];
      questionArea.textContent="Question "+(current+1)+" of "+questions.length+": "+item.q;
      feedback.textContent="";
      optionsArea.replaceChildren();
      item.options.forEach(option=>{
        const choice=document.createElement("button");
        choice.type="button";
        choice.textContent=option;
        choice.addEventListener("click",()=>{
          if(option===item.answer){
            feedback.textContent=item.why+(current<questions.length-1?" Next question is ready below.":" You have completed this practice set!");
            if(current<questions.length-1){
              const next=document.createElement("button");
              next.type="button";
              next.className="next-question";
              next.textContent="Next question →";
              next.addEventListener("click",()=>{current++;showQuestion();});
              optionsArea.replaceChildren(next);
            }
          }else{
            feedback.textContent="Not quite. Review the explanation above and try another answer.";
          }
        });
        optionsArea.appendChild(choice);
      });
    }
    showQuestion();
    panel.hidden=false;
    panel.scrollIntoView({behavior:"smooth",block:"start"});
  });
});
document.getElementById("close-lesson").addEventListener("click",()=>{panel.hidden=true;});
