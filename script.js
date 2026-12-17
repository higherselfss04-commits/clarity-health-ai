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
    title:"Medical terminology basics: learn one word at a time",
    intro:"Work through each word at your own pace. Study the word parts, listen to the pronunciation, and practise using it. Confirm when you are ready to continue.",
    words:[
      {word:"gastritis",say:"gas · TRY · tis",stress:"Stress the middle syllable: TRY.",meaning:"Inflammation of the stomach.",parts:[["gastr","word root — stomach"],["-itis","suffix — inflammation"]],build:"gastr + -itis → gastritis",note:"The suffix -itis begins with a vowel, so the combining vowel o is not used here.",sentence:"The report describes gastritis.",check:{q:"What does the suffix -itis mean?",options:["Inflammation","Pain","Study of"],answer:"Inflammation",why:"Correct. The suffix -itis means inflammation."}},
      {word:"cardiology",say:"kar · dee · OL · uh · jee",stress:"The strongest stress is on OL.",meaning:"The study of the heart.",parts:[["cardi/o","combining form — heart"],["-logy","suffix — study of"]],build:"cardi/o + -logy → cardiology",note:"The suffix -logy begins with a consonant, so the combining vowel o is retained.",sentence:"She is studying cardiology.",check:{q:"What does -logy mean?",options:["Study of","Inflammation","Surgical removal"],answer:"Study of",why:"Right. The suffix -logy means study of."}},
      {word:"neuralgia",say:"noor · AL · juh",stress:"Stress the middle syllable: AL.",meaning:"Pain that occurs along the course of a nerve.",parts:[["neur","word root — nerve"],["-algia","suffix — pain"]],build:"neur + -algia → neuralgia",note:"The suffix -algia tells us that the term relates to pain.",sentence:"The patient reports neuralgia.",check:{q:"What does -algia mean?",options:["Pain","Slow","Blood condition"],answer:"Pain",why:"Correct. The suffix -algia means pain."}},
      {word:"hypoglycemia",say:"hy · poh · gly · SEE · mee · uh",stress:"Stress the syllable SEE.",meaning:"A blood glucose level that is lower than normal.",parts:[["hypo-","prefix — low or below"],["glyc","word root — sugar"],["-emia","suffix — blood condition"]],build:"hypo- + glyc + -emia → hypoglycemia",note:"The prefix changes the meaning by telling us the level is low.",sentence:"The care team is monitoring the patient's blood glucose.",check:{q:"What does hypo- mean?",options:["High","Low","Fast"],answer:"Low",why:"Correct. The prefix hypo- means low or below."}},
      {word:"bradycardia",say:"bray · dih · KAR · dee · uh",stress:"Stress the syllable KAR.",meaning:"A slower-than-normal heart rate.",parts:[["brady-","prefix — slow"],["cardi","word root — heart"],["-ia","suffix — condition"]],build:"brady- + cardi + -ia → bradycardia",note:"A prefix can describe the speed or state associated with the root.",sentence:"The monitor shows bradycardia.",check:{q:"What does brady- mean?",options:["Fast","Slow","Pain"],answer:"Slow",why:"Exactly. Brady- means slow."}},
      {word:"tachycardia",say:"tak · ih · KAR · dee · uh",stress:"Stress the syllable KAR.",meaning:"A faster-than-normal heart rate.",parts:[["tachy-","prefix — fast"],["cardi","word root — heart"],["-ia","suffix — condition"]],build:"tachy- + cardi + -ia → tachycardia",note:"Compare brady- (slow) with tachy- (fast). The prefix changes the meaning.",sentence:"The monitor shows tachycardia.",check:{q:"What does tachy- mean?",options:["Slow","Low","Fast"],answer:"Fast",why:"Correct. Tachy- means fast."}},
      {word:"nephrology",say:"neh · FROL · uh · jee",stress:"Stress the syllable FROL.",meaning:"The medical specialty concerned with the kidneys.",parts:[["nephr/o","combining form — kidney"],["-logy","suffix — study of"]],build:"nephr/o + -logy → nephrology",note:"The combining vowel o is retained before the consonant l in -logy.",sentence:"Nephrology focuses on kidney health.",check:{q:"What does nephr/o refer to?",options:["Kidney","Skin","Stomach"],answer:"Kidney",why:"Correct. Nephr/o is the combining form meaning kidney."}},
      {word:"dermatitis",say:"dur · muh · TY · tis",stress:"Stress the third syllable: TY.",meaning:"Inflammation of the skin.",parts:[["dermat","word root — skin"],["-itis","suffix — inflammation"]],build:"dermat + -itis → dermatitis",note:"The root dermat refers to skin; -itis means inflammation.",sentence:"The clinician documented dermatitis.",check:{q:"Which body part does dermat refer to?",options:["Skin","Kidney","Liver"],answer:"Skin",why:"Correct. Dermat is the word root meaning skin."}},
      {word:"hepatitis",say:"hep · uh · TY · tis",stress:"Stress the third syllable: TY.",meaning:"Inflammation of the liver.",parts:[["hepat","word root — liver"],["-itis","suffix — inflammation"]],build:"hepat + -itis → hepatitis",note:"The root hepat refers to the liver; -itis means inflammation.",sentence:"The term hepatitis describes inflammation of the liver.",check:{q:"What does hepat mean?",options:["Heart","Liver","Nerve"],answer:"Liver",why:"That's right. Hepat is the word root meaning liver."}},
      {word:"nephrectomy",say:"neh · FREK · tuh · mee",stress:"Stress the syllable FREK.",meaning:"Surgical removal of a kidney.",parts:[["nephr","word root — kidney"],["-ectomy","suffix — surgical removal"]],build:"nephr + -ectomy → nephrectomy",note:"The suffix -ectomy names a surgical removal procedure.",sentence:"The term nephrectomy refers to surgical removal of a kidney.",check:{q:"What does -ectomy mean?",options:["Inflammation","Surgical removal","Study of"],answer:"Surgical removal",why:"Correct. The suffix -ectomy means surgical removal."}}
    ],
    questions:[
      {q:"In gastritis, what does the root gastr mean?",options:["Heart","Stomach","Nerve"],answer:"Stomach",why:"Correct. Gastr is the root meaning stomach."},
      {q:"Which prefix means fast?",options:["brady-","hypo-","tachy-"],answer:"tachy-",why:"Exactly. Tachy- means fast; brady- means slow."},
      {q:"What does the suffix -ectomy mean?",options:["Pain","Surgical removal","Study of"],answer:"Surgical removal",why:"Correct. -ectomy means surgical removal."},
      {q:"When is the combining vowel o usually retained?",options:["Before a consonant-starting suffix","Before every vowel","It is never retained"],answer:"Before a consonant-starting suffix",why:"Right. It is usually retained before a consonant-starting suffix, as in cardi/o + -logy."},
      {q:"What does hypoglycemia describe?",options:["High blood pressure","Low blood glucose","Nerve pain"],answer:"Low blood glucose",why:"Well done. hypo- means low, glyc refers to sugar, and -emia refers to a blood condition."}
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
    const quiz=document.querySelector(".quiz");
    const questionArea=document.getElementById("quiz-question");
    const optionsArea=document.getElementById("quiz-options");
    const feedback=document.getElementById("quiz-feedback");

    if(lesson.words){
      let current=0;
      const journey=document.createElement("section");
      journey.className="word-journey";
      const progressLine=document.createElement("div");
      progressLine.className="journey-progress";
      const progressText=document.createElement("p");
      progressText.className="journey-progress-text";
      const progressTrack=document.createElement("div");
      progressTrack.className="journey-progress-track";
      const progressFill=document.createElement("span");
      progressTrack.appendChild(progressFill);
      const wordCard=document.createElement("article");
      wordCard.className="journey-word-card";
      journey.append(progressText,progressTrack,wordCard);
      content.appendChild(journey);

      function showWord(){
        const item=lesson.words[current];
        progressText.textContent="WORD "+(current+1)+" OF "+lesson.words.length;
        progressFill.style.width=((current+1)/lesson.words.length*100)+"%";
        wordCard.replaceChildren();

        const heading=document.createElement("p");
        heading.className="lesson-tag";
        heading.textContent="LEARN THIS WORD";
        const word=document.createElement("h3");
        word.className="journey-word";
        word.textContent=item.word;
        const meaning=document.createElement("p");
        meaning.className="journey-meaning";
        meaning.textContent=item.meaning;

        const visual=document.createElement("div");
        visual.className="word-visual";
        const visualMarkup={
          gastritis:{label:"Stomach illustration",caption:"The stomach — the body part named by the root gastr.",svg:'<svg viewBox="0 0 240 150" role="img" aria-label="Simple illustration of the stomach"><defs><filter id="handdrawn" x="-5%" y="-5%" width="110%" height="110%"><feTurbulence type="fractalNoise" baseFrequency="0.035" numOctaves="2" seed="8" result="texture"/><feDisplacementMap in="SourceGraphic" in2="texture" scale="1.15" xChannelSelector="R" yChannelSelector="G"/></filter></defs><g filter="url(#handdrawn)"><path d="M104 18 C100 38 105 48 90 59 C71 73 63 91 74 111 C87 134 132 135 154 115 C176 95 163 74 144 68 C127 62 126 45 128 25" fill="#f6b7a6" stroke="#b85d58" stroke-width="5" stroke-linecap="round"/><path d="M105 19 C104 8 116 8 124 15" fill="none" stroke="#b85d58" stroke-width="5" stroke-linecap="round"/><path d="M151 111 C174 117 188 105 194 91" fill="none" stroke="#d68a72" stroke-width="8" stroke-linecap="round"/><path d="M88 91 C102 80 123 83 137 95" fill="none" stroke="#f9d3c8" stroke-width="5" stroke-linecap="round"/></g></svg>'},
          cardiology:{label:"Heart illustration",caption:"The heart — the body organ named by cardi/o.",svg:'<svg viewBox="0 0 240 150" role="img" aria-label="Simple illustration of a heart"><defs><filter id="handdrawn" x="-5%" y="-5%" width="110%" height="110%"><feTurbulence type="fractalNoise" baseFrequency="0.035" numOctaves="2" seed="8" result="texture"/><feDisplacementMap in="SourceGraphic" in2="texture" scale="1.15" xChannelSelector="R" yChannelSelector="G"/></filter></defs><g filter="url(#handdrawn)"><path d="M120 126 C101 109 53 78 61 47 C68 19 103 20 120 48 C137 20 172 19 179 47 C187 78 139 109 120 126Z" fill="#e87979" stroke="#a94355" stroke-width="4"/><path d="M120 46 C112 30 112 18 119 9 M132 47 C145 28 150 18 148 8" fill="none" stroke="#2867b2" stroke-width="9" stroke-linecap="round"/><path d="M82 70 L101 70 L111 54 L126 91 L139 70 L158 70" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/></g></svg>'},
          neuralgia:{label:"Nerve illustration",caption:"A nerve — the body structure named by neur.",svg:'<svg viewBox="0 0 240 150" role="img" aria-label="Illustration of a branching nerve"><defs><filter id="handdrawn" x="-5%" y="-5%" width="110%" height="110%"><feTurbulence type="fractalNoise" baseFrequency="0.035" numOctaves="2" seed="8" result="texture"/><feDisplacementMap in="SourceGraphic" in2="texture" scale="1.15" xChannelSelector="R" yChannelSelector="G"/></filter></defs><g filter="url(#handdrawn)"><path d="M120 136 C116 111 126 96 119 78 C112 59 120 39 119 15 M119 79 C93 65 76 48 61 24 M119 79 C145 65 162 47 180 22 M118 105 C95 104 76 116 58 135 M122 105 C145 105 166 118 184 136" fill="none" stroke="#e2a64a" stroke-width="12" stroke-linecap="round"/><path d="M120 136 C116 111 126 96 119 78 C112 59 120 39 119 15 M119 79 C93 65 76 48 61 24 M119 79 C145 65 162 47 180 22" fill="none" stroke="#fff0c9" stroke-width="3" stroke-linecap="round"/></g></svg>'},
          hypoglycemia:{label:"Blood glucose concept",caption:"The glucose meter represents the blood sugar level described by the word.",svg:'<svg viewBox="0 0 240 150" role="img" aria-label="Glucose meter showing a low reading"><defs><filter id="handdrawn" x="-5%" y="-5%" width="110%" height="110%"><feTurbulence type="fractalNoise" baseFrequency="0.035" numOctaves="2" seed="8" result="texture"/><feDisplacementMap in="SourceGraphic" in2="texture" scale="1.15" xChannelSelector="R" yChannelSelector="G"/></filter></defs><g filter="url(#handdrawn)"><rect x="76" y="12" width="88" height="126" rx="15" fill="#dbeafe" stroke="#2867b2" stroke-width="4"/><rect x="88" y="29" width="64" height="48" rx="6" fill="#fff" stroke="#8baed8" stroke-width="2"/><text x="120" y="59" text-anchor="middle" font-size="22" font-weight="bold" fill="#2867b2">LOW</text><path d="M120 91 L120 113 M109 102 L120 113 L131 102" fill="none" stroke="#2867b2" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/><circle cx="120" cy="126" r="4" fill="#2867b2"/></g></svg>'},
          bradycardia:{label:"Slow heart rhythm illustration",caption:"A widely spaced pulse pattern represents a slower heart rate.",svg:'<svg viewBox="0 0 240 150" role="img" aria-label="Slow pulse rhythm illustration"><defs><filter id="handdrawn" x="-5%" y="-5%" width="110%" height="110%"><feTurbulence type="fractalNoise" baseFrequency="0.035" numOctaves="2" seed="8" result="texture"/><feDisplacementMap in="SourceGraphic" in2="texture" scale="1.15" xChannelSelector="R" yChannelSelector="G"/></filter></defs><g filter="url(#handdrawn)"><path d="M15 82 H56 L70 65 L84 99 L99 82 H225" fill="none" stroke="#2867b2" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/><path d="M15 116 H225" stroke="#c7d8ed" stroke-width="2" stroke-dasharray="5 6"/><text x="120" y="34" text-anchor="middle" font-size="15" font-weight="bold" fill="#18365b">SLOWER RATE</text></g></svg>'},
          tachycardia:{label:"Fast heart rhythm illustration",caption:"Closely spaced pulse peaks represent a faster heart rate.",svg:'<svg viewBox="0 0 240 150" role="img" aria-label="Fast pulse rhythm illustration"><defs><filter id="handdrawn" x="-5%" y="-5%" width="110%" height="110%"><feTurbulence type="fractalNoise" baseFrequency="0.035" numOctaves="2" seed="8" result="texture"/><feDisplacementMap in="SourceGraphic" in2="texture" scale="1.15" xChannelSelector="R" yChannelSelector="G"/></filter></defs><g filter="url(#handdrawn)"><path d="M12 82 H31 L41 65 L51 99 L61 82 H79 L89 65 L99 99 L109 82 H127 L137 65 L147 99 L157 82 H175 L185 65 L195 99 L205 82 H228" fill="none" stroke="#2867b2" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/><path d="M15 116 H225" stroke="#c7d8ed" stroke-width="2" stroke-dasharray="5 6"/><text x="120" y="34" text-anchor="middle" font-size="15" font-weight="bold" fill="#18365b">FASTER RATE</text></g></svg>'},
          nephrology:{label:"Kidney illustration",caption:"The kidneys — the organs named by the combining form nephr/o.",svg:'<svg viewBox="0 0 240 150" role="img" aria-label="Pair of kidney illustrations"><defs><filter id="handdrawn" x="-5%" y="-5%" width="110%" height="110%"><feTurbulence type="fractalNoise" baseFrequency="0.035" numOctaves="2" seed="8" result="texture"/><feDisplacementMap in="SourceGraphic" in2="texture" scale="1.15" xChannelSelector="R" yChannelSelector="G"/></filter></defs><g filter="url(#handdrawn)"><path d="M92 25 C55 12 39 48 49 83 C57 111 84 119 99 94 C109 77 94 68 91 57 C88 45 105 35 92 25Z" fill="#bd6472" stroke="#8f3f55" stroke-width="4"/><path d="M148 25 C185 12 201 48 191 83 C183 111 156 119 141 94 C131 77 146 68 149 57 C152 45 135 35 148 25Z" fill="#bd6472" stroke="#8f3f55" stroke-width="4"/><path d="M96 88 C107 103 111 118 111 139 M144 88 C133 103 129 118 129 139" fill="none" stroke="#e2b45b" stroke-width="5" stroke-linecap="round"/><path d="M120 16 V135" stroke="#c7d8ed" stroke-width="2" stroke-dasharray="4 5"/></g></svg>'},
          nephrectomy:{label:"Kidney procedure concept",caption:"A kidney with a highlighted outline introduces the organ named in nephrectomy.",svg:'<svg viewBox="0 0 240 150" role="img" aria-label="Kidney illustration highlighting one kidney"><defs><filter id="handdrawn" x="-5%" y="-5%" width="110%" height="110%"><feTurbulence type="fractalNoise" baseFrequency="0.035" numOctaves="2" seed="8" result="texture"/><feDisplacementMap in="SourceGraphic" in2="texture" scale="1.15" xChannelSelector="R" yChannelSelector="G"/></filter></defs><g filter="url(#handdrawn)"><path d="M91 22 C54 10 37 49 49 84 C58 111 84 119 99 94 C109 77 94 68 91 57 C88 45 104 34 91 22Z" fill="#bd6472" stroke="#8f3f55" stroke-width="4"/><path d="M149 22 C186 10 203 49 191 84 C182 111 156 119 141 94 C131 77 146 68 149 57 C152 45 136 34 149 22Z" fill="#f4dadd" stroke="#2867b2" stroke-width="4" stroke-dasharray="5 4"/><path d="M120 15 V134" stroke="#c7d8ed" stroke-width="2" stroke-dasharray="4 5"/><path d="M169 121 L194 138" stroke="#2867b2" stroke-width="3" stroke-linecap="round"/><circle cx="169" cy="121" r="4" fill="#2867b2"/></g></svg>'},
          dermatitis:{label:"Skin layers illustration",caption:"A simplified cross-section shows the skin, the body tissue named by dermat.",svg:'<svg viewBox="0 0 240 150" role="img" aria-label="Simplified cross-section of skin layers"><defs><filter id="handdrawn" x="-5%" y="-5%" width="110%" height="110%"><feTurbulence type="fractalNoise" baseFrequency="0.035" numOctaves="2" seed="8" result="texture"/><feDisplacementMap in="SourceGraphic" in2="texture" scale="1.15" xChannelSelector="R" yChannelSelector="G"/></filter></defs><g filter="url(#handdrawn)"><rect x="25" y="35" width="190" height="25" rx="7" fill="#e9a58d"/><rect x="25" y="60" width="190" height="48" rx="5" fill="#f3c6a8"/><rect x="25" y="108" width="190" height="22" rx="5" fill="#f4df9d"/><path d="M35 35 Q48 20 61 35 T87 35 T113 35 T139 35 T165 35 T191 35 T215 35" fill="none" stroke="#b85d58" stroke-width="4"/><path d="M75 67 C65 81 65 92 75 101 M120 67 C110 81 110 92 120 101 M165 67 C155 81 155 92 165 101" fill="none" stroke="#d68a72" stroke-width="4" stroke-linecap="round"/></g></svg>'},
          hepatitis:{label:"Liver illustration",caption:"The liver — the organ named by the word root hepat.",svg:'<svg viewBox="0 0 240 150" role="img" aria-label="Simple illustration of the liver"><defs><filter id="handdrawn" x="-5%" y="-5%" width="110%" height="110%"><feTurbulence type="fractalNoise" baseFrequency="0.035" numOctaves="2" seed="8" result="texture"/><feDisplacementMap in="SourceGraphic" in2="texture" scale="1.15" xChannelSelector="R" yChannelSelector="G"/></filter></defs><g filter="url(#handdrawn)"><path d="M35 61 C54 31 102 25 143 39 C169 48 188 45 207 57 C214 63 207 89 189 101 C164 117 124 108 99 116 C71 124 44 107 34 89 C28 78 29 69 35 61Z" fill="#a94e4e" stroke="#793b43" stroke-width="4"/><path d="M124 42 C119 66 120 91 128 108" fill="none" stroke="#d9877e" stroke-width="4"/><path d="M140 73 C160 69 177 71 194 80" fill="none" stroke="#d9877e" stroke-width="3"/></g></svg>'}
        };
        const visualData=visualMarkup[item.word];
        if(visualData){
          const visualTitle=document.createElement("p");
          visualTitle.className="word-visual-label";
          visualTitle.textContent=visualData.label;
          const visualImage=document.createElement("div");
          visualImage.className="word-visual-image";
          visualImage.innerHTML=visualData.svg;
          const visualCaption=document.createElement("p");
          visualCaption.className="word-visual-caption";
          visualCaption.textContent=visualData.caption;
          visual.append(visualTitle,visualImage,visualCaption);
        }
        const buildTitle=document.createElement("h4");
        buildTitle.textContent="Break the word into clues";
        const parts=document.createElement("div");
        parts.className="journey-parts";
        item.parts.forEach(([part,definition])=>{
          const chip=document.createElement("div");
          chip.className="journey-part";
          const term=document.createElement("strong");
          term.textContent=part;
          const detail=document.createElement("span");
          detail.textContent=definition;
          chip.append(term,detail);
          parts.appendChild(chip);
        });
        const build=document.createElement("p");
        build.className="journey-build";
        build.textContent=item.build;
        const note=document.createElement("p");
        note.className="journey-note";
        note.textContent=item.note;
        const pronunciation=document.createElement("section");
        pronunciation.className="journey-pronunciation";
        const pronunciationTitle=document.createElement("h4");
        pronunciationTitle.textContent="Listen and practise";
        const syllables=document.createElement("p");
        syllables.className="journey-syllables";
        syllables.textContent=item.say;
        const stress=document.createElement("p");
        stress.textContent=item.stress;
        const listen=document.createElement("button");
        listen.type="button";
        listen.className="listen-button";
        listen.textContent="▶ Listen to pronunciation";
        const soundStatus=document.createElement("p");
        soundStatus.className="sound-status";
        listen.addEventListener("click",()=>{
          if(!("speechSynthesis" in window) || !("SpeechSynthesisUtterance" in window)){
            soundStatus.textContent="Audio is not supported in this browser. Use the syllable guide to practise.";
            return;
          }
          window.speechSynthesis.cancel();
          const utterance=new SpeechSynthesisUtterance(item.word);
          utterance.lang="en-CA";
          utterance.rate=0.82;
          utterance.onstart=()=>{soundStatus.textContent="Listen carefully, then repeat the word aloud.";};
          utterance.onend=()=>{soundStatus.textContent="Your turn: say "+item.word+" aloud.";};
          utterance.onerror=()=>{soundStatus.textContent="Audio could not play. Check your device sound or try another browser.";};
          window.speechSynthesis.speak(utterance);
        });
        pronunciation.append(pronunciationTitle,syllables,stress,listen,soundStatus);
        const sentence=document.createElement("div");
        sentence.className="journey-sentence";
        const sentenceTitle=document.createElement("h4");
        sentenceTitle.textContent="Use it in a sentence";
        const sentenceText=document.createElement("p");
        sentenceText.textContent="“"+item.sentence+"”";
        sentence.append(sentenceTitle,sentenceText);

        const checkpoint=document.createElement("section");
        checkpoint.className="journey-checkpoint";
        const checkpointTitle=document.createElement("h4");
        checkpointTitle.textContent="Check your understanding";
        const checkpointQuestion=document.createElement("p");
        checkpointQuestion.className="checkpoint-question";
        checkpointQuestion.textContent=item.check.q;
        const checkpointChoices=document.createElement("div");
        checkpointChoices.className="checkpoint-choices";
        const checkpointFeedback=document.createElement("p");
        checkpointFeedback.className="checkpoint-feedback";
        let checkpointPassed=false;
        item.check.options.forEach(option=>{
          const answer=document.createElement("button");
          answer.type="button";
          answer.textContent=option;
          answer.addEventListener("click",()=>{
            if(option===item.check.answer){
              checkpointPassed=true;
              checkpointFeedback.textContent=item.check.why;
              checkpointChoices.querySelectorAll("button").forEach(button=>button.disabled=true);
              updateNextState();
            }else{
              checkpointFeedback.textContent="Not quite. Revisit the word parts and try again.";
            }
          });
          checkpointChoices.appendChild(answer);
        });
        checkpoint.append(checkpointTitle,checkpointQuestion,checkpointChoices,checkpointFeedback);

        const practice=document.createElement("label");
        practice.className="journey-check";
        const check=document.createElement("input");
        check.type="checkbox";
        const checkText=document.createElement("span");
        checkText.textContent="I understand this word and have practised saying it.";
        practice.append(check,checkText);
        const controls=document.createElement("div");
        controls.className="journey-controls";
        const previous=document.createElement("button");
        previous.type="button";
        previous.className="journey-previous";
        previous.textContent="← Previous";
        previous.disabled=current===0;
        previous.addEventListener("click",()=>{current--;showWord();});
        const next=document.createElement("button");
        next.type="button";
        next.className="journey-next";
        next.textContent=current===lesson.words.length-1?"Finish lesson →":"Next word →";
        next.disabled=true;
        function updateNextState(){next.disabled=!(check.checked && checkpointPassed);}
        check.addEventListener("change",updateNextState);
        next.addEventListener("click",()=>{
          if(!check.checked)return;
          if(current<lesson.words.length-1){current++;showWord();}
          else{showCompletion();}
        });
        controls.append(previous,next);
        wordCard.append(heading,word,meaning,visual,buildTitle,parts,build,note,pronunciation,sentence,checkpoint,practice,controls);
      }

      function showCompletion(){
        journey.replaceChildren();
        const done=document.createElement("div");
        done.className="journey-complete";
        const title=document.createElement("h3");
        title.textContent="You've completed the word journey!";
        const message=document.createElement("p");
        message.textContent="You have worked through "+lesson.words.length+" medical words, explored their parts, and practised pronunciation and usage. Now try the knowledge check.";
        const restart=document.createElement("button");
        restart.type="button";
        restart.className="journey-previous";
        restart.textContent="Review the first word";
        restart.addEventListener("click",()=>{current=0;showWord();});
        done.append(title,message,restart);
        journey.appendChild(done);
        quiz.hidden=false;
        showQuestion();
        quiz.scrollIntoView({behavior:"smooth",block:"start"});
      }

      const questions=lesson.questions;
      let questionIndex=0;
      function showQuestion(){
        const item=questions[questionIndex];
        questionArea.textContent="Question "+(questionIndex+1)+" of "+questions.length+": "+item.q;
        feedback.textContent="";
        optionsArea.replaceChildren();
        item.options.forEach(option=>{
          const choice=document.createElement("button");
          choice.type="button";
          choice.textContent=option;
          choice.addEventListener("click",()=>{
            if(option===item.answer){
              feedback.textContent=item.why;
              if(questionIndex<questions.length-1){
                const next=document.createElement("button");
                next.type="button";
                next.className="next-question";
                next.textContent="Next question →";
                next.addEventListener("click",()=>{questionIndex++;showQuestion();});
                optionsArea.replaceChildren(next);
              }else{
                feedback.textContent+=" You have completed the knowledge check!";
              }
            }else{
              feedback.textContent="Not quite. Review the word clues and try again.";
            }
          });
          optionsArea.appendChild(choice);
        });
      }
      quiz.hidden=true;
      showWord();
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
      quiz.hidden=false;
      const questions=lesson.questions;
      let questionIndex=0;
      function showSimpleQuestion(){
        const item=questions[questionIndex];
        questionArea.textContent="Question "+(questionIndex+1)+" of "+questions.length+": "+item.q;
        feedback.textContent="";
        optionsArea.replaceChildren();
        item.options.forEach(option=>{
          const choice=document.createElement("button");
          choice.type="button";
          choice.textContent=option;
          choice.addEventListener("click",()=>{
            if(option===item.answer){
              feedback.textContent=item.why;
              if(questionIndex<questions.length-1){
                const next=document.createElement("button");
                next.type="button";
                next.className="next-question";
                next.textContent="Next question →";
                next.addEventListener("click",()=>{questionIndex++;showSimpleQuestion();});
                optionsArea.replaceChildren(next);
              }
            }else{feedback.textContent="Not quite. Review the explanation and try again.";}
          });
          optionsArea.appendChild(choice);
        });
      }
      showSimpleQuestion();
    }
    panel.hidden=false;
    panel.scrollIntoView({behavior:"smooth",block:"start"});
  });
});
document.getElementById("close-lesson").addEventListener("click",()=>{panel.hidden=true;});
