// Section IDs are permanent because existing quiz attempts refer to them.
const fitnessId = sections.length;
sections.push('Golf Fitness');
outlines.push('Warm up for the first tee, build strength and balance, and get comfortable walking between shots.');
const sectionOrder = [0, 1, 2, 3, 4, 5, fitnessId, 6, 7];

Object.assign(sources, {
  golfFitness: ['Junior golf · Follow-along warm-up','https://www.youtube.com/watch?v=uh08uV87ARU'],
  warmup: ['Golf warm-up for juniors · Movement routine','https://www.youtube.com/watch?v=g3DnfZt-iLI'],
  juniorStrength: ['American Academy of Pediatrics · Strength training for young people', 'https://www.healthychildren.org/English/healthy-living/sports/Pages/Strength-Training.aspx']
});
referencesBySection[fitnessId] = ['golfFitness', 'warmup', 'juniorStrength'];
readings[fitnessId] = [
  ['What does a round ask of you?', 'Think about the walk up to a raised green, standing over a putt on a slope, then turning to hit an iron on the next tee. Each asks something different of your body. You can begin with putting, a short practice session or a few holes. Choose a starting point you can enjoy today. A junior does not need to pass a strength test or walk 18 holes to start playing.'],
  ['Flexibility, mobility and balance', 'Flexibility gives you room to move. Mobility is how comfortably you can control that movement. Try standing with your feet comfortably apart, arms folded loosely. Turn your chest a little to one side, let your hips turn with you, then come back to centre. Try the other side. Stay within an easy range. Balance is what lets you finish that turn without needing a step to catch yourself. A seated turn or a hand on a stable support can make practice more accessible.'],
  ['Warming up and building strength', 'A warm-up helps you get ready for today’s shots. Start with an easy walk or march, add gentle turns and arm movements, then build from short swings towards the club you plan to hit. Strength develops through repeated practice over time. One starting exercise is standing up from a steady chair and sitting back down slowly. Another is a wall push-up: place your hands against a secure wall, bend your elbows comfortably, then gently press away. A coach or qualified instructor should teach juniors the movement before adding resistance. Stop for pain and tell an adult.'],
  ['Walking the course', 'Endurance helps you keep a comfortable pace over several holes. A range bucket gives you plenty of swings but little walking. For a junior who wants to play a longer round, begin with a manageable walk or a few holes. Notice how the last hole feels. Add distance gradually when the current outing feels comfortable. A trolley, lighter bag, breaks or shorter loop can make the round more enjoyable.']
];
workshops[fitnessId] = [
  {
    goal: 'Lead a warm-up that gets every junior ready for the first shot, and teach one strength movement they can repeat comfortably.',
    activity: 'With six juniors, leave the clubs on the rack. Walk together, demonstrate a gentle turn facing the group, then pair up beside steady chairs. One partner tries a few slow sit-to-stands while the other watches how they lower themselves. Swap. Try saying, “See if you can sit down as quietly as you stood up.” Give everyone room in their own hitting bay before taking half swings. You’re ready to move on when each junior can show a comfortable option and explain what to do if it hurts.'
  },
  {
    goal: 'Get ready for your first practice and recognise a pace and swing that feel comfortable.',
    activity: 'Play Walk, Turn, Finish with a partner. Walk to a nearby marker together. In a clear space, make one small turn each way without a club. Then make a pretend half swing and see whether you can hold a comfortable finish for a count of two. Take turns choosing the next marker. You’ve learned the game when you can lead your partner through all three parts and choose an easier version if you need it.'
  },
  {
    goal: 'Use a simple practice record to spot when balance or walking fatigue begins to affect your golf.',
    activity: 'After warming up, hit five half swings with a mid-iron. Count the finishes you can hold comfortably for two seconds. Repeat with five normal swings from the same bay. If balance drops off, try one change: shorten the swing slightly. Aim for four balanced finishes out of five at that length. On your next walking round, separately note when your legs first feel tired. A range test tells you about balance; a walk tells you about stamina.'
  },
  {
    goal: 'Choose a warm-up and training load that leave you ready to compete, then use round notes to check your choices.',
    activity: 'Try two practice rounds on a similar route. Use the same familiar warm-up and club for your first five range balls. Record how many finish in your chosen target corridor. After each round, note late-round balance, walking effort and conditions such as hills or heat. Choose one change for the next practice round. Success means you can explain what your notes support, what remains uncertain and how you’ll test it before a competition.'
  },
  {
    goal: 'Help your child arrive ready to move, enjoy an appropriate length of round and build confidence with strength work.',
    activity: 'Let your child choose a short family walk or a few practice holes. Before you start, ask, “Where would you like to turn back?” Agree on a rest spot and let them set a comfortable pace. Afterwards ask which part felt easy and where they wanted a break. For the next outing, let that answer guide the distance. A good finish is a child who can say what suited them and wants another go.'
  }
];
