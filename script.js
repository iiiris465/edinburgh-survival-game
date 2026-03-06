const storyData = {
  start: {
    text: "It is 8:10 a.m. in Edinburgh. You slept at 3 a.m. after working on your assignment. At 9:00 a.m., you have class. Tonight, a deadline is waiting for you.",
    choices: [
      { text: "Get up and go to class", next: "classroom" },
      { text: "Sleep 30 more minutes", next: "oversleep" },
      { text: "Buy coffee first", next: "coffee" }
    ]
  },

  classroom: {
    text: "You arrive in class, tired but present. The lecturer suddenly asks a question related to last week's reading.",
    choices: [
      { text: "Try to answer confidently", next: "goodAnswer" },
      { text: "Avoid eye contact and pray", next: "surviveQuietly" },
      { text: "Pretend to take notes", next: "surviveQuietly" }
    ]
  },

  oversleep: {
    text: "You wake up again. It is now 9:25 a.m. You missed most of the class, and your group chat already has 27 new messages.",
    choices: [
      { text: "Run to campus anyway", next: "lateCampus" },
      { text: "Stay home and work on the deadline", next: "deadlineFocus" },
      { text: "Ignore everything and scroll your phone", next: "badEnding" }
    ]
  },

  coffee: {
    text: "You stop at a café for a coffee. The line is long, but the smell is amazing. While waiting, your group member asks where you are.",
    choices: [
      { text: "Admit you are still buying coffee", next: "honestCoffee" },
      { text: "Lie and say you are almost there", next: "lateCampus" },
      { text: "Skip coffee and rush to class", next: "classroom" }
    ]
  },

  goodAnswer: {
    text: "Somehow, your answer is actually good. The lecturer nods. For the first time this week, you feel like a real postgraduate student.",
    choices: [
      { text: "Go to the library after class", next: "library" },
      { text: "Reward yourself with lunch", next: "lunchBreak" },
      { text: "Join your group meeting immediately", next: "groupMeeting" }
    ]
  },

  surviveQuietly: {
    text: "You survive the class without being noticed. Not a victory, but not a disaster either.",
    choices: [
      { text: "Go to the library", next: "library" },
      { text: "Meet your group", next: "groupMeeting" },
      { text: "Take a walk to clear your head", next: "meadows" }
    ]
  },

  honestCoffee: {
    text: "Your group member replies: 'Honestly, same.' You both laugh. Morale improves slightly.",
    choices: [
      { text: "Go to the group meeting", next: "groupMeeting" },
      { text: "Go work alone in the library", next: "library" },
      { text: "Sit in the café too long", next: "badEnding" }
    ]
  },

  lateCampus: {
    text: "You arrive late and stressed. The class is nearly over, but at least you made it to campus.",
    choices: [
      { text: "Spend the rest of the day in the library", next: "library" },
      { text: "Go straight to your group meeting", next: "groupMeeting" },
      { text: "Buy another coffee and rethink life", next: "meadows" }
    ]
  },

  deadlineFocus: {
    text: "You stay home and finally focus. For one glorious hour, you are productive.",
    choices: [
      { text: "Keep working until the draft is done", next: "goodEnding" },
      { text: "Take a 'short break' on social media", next: "badEnding" },
      { text: "Send your group a progress update", next: "groupMeeting" }
    ]
  },

  library: {
    text: "You find a seat in the library. The atmosphere is serious. Everyone looks slightly tired but academically powerful.",
    choices: [
      { text: "Work hard and finish your draft", next: "goodEnding" },
      { text: "Open your laptop and accidentally shop online", next: "badEnding" },
      { text: "Message your group and organise tasks", next: "groupMeeting" }
    ]
  },

  lunchBreak: {
    text: "Lunch becomes longer than expected. You feel happier, but time is moving dangerously fast.",
    choices: [
      { text: "Head to the library and focus", next: "library" },
      { text: "Go for a walk in Meadows", next: "meadows" },
      { text: "Accept that chaos is your lifestyle", next: "chaoticEnding" }
    ]
  },

  groupMeeting: {
    text: "The group meeting begins. Nobody fully knows what is happening, but everyone pretends to. Somehow, tasks are divided.",
    choices: [
      { text: "Take responsibility and finish your part", next: "goodEnding" },
      { text: "Say 'I'll do it later' and disappear", next: "badEnding" },
      { text: "Suggest a coffee break first", next: "chaoticEnding" }
    ]
  },

  meadows: {
    text: "You walk through Meadows. The air is cold, but your brain finally calms down. Maybe life is not completely terrible.",
    choices: [
      { text: "Return to work with a clear mind", next: "goodEnding" },
      { text: "Sit on the grass and ignore all responsibilities", next: "chaoticEnding" },
      { text: "Go home and nap again", next: "badEnding" }
    ]
  },

  goodEnding: {
    text: "Ending: You survive. Your work gets submitted, your group does not hate you, and you live to face another deadline. This is what success looks like in postgraduate life.",
    choices: []
  },

  chaoticEnding: {
    text: "Ending: Chaotic but alive. You did not follow the plan, but somehow things still worked out. Not elegant, but effective.",
    choices: []
  },

  badEnding: {
    text: "Ending: Deadline disaster. You lose track of time, ignore your responsibilities, and enter a spiral of stress, guilt, and emergency caffeine.",
    choices: []
  }
};

const storyText = document.getElementById("story-text");
const choicesContainer = document.getElementById("choices");
const restartBtn = document.getElementById("restart-btn");

function renderStory(nodeKey) {
  const node = storyData[nodeKey];
  storyText.textContent = node.text;
  choicesContainer.innerHTML = "";

  if (node.choices.length === 0) {
    restartBtn.classList.remove("hidden");
    return;
  }

  restartBtn.classList.add("hidden");

  node.choices.forEach(choice => {
    const button = document.createElement("button");
    button.textContent = choice.text;
    button.classList.add("choice-btn");
    button.addEventListener("click", () => renderStory(choice.next));
    choicesContainer.appendChild(button);
  });
}

restartBtn.addEventListener("click", () => {
  renderStory("start");
});

renderStory("start");