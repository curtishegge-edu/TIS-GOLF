// Each case pairs a practice situation with a decision, three alternatives and teaching feedback.
const readings = [
[],
[
['What does respect look like on the green?','“Respect” is hard to see from across a practice green. Waiting behind the marker until a teammate finishes is easy to see. Ask a pair to act out a typical situation twice. In the first version someone interrupts the shot. In the second, everyone agrees where to stand and when to speak. Invite the group to explain what changed.'],
['First team practice','Start the season with a short conversation and a low-pressure activity. Find out who has played before, who can explain a safe turn, who needs equipment and what each student wants to learn. Record a starting observation that you can revisit. At the next practice, ask each player how they’re getting on with the goal they chose.'],
['Picking a team and involving families','A practice group may include everyone while an event has limited entries. Before practice, tell families how many places are available for the event, how you’ll choose the team and when they’ll hear from you. A sample school rubric might consider recent play, safe participation and how a player supports a group. Use the published criteria consistently. Give every player a next practice goal.']
],[
['Before and after the shot','Before a stroke, gather the information that matters: distance, the lie (how the ball sits), the intended target and room for a miss. Pick one picture of the shot. Step in and play when ready. Afterwards describe what happened in ordinary words. “Started on line and finished short” gives you something you can use on the next attempt.'],
['What do you do after a bad shot?','A reset is most useful between a mistake and the next decision. Step clear of the hitting area, take an easy breath and name the next target. Pair an emotional cue with an action you control. If you feel rushed, look at your target again. In practice, a partner can watch for the action even when the ball finishes badly.'],
['Did you stick to your routine?','Keep two columns for a short set: routine completed, and ball result. A holed putt can follow a rushed routine. A well-planned putt can miss. Look across several attempts before changing your approach. When the target or wind changes, take a fresh look before committing.']
],[
['How many strokes did you take?','Picture a tee shot, an iron to the green, a long putt that stops short and a tap-in. That is four strokes. If you also incurred one penalty stroke on that hole, write down five. Gross means the score before any handicap adjustment. Par is the reference score for the hole. On a par four, three is a birdie, four a par and five a bogey.'],
['Read the competition format','In regular stroke play the total across holes matters (Rule 3.3). Scores of five, four and six give a total of fifteen. In singles match play, you and your opponent compare scores one hole at a time (Rule 3.2). If you take six against four you lose one hole. The two-stroke margin does not carry to the next hole. These examples use gross scores without handicaps.'],
['Check the card','In regular stroke play the marker records hole scores. After the round, player and marker certify the hole scores and the player returns the card to the Committee under Rule 3.3b. Resolve discrepancies before returning it. Ask each player to describe the shots in sequence. Bring unresolved rules questions to the Committee. A practice-game point belongs in a separate column.']
],[
['Start at the cup and work back to the tee','Begin close enough to roll a ball into the cup. Move just outside the green to add a chip. For the next hole, start far enough back to hit an approach shot. Finally, play from the tee. At each new start, play through to the finish. Your scorecard can show where you picked up extra strokes. A long drive is only useful if the next shot is playable.'],
['Scoreboard and scoring zone','For this school exercise, the scoring zone is a distance from which you can realistically finish in three strokes. Choose a short start and play three balls separately to completion. Record the start, first landing, final position and strokes to finish for each. Move back when two of three finish in three or fewer. Shorten the start if no ball reaches the green. This is a practice benchmark.']
],[
['Build a game that is worth repeating','Choose a single skill, a target and a scoring method everyone can explain. A broad finish zone rewards pace. A narrow gate rewards starting direction. Changing both at once makes the result difficult to interpret. Start with an achievable task and invite players to select a harder start when ready.'],
['Partner games and personal bests','In a cooperative ladder, each partner plays three balls. Award the pair a point whenever a ball stops in the zone. Both get the same number of turns. In a personal-best game, repeat one set with the same distance, surface and target. Compare the new score with your own first set. Use a different column if the challenge changes.'],
['Adjust the pressure','A clock, a crowd and a public leaderboard all change how practice feels. Introduce one pressure at a time. If neither partner scores in two rounds, offer a wider zone or a closer start. When play becomes too easy, narrow the zone or change the start. Ask players what they learned before announcing the points.']
],[
['Choose the source that answers the question','A rule number tells you how the official game works. An event notice tells you where to register, when to arrive and which spectator areas are in use. A coaching article suggests something to try. A practice log tells you what happened to one player under recorded conditions. These sources answer different questions.'],
['Use a scorecard and a practice log','A scorecard records the result of each hole. A practice log can be more detailed. Record the date, start distance, target size, number of attempts and number successful. “Four of six inside one metre from six metres” gives the next session a setup to repeat. Add one observation in plain language.'],
['Build a small reference kit','Bookmark the current Rules of Golf, the organiser’s event notice and one instruction source connected to your practice goal. Before relying on an old screenshot, check the event name and date. Bring conflicting event information to the organiser. Keep a brief note of the answer so teammates receive consistent information.']
],[
['Take your practice onto the course','Choose a short practice hole. Before playing, predict the first target and the most likely difficult next shot. Play it out, count every stroke and describe one decision while you can still remember it. A useful reflection names the situation, the action and its effect.'],
['Choose the next practice','Look at two or three recent examples. Decide whether the problem began with the target choice, the strike or the next shot. Pick a shot you can set up again. For example, putt six balls from six metres and count how many stop within a metre of the cup. Keep the first set as your baseline.'],
['Try it again next week','Repeat the task under similar conditions before increasing difficulty. Then test it with one ball on a different hole. A better drill score is encouraging. When the same shot comes up on the course, notice whether you choose a better target or leave yourself a shorter putt. After the round, ask yourself, “Would I play that shot the same way again?”']
]];
const technique = [
['Putting','Read the slope from behind the ball and picture the path into the cup. Choose a start line, aim the face, then make a smooth rocking stroke. On a flat short putt, watch whether the ball begins on that line. On a long putt, also note how far it finishes from the hole. A straight putt that stops well short points to pace.'],
['Chipping','A chip flies briefly and then rolls. Walk through the shot in two parts: where the first bounce should land and how much green remains for rollout. With a narrow, balanced stance, make a small swing through the ball. Compare two clubs from the same lie to see how much each rolls after landing.'],
['Sand play','In a designated practice bunker, begin on a level lie with a shallow lip and a clear landing area. For a greenside splash shot the club enters the sand a little behind the ball and moves sand and ball onto the green. Set your feet securely in the sand and let the club swing through to a finish. Look at the lie and the height of the bunker lip before you pick a landing spot. Start with the easier exit.'],
['Iron swing','An iron approach needs enough carry to reach its landing area. Carry is the distance to the first bounce. Aim the face at a window, set your feet comfortably, turn back and swing through to a balanced finish. From grass, look for ball contact before the turf. On a mat, watch flight and first landing because the mat can hide heavy contact.'],
['Driver swing','On a longer hole you might choose a driver for your tee shot. Pick two existing range markers as a fairway. Set up with the ball forward in your stance, make a balanced turn and finish under control. Record the start direction and finish side separately. Use the pattern across several shots when choosing your next aim point.']
];
const referencesBySection=[[],['values','parents','rules'],['values','strategy'],['score'],['drills','practice','strategy','contact'],['junior','drills'],['rules','score','junior','parents'],['values','strategy','junior']];
Object.assign(sources,{
 contact:['PGA of America · Ball-first contact and low-point drills','https://www.pga.com/story/pga-coach-shares-4-easy-golf-drills-to-improve-your-swing'],
 values:['First Tee · School programme outcomes','https://firsttee.org/wp-content/uploads/2016/07/HealthyHabits-CoreValues-GolfSkillsOutcomes.pdf'],
 parents:['First Tee · Parent guide','https://firsttee.org/wp-content/uploads/2025/01/2024-Parents-Guide-Final.pdf'],
 drills:['PGA of America · Driving, chipping and putting drills','https://www.pga.com/story/3-fun-drills-to-dial-in-your-driving-chipping-and-putting'],
 practice:['Carolinas PGA · Skill practice stations','https://carolinas.pga.com/news/elite-level-training-kevin-britt-pga/']
});

const workshops = [
  null,
  [
    {
      "goal": "Help six beginners feel welcome and understand how players are picked for matches.",
      "activity": "Pair up six golfers. Show them where to wait while someone putts. Then let each pair play a hole, count the strokes and swap jobs. Before they move on, ask, “What did your partner do that made it easier for you to play?”",
      "cases": [
        [
          "A captain says the team should show respect.",
          "Demonstrate waiting behind the line",
          "Try asking, “Where could you stand so Ella can putt without seeing you move?” Let the pair show you."
        ],
        [
          "Two experienced golfers take every demonstration turn.",
          "Invite a different pair to show the next shot",
          "A quieter player can point out the target while a partner putts. Next turn, they switch."
        ],
        [
          "You have four event places for seven players.",
          "Tell players how the match squad will be picked",
          "Players need to understand what evidence counts before they compete for places."
        ],
        [
          "A first-timer arrives without equipment.",
          "Check loan equipment and fit",
          "Find a club the student can handle and show them where to put it between turns."
        ],
        [
          "A golfer who didn’t make the match squad asks, “What should I work on?”",
          "Give one observation and a next goal",
          "Pick something you saw at practice. “Your chips landed where you aimed. Next time, let’s see if we can leave you a shorter putt.”"
        ]
      ]
    },
    {
      "goal": "Join a pair, take your turn and help a teammate feel welcome.",
      "activity": "Introduce yourself to your partner and play a short hole together. While your partner putts, give them room and keep count quietly. Swap roles. See if you can both remember three things: give each other space, count every stroke and invite the next player in.",
      "cases": [
        [
          "You are next and someone is still putting.",
          "Wait at the marked line",
          "A predictable waiting place gives the player room to finish."
        ],
        [
          "You notice you left out your tap-in.",
          "Correct your count aloud",
          "Honesty starts with reporting your own strokes even when the total rises."
        ],
        [
          "A newcomer is standing alone between turns.",
          "Invite them into your pair",
          "Use their name and explain which job they can try first."
        ],
        [
          "You cannot remember when to collect balls.",
          "Ask the coach for the release signal",
          "Everyone needs to recognise the same signal before entering the lane."
        ],
        [
          "Your partner has just tried a difficult shot.",
          "Name one effort you noticed",
          "A specific comment such as “you picked your target again” encourages a repeatable habit."
        ]
      ]
    },
    {
      "goal": "Be the playing partner you’d like to have on the course.",
      "activity": "Over three practice holes, watch for something your partner does that helps you play. Maybe they stand still just as you settle over a putt. Tell them what you noticed. Pick one habit to try yourself and ask whether they saw it on all three holes.",
      "cases": [
        [
          "Your note says only “good teammate.”",
          "Describe a visible action",
          "“Waited quietly through the putt” can be observed again."
        ],
        [
          "You offer swing advice after every miss.",
          "Ask whether feedback is wanted",
          "A partner may already be working on a cue and need room to experiment."
        ],
        [
          "One teammate records twice as many attempts.",
          "Compare matched sets",
          "Equal turns under similar conditions make partner comparisons meaningful."
        ],
        [
          "A peer forgets an earlier stroke.",
          "Reconstruct the hole together",
          "Walk through tee shot, approach and putts calmly before suggesting a total."
        ],
        [
          "Your group wants to see if the habit lasts.",
          "Track it across the next three holes",
          "Repeated observations reveal whether a good action has become consistent."
        ]
      ]
    },
    {
      "goal": "Handle a team selection fairly, even when a friend is involved.",
      "activity": "Imagine two teammates have posted similar scores and there’s one place left for a match. Read the selection criteria the coach shared before practice. What would you want the coach to consider? Explain how you’d apply the same criteria if one player were your closest friend.",
      "cases": [
        [
          "Your friend narrowly misses the announced selection standard.",
          "Apply the published criteria",
          "Changing the standard afterwards undermines trust among players who prepared for it."
        ],
        [
          "A beginner goes quiet beside two strong scorers.",
          "Give the beginner the first observation turn",
          "A defined speaking role opens space for someone who has useful evidence."
        ],
        [
          "Halfway through practice, you spot a problem with the way the team is being picked.",
          "Suggest the change before the next team selection",
          "A prospective revision protects comparability for the current group."
        ],
        [
          "A player disputes a remembered hole score.",
          "Bring unresolved facts to the organiser",
          "A captain can help reconstruct events while leaving a disputed ruling to the responsible official."
        ],
        [
          "You lead the session debrief after a win.",
          "Credit a specific supporting contribution",
          "Highlight an observable action others can repeat next week."
        ]
      ]
    },
    {
      "goal": "Help your child understand team selection and feel part of practice.",
      "activity": "Before team practice, read the coach’s note with your child. If places for a match are limited, check how players will be selected. Afterwards try, “Who did you play with today?” Let that conversation lead into what they enjoyed or want to work on.",
      "cases": [
        [
          "You want to know how the squad will be picked.",
          "Read the coach’s team selection note",
          "The school sets its event selection process and communicates it to families."
        ],
        [
          "Your child missed selection and is upset.",
          "Listen before discussing practice",
          "Let the child describe the experience and choose when to talk about improvement."
        ],
        [
          "Your child needs a club for their first practice.",
          "Check equipment with the coach",
          "The organiser knows which items are available to borrow."
        ],
        [
          "Another player’s score becomes the dinner topic.",
          "Ask about your child’s contribution",
          "Redirect the conversation to something the child could influence."
        ],
        [
          "You’d like to ask why your child wasn’t picked for the next match.",
          "Arrange a conversation with the coach",
          "Discuss your own child’s feedback away from the other students."
        ]
      ]
    }
  ],
  [
    {
      "goal": "Show a junior how to settle down and choose the next shot after a miss.",
      "activity": "Miss a putt on purpose. Step away, take a breath and say, “That one went long. For this next one, I’m looking at the front of the cup.” In pairs, have one golfer putt while the other watches from a safe spot. Can each golfer start fresh twice without a reminder?",
      "cases": [
        [
          "Students imitate your swing but miss the reset.",
          "Narrate one deliberate miss and recovery",
          "Say what you feel, step back and identify a new target where the group can see it."
        ],
        [
          "A student says “I always mess up.”",
          "Ask for a neutral description",
          "“It rolled past the cup” supplies information without labelling the player."
        ],
        [
          "A partner wants to score only holed putts.",
          "Give the observer a routine checklist",
          "Looking at the target and stepping in when ready can be observed on a miss."
        ],
        [
          "Your feedback includes four different instructions.",
          "Choose one cue for the next ball",
          "A brief cue such as “name your target” gives the learner a manageable action."
        ],
        [
          "A student performs well with reminders.",
          "Withdraw the prompt for two turns",
          "An unprompted repetition checks whether the routine can travel to the course."
        ]
      ]
    },
    {
      "goal": "Choose where you want the ball to go and start fresh after a miss.",
      "activity": "Choose a spot you can see from the ball. Before each of five shots, tell your partner where you want the ball to go. Give yourself a point each time you remember. See if you can get four points, even if a couple of shots miss.",
      "cases": [
        [
          "You have a ball ready but no plan.",
          "Point to a small target",
          "A specific spot gives your eyes and attention a clear job."
        ],
        [
          "You are still thinking about the last miss.",
          "Step back and take an easy breath",
          "A short pause separates the two attempts."
        ],
        [
          "Your putt runs beyond the hole.",
          "Describe where it finished",
          "“Long” tells you something useful for the next roll."
        ],
        [
          "You feel hurried as a friend watches.",
          "Look at the target again before playing",
          "Return to your chosen cue before starting the stroke."
        ],
        [
          "You miss after completing your routine.",
          "Award the routine point",
          "This game scores preparation so a miss can still show progress."
        ]
      ]
    },
    {
      "goal": "Spot the part of your pre-shot routine you skip when you feel rushed.",
      "activity": "After your next five misses, ask a partner to mark whether you stepped back, chose a target and settled over the ball again. Record the shot result separately. If you did it four times, look at the fifth: what made you hurry?",
      "cases": [
        [
          "Your first three balls start immediately after setup.",
          "Check whether you looked at the target",
          "A shortened preparation can be spotted through a missing action."
        ],
        [
          "A rushed putt drops and a prepared one misses.",
          "Keep separate routine and result columns",
          "The outcome alone cannot tell you whether preparation was consistent."
        ],
        [
          "You are repeating a cue that feels too long.",
          "Reduce it to one action word",
          "A short cue can be recalled while preparing the next shot."
        ],
        [
          "You recover only when a partner reminds you.",
          "Try the next reset independently",
          "Independent use is the test you will face during a round."
        ],
        [
          "You completed two resets in the first set.",
          "Play another set of five",
          "A comparable second set shows whether the routine becomes more consistent."
        ]
      ]
    },
    {
      "goal": "Pick a target you can commit to when the match is on the line.",
      "activity": "Play six shots as if each were the last hole of a match. Before each one, tell your partner where you’re aiming and which side gives you room to miss. Afterwards ask two questions: “Did I pick the right shot?” and “Did I hit the shot I picked?” Explain four of your choices.",
      "cases": [
        [
          "The wind changes while you wait.",
          "Reassess target and carry",
          "New information can invalidate an otherwise sound pre-shot plan."
        ],
        [
          "A flag is close to trouble and a tie helps.",
          "Identify the acceptable miss",
          "Choose a target that leaves useful outcomes on the less precise strikes."
        ],
        [
          "You hit the chosen line but the plan left no margin.",
          "Review target selection",
          "You hit your line. What would a target a few metres farther from trouble have left you?"
        ],
        [
          "A sensible target produces a poor strike.",
          "Note where the strike let you down",
          "One poor strike does not establish that the original plan was weak."
        ],
        [
          "You want to practise committing with spectators watching.",
          "Add one source of pressure",
          "Keep the rest of the task stable so you can interpret a change in routine."
        ]
      ]
    },
    {
      "goal": "Recognise your child’s routine and give them room to use it.",
      "activity": "After practice, try asking, “What do you do when a shot gets under your skin?” If your child wants to show you, let them talk you through it. Next time you see them step back and take a breath, give them time to play.",
      "cases": [
        [
          "Your child looks frustrated after a miss.",
          "Give them a quiet moment",
          "Space lets the child use the routine they practised."
        ],
        [
          "Your child wants to talk on the ride home.",
          "Ask what helped them restart",
          "An open question lets the junior identify their own useful action."
        ],
        [
          "They describe themselves as a terrible player.",
          "Invite a description of the shot",
          "Where the ball finished is easier to learn from than a label."
        ],
        [
          "They aimed carefully and still missed.",
          "Acknowledge the preparation",
          "Specific encouragement makes the controllable behaviour visible."
        ],
        [
          "They want to show you their routine at home.",
          "Let the child lead the demonstration",
          "Explaining their own steps gives them ownership and shows what they remember."
        ]
      ]
    }
  ],
  [
    {
      "goal": "Show a group how to check a scorecard together before returning it.",
      "activity": "Talk your group through three holes on a sample scorecard. On one hole, deliberately leave out a putt. Give each pair a turn as player and marker. Can they find the missing stroke, agree on the score and explain who checks the card before it goes in?",
      "cases": [
        [
          "A pupil counts two trips onto the green as the score.",
          "Rebuild the individual strokes",
          "Talk through each stroke in order, including the tap-in."
        ],
        [
          "Students combine practice points and strokes.",
          "Give each scoring system a column",
          "A reward for good preparation has no place in a gross hole total."
        ],
        [
          "A group thinks losing by two costs two holes.",
          "Compare a single match-play hole",
          "A six against four loses one hole in the gross singles example."
        ],
        [
          "A marker and player disagree at the last hole.",
          "Reconcile the hole before returning the card",
          "Ask them to reconstruct shots and consult the Committee if unresolved."
        ],
        [
          "The pair has agreed all hole scores.",
          "Explain player and marker certification",
          "Rule 3.3b assigns both responsibilities before the card is returned."
        ]
      ]
    },
    {
      "goal": "Count your strokes and tell a partner how your score compares with par.",
      "activity": "Imagine three holes with a partner. Describe each shot and draw a small mark for every stroke. At the end of each hole, count the marks and write the score. Add the three scores, then swap cards and check each other’s maths.",
      "cases": [
        [
          "A drive, an approach and two putts finish the hole.",
          "Record four strokes",
          "Each of the four shots counts."
        ],
        [
          "You take five on a par four.",
          "Call it a bogey",
          "Bogey means one stroke over par."
        ],
        [
          "You take three on a par four.",
          "Call it a birdie",
          "Birdie means one stroke under par."
        ],
        [
          "Your three hole scores are five, four and six.",
          "Record fifteen for the round",
          "Add all three hole totals for regular stroke play."
        ],
        [
          "A teammate remembers your tap-in.",
          "Include the tap-in in your score",
          "A very short shot still counts as a stroke."
        ]
      ]
    },
    {
      "goal": "Check a hole score and recognise when the score points to something worth practising.",
      "activity": "Ask a partner to describe three holes while you follow along on a practice card. Include a missing putt, a difficult hole that really did take six strokes and a point earned in a practice game. Which entry needs correcting? Which hole tells you what to practise?",
      "cases": [
        [
          "A four-stroke description includes one applicable penalty stroke.",
          "Enter a gross five",
          "Gross includes strokes made and applicable penalty strokes."
        ],
        [
          "Your score rises because both long putts stop short.",
          "Practise first-putt distance",
          "A correctly recorded high score can reveal a playing problem."
        ],
        [
          "Your partner entered a reward for calling a target.",
          "Move the point to the practice log",
          "Skill-game rewards and official strokes use different measures."
        ],
        [
          "You have a total but disagree about hole two.",
          "Check the individual hole entry",
          "Certification concerns the score for each hole."
        ],
        [
          "Two cards agree after a shot-by-shot check.",
          "Certify and return the card",
          "Complete the competition process once the hole scores are settled."
        ]
      ]
    },
    {
      "goal": "Choose a line on the final hole that suits the competition you’re playing.",
      "activity": "Imagine you can make a three, a four or a six on the last hole. First play it as stroke play. Then imagine your match-play opponent has already made four. Tell a teammate which line you’d take in each case and what an aggressive miss would cost.",
      "cases": [
        [
          "Opponent is in for four and you take six.",
          "Record one lost hole in match play",
          "The margin of loss does not add a second lost hole."
        ],
        [
          "You are protecting a stroke-play total.",
          "Compare the whole spread of scores",
          "A six adds its full cost to a cumulative total."
        ],
        [
          "You must beat four outright.",
          "Compare the frequency of threes",
          "In this example three is the only winning score."
        ],
        [
          "The card shows gross four and someone proposes subtracting a handicap stroke in a gross event.",
          "Keep the gross four",
          "The stated format uses the score before handicap adjustments."
        ],
        [
          "A dispute remains as the group approaches scoring.",
          "Consult the Committee before return",
          "Resolve uncertainty while the players and marker can describe the facts."
        ]
      ]
    },
    {
      "goal": "Follow your child’s score and understand who checks the card after a round.",
      "activity": "Ask your child to talk you through a par four they played in five. Can you picture all five strokes? When they’re done, ask what they call that score. If it’s a competition, let them explain how they and their marker check the card.",
      "cases": [
        [
          "Your junior reports a bogey on a par four.",
          "Interpret it as five",
          "Bogey is one above the hole’s par."
        ],
        [
          "Your child says they lost a hole by two strokes.",
          "Recognise one lost match-play hole",
          "Match play counts holes won, tied or lost."
        ],
        [
          "A parent suggests adding practice points to the card.",
          "Keep the practice points separate",
          "A practice game has its own scoring method."
        ],
        [
          "Your child and marker disagree about whether a tap-in was counted.",
          "Let the players reconstruct the shots",
          "Players can recall the order and take a remaining question to the Committee."
        ],
        [
          "Your junior asks who certifies a regular stroke-play card.",
          "Identify the player and marker",
          "Rule 3.3b places certification with the participants in those roles."
        ]
      ]
    }
  ],
  [
    {
      "goal": "Set up five practice stations and give each player one useful piece of feedback.",
      "activity": "Walk your group through the five practice stations before anyone hits. Point out where partners stand at each one. At the bunker, work with one hitter at a time. Watch one shot, describe what the ball did and give the player one thing to try with the next ball.",
      "cases": [
        [
          "Three first putts finish short but start on line.",
          "Coach the finish distance",
          "Use a broad zone and ask for enough pace to reach its front edge."
        ],
        [
          "A chip rolls far past even though its first bounce hits the towel.",
          "Compare rollout with a different club",
          "Keep the landing spot fixed to isolate what happens after the bounce."
        ],
        [
          "A bunker learner strikes the line far behind the ball.",
          "Show the intended sand-entry location",
          "Move back to a simple level lie and rehearse where the club enters the sand."
        ],
        [
          "An iron player watches only where the ball finally stops.",
          "Ask for the first landing",
          "Carry determines whether an approach clears the ground before its target."
        ],
        [
          "A driver hits one straight shot among four right finishes.",
          "Plot the five-ball finish pattern",
          "A group of outcomes is a better coaching observation than the single success."
        ]
      ]
    },
    {
      "goal": "Choose a putt, chip, bunker shot, iron or drive for the shot in front of you.",
      "activity": "Start a putter-length from the hole. Putt out, then move just off the green, chip on and putt out again. At the range, pick a landing spot for an iron and a wide fairway for your driver. Before each shot, tell your coach what you want the ball to do.",
      "cases": [
        [
          "You are on the green with smooth grass to the cup.",
          "Roll a putt towards a finish zone",
          "The putter keeps the ball rolling and lets you practise pace."
        ],
        [
          "You are just off the green with ample grass beyond your landing spot.",
          "Chip to a first-bounce target",
          "A short flight followed by rollout suits this simple approach."
        ],
        [
          "You are in the designated practice bunker facing a shallow lip.",
          "Try the short sand escape",
          "Use the demonstrated splash shot and aim for a broad landing area."
        ],
        [
          "You need the ball to fly to a middle-distance marker.",
          "Use an iron carry target",
          "Watch the first bounce to see whether the ball covered the distance."
        ],
        [
          "You are starting a long practice hole from a tee.",
          "Choose a wide driver fairway",
          "Two distant markers define a clear target for the teed shot."
        ]
      ]
    },
    {
      "goal": "Use your usual miss to choose the station that will help your scoring.",
      "activity": "Pick the station that cost you the most strokes in your last practice round. Play two equal sets from the same spot. Count how many meet your target and write down your usual miss. Can you get one more ball on target or leave yourself a shorter next shot?",
      "cases": [
        [
          "Four long putts start well but all stop two metres short.",
          "Measure the distance left",
          "Pace is the repeated problem even though direction is reliable."
        ],
        [
          "Two clubs land chips on the same towel but one runs farther.",
          "Record rollout by club",
          "Matching the first bounce makes the rolling difference visible."
        ],
        [
          "You escape sand five times but roll off four greens.",
          "Track escape and staying on separately",
          "A single escape count conceals the problem after getting out."
        ],
        [
          "Iron shots end near a flag after bouncing off short ground.",
          "Track carry short or long",
          "Counting the final stop hides repeated short landings."
        ],
        [
          "One drive finishes left and four finish right.",
          "Map a second five-drive set",
          "Compare patterns after one aim adjustment before concluding it helped."
        ]
      ]
    },
    {
      "goal": "Weigh the reward of a difficult shot against what you might have to play next.",
      "activity": "Play three short practice holes with one ball. Before each shot, pick a target and name the side where a miss would still leave you a shot. Hole out before you judge the choice. Would another route have left you an easier next putt or approach?",
      "cases": [
        [
          "A downhill first putt can leave a difficult return.",
          "Choose a finish zone that limits the comeback",
          "Consider the second putt when judging the first."
        ],
        [
          "A tight chip offers a low and a high route.",
          "Compare the remaining putts from both routes",
          "The easiest repeatable next shot matters more than a spectacular first bounce."
        ],
        [
          "A bunker flag sits just over a high lip with a wide exit left.",
          "Compare the wider exit including its next shot",
          "The direct line needs enough height and a smaller landing margin."
        ],
        [
          "A front flag sits beyond a carry you reach only on your best strikes.",
          "Use typical carry to choose the club",
          "A flight plan based on normal strikes gives a more realistic margin."
        ],
        [
          "A narrow tee shot offers driver or a shorter club.",
          "Compare playable positions and distance left",
          "Extra distance has value only when the next shot is usable."
        ]
      ]
    },
    {
      "goal": "Follow what your child is working on at each practice station.",
      "activity": "Let your child pick two stations. Before each turn, ask where they’re aiming. Afterwards, ask where the ball actually landed or stopped. If they can show you the difference, you’ve got something to talk about without needing to coach their swing.",
      "cases": [
        [
          "Your child wants a putting game at home.",
          "Let them choose a rolling distance",
          "A ball and a broad finish zone give a simple pace challenge."
        ],
        [
          "Your child describes a chip that ran past.",
          "Ask where it first bounced",
          "The landing point and rollout help explain the result."
        ],
        [
          "It is the first team bunker session.",
          "Wait in the coach’s viewing area",
          "A single supervised hitter needs space for the club and displaced sand."
        ],
        [
          "Your child says their iron carried to a marker.",
          "Ask about its first landing",
          "Carry ends at the first bounce."
        ],
        [
          "Your child is excited about one huge drive.",
          "Ask about the five-ball pattern",
          "This encourages attention to playable direction as well as distance."
        ]
      ]
    }
  ],
  [
    {
      "goal": "Run a partner game where golfers of different abilities both get a useful challenge.",
      "activity": "Set out two starting spots and one putting zone. Each partner gets three putts, taking turns, and both contribute to one team score. If nobody scores, bring the start closer. Before the next set, ask one of the players to explain how the pair earns a point.",
      "cases": [
        [
          "A long waiting line forms at a single cup.",
          "Use separate safe rolling lanes",
          "Parallel lanes let more pairs participate with clear boundaries."
        ],
        [
          "Two beginners score zero in successive sets.",
          "Offer a closer start",
          "A shorter roll creates an attainable challenge while preserving the task."
        ],
        [
          "One player takes all six shots for the pair.",
          "Alternate equal turns",
          "Shared scoring works when everyone contributes attempts."
        ],
        [
          "Students can no longer explain why the score changed.",
          "Change one constraint at a time",
          "Keep a stable target or start so the effect can be interpreted."
        ],
        [
          "A public leaderboard makes a student avoid playing.",
          "Use personal-best scoring",
          "A private comparison can sustain challenge and participation."
        ]
      ]
    },
    {
      "goal": "Play a putting game with a teammate and choose a distance that works for both of you.",
      "activity": "Take three putts each. If the ball stops in the zone, your pair earns a point. Switch after every ball so you both get a go. Play again from the same spot and see if you can match or beat your first score.",
      "cases": [
        [
          "Your partner stops a ball inside the zone.",
          "Add one shared point",
          "Either player can contribute to the team score."
        ],
        [
          "Your ball rolls through the target and stops beyond it.",
          "Score zero for that attempt",
          "This game rewards the finish position."
        ],
        [
          "You have played one ball and your friend is waiting.",
          "Give your partner the next turn",
          "Alternating gives you both three chances."
        ],
        [
          "Neither of you can reach the zone.",
          "Choose a closer start",
          "A reachable target lets you learn how much pace to use."
        ],
        [
          "The next set feels easy and you want a challenge.",
          "Ask to narrow the zone",
          "Changing target size makes the same roll more demanding."
        ]
      ]
    },
    {
      "goal": "Set a personal best you can fairly compare with your next set of putts.",
      "activity": "Putt six balls, mark how many finish in the zone and jot down where the others stop. Try six more from the same spot. Aim for one more in the zone. If you move the starting mark or change the target, start a new score.",
      "cases": [
        [
          "You score four after moving the start much closer.",
          "Record a new baseline",
          "A different task needs its own starting result."
        ],
        [
          "Most balls miss beyond the far boundary.",
          "Track long finishes",
          "The pattern suggests a pace adjustment."
        ],
        [
          "You want to compare set two fairly.",
          "Keep distance and zone fixed",
          "Both sets should measure the same task."
        ],
        [
          "A partner practises only twice while you try six balls.",
          "Equalise the attempt count",
          "Give each player six balls. Now four in the zone means the same thing for either player."
        ],
        [
          "You repeatedly score six of six.",
          "Narrow the finish zone for a new challenge",
          "Increase difficulty once the old target offers little information."
        ]
      ]
    },
    {
      "goal": "Find out how your target or pace changes when the last ball counts.",
      "activity": "Putt six balls with one ball counting at a time. On the second set, imagine the last putt needs to finish inside the zone to tie your best. Pay attention to your target and pace on that last ball. What changed when the score mattered?",
      "cases": [
        [
          "You add a timer, crowd and smaller target together.",
          "Try one source of pressure at a time",
          "Several simultaneous changes obscure which caused difficulty."
        ],
        [
          "Your pace changes only on the final counting ball.",
          "Recreate the last-ball condition",
          "A focused rehearsal tests the pressure that actually altered performance."
        ],
        [
          "Your partner rates only whether you holed it.",
          "Include quality of target choice",
          "A low-percentage attempt can succeed once and still be a poor plan."
        ],
        [
          "You feel rushed in a timed set.",
          "Return to the agreed preparation cue",
          "A repeatable action allows pressure without abandoning the routine."
        ],
        [
          "Can you play the same shot when you get just one chance on the course?",
          "Test a single ball on a different hole",
          "A fresh situation removes the advantage of repeatedly correcting the same shot."
        ]
      ]
    },
    {
      "goal": "Play a five-minute game your child can help shape.",
      "activity": "In a clear space at home, roll balls towards a towel. Take three turns each and count how many stop on it between you. Let your child decide whether to move the towel, play another round or call it a day.",
      "cases": [
        [
          "A child worries about losing to an adult.",
          "Combine points into one score",
          "A shared goal lets the adult and child succeed together."
        ],
        [
          "The towel seems unreachable.",
          "Let the child move closer",
          "An attainable distance creates opportunities for useful feedback."
        ],
        [
          "An older sibling takes all the turns.",
          "Alternate one ball each",
          "Every participant receives an equal chance to contribute."
        ],
        [
          "The child wants an extra challenge.",
          "Offer a choice of smaller target or longer start",
          "Choosing one change preserves ownership and a clear goal."
        ],
        [
          "The child says they have had enough.",
          "Finish with one observation of effort",
          "Ending on their signal keeps the game voluntary."
        ]
      ]
    }
  ],
  [
    {
      "goal": "Make a practice card another coach can pick up and use.",
      "activity": "Make a station card another coach could use tomorrow. Sketch where players wait, write the words you’ll use to demonstrate the shot and say how a partner can tell whether it worked. Hand the card to a colleague and see if they can set it up.",
      "cases": [
        [
          "You need the official stroke-play certification procedure.",
          "Open Rule 3.3b",
          "An official rule supplies the procedure the coach explains."
        ],
        [
          "You need the number of players allowed at a school event.",
          "Read the event entry notice",
          "Organisers publish event-specific limits."
        ],
        [
          "You want an adaptable putting exercise.",
          "Consult a PGA instruction resource",
          "A technique source helps design practice."
        ],
        [
          "Your card says only “work on accuracy.”",
          "Say where to start and where the ball should finish",
          "The observer needs a visible sign of success."
        ],
        [
          "Two school notices give different start times.",
          "Confirm with the event organiser",
          "Use the current instruction and communicate one confirmed time."
        ]
      ]
    },
    {
      "goal": "Know where to look when you have a question before practice.",
      "activity": "Save three things you can find again: the team’s practice message, the Rules of Golf and your practice notes. Can you find where to meet, where a hole begins and how many putts you got inside your target last time?",
      "cases": [
        [
          "You want to know where the team meets.",
          "Check the team notice",
          "The school supplies the arrival plan."
        ],
        [
          "You want to remember how yesterday’s six putts went.",
          "Read your practice log",
          "Your own record contains your results."
        ],
        [
          "You need the official explanation of how a hole starts.",
          "Open Rule 1.1",
          "The rules describe the start and finish of a hole."
        ],
        [
          "You need an idea for a putting target.",
          "Look at a coaching drill",
          "An instruction source can suggest an activity."
        ],
        [
          "Your old screenshot disagrees with today’s meeting message.",
          "Ask the organiser to confirm",
          "Check which directions apply to the current event."
        ]
      ]
    },
    {
      "goal": "Keep practice notes clear enough for a teammate to set up the same drill.",
      "activity": "Write down your six-ball putting drill as if a teammate were borrowing it. Include where to stand, how big the target is and what counts as a good putt. Give them the note and see if they can set it up without your help.",
      "cases": [
        [
          "A log says “putted well today.”",
          "Add success count and number attempted",
          "A measurable result makes progress visible."
        ],
        [
          "A partner cannot recreate your putt.",
          "Specify start distance and zone size",
          "A setup needs dimensions as well as an outcome."
        ],
        [
          "You compare two sets played on different slopes.",
          "Record the changed condition",
          "The difference may influence the outcome."
        ],
        [
          "A video drill gives scoring advice that sounds different from the Rules of Golf.",
          "Check the scoring rule",
          "Instructional advice does not determine official scoring."
        ],
        [
          "A session improved but the cause is unclear.",
          "Add one plain-language observation",
          "A short note connects data to a repeated miss or effective change."
        ]
      ]
    },
    {
      "goal": "Match a tournament question to the rule, event notice or shot data that answers it.",
      "activity": "For your next event, open the official rules, the organiser’s event notice and your own carry distances. Find the tie procedure, identify which club usually carries the front bunker and decide whom to ask about a disputed score.",
      "cases": [
        [
          "You need the competition’s tie procedure.",
          "Use the event terms",
          "The published format determines what happens after a tie."
        ],
        [
          "You are choosing a club over a front obstacle.",
          "Use recent carry data",
          "First-landing distances inform whether a normal shot clears it."
        ],
        [
          "Someone sends an undated image of last season’s notice.",
          "Verify the event and date",
          "A genuine notice can still describe a different event."
        ],
        [
          "Your only distance measure is one exceptional shot.",
          "Collect a representative set",
          "A single best result gives weak evidence for a high-cost decision."
        ],
        [
          "A rule interpretation remains disputed at scoring.",
          "Ask the Committee",
          "The competition authority handles unresolved questions."
        ]
      ]
    },
    {
      "goal": "Find the information your family needs before a practice or match.",
      "activity": "Save the current team notice, a junior golf parent guide and the official rules. Try finding three things: where families may watch, a question to ask after practice and what it means when a player says they won a hole.",
      "cases": [
        [
          "You need the spectator viewing area.",
          "Use the current event notice",
          "Viewing arrangements depend on the venue and event."
        ],
        [
          "You want language to encourage a nervous child.",
          "Read a junior golf parent guide",
          "A family resource addresses support and communication."
        ],
        [
          "You want the official meaning of match play.",
          "Consult Rule 3",
          "The governing bodies describe the competition formats."
        ],
        [
          "An old screenshot shows a different arrival time.",
          "Contact the organiser",
          "Conflicting logistics should be resolved for the current date."
        ],
        [
          "Your child wants to remember a practice achievement.",
          "Help them write a personal log entry",
          "Record the start, number attempted and successes in the child’s words."
        ]
      ]
    }
  ],
  [
    {
      "goal": "Finish practice with a next step each junior understands.",
      "activity": "Set up three short holes. Play the first one yourself so students can see the start, target and finish. Swap who plays and who watches. Before each golfer leaves, agree on one thing to try next week and how you’ll tell whether it helped.",
      "cases": [
        [
          "The group is unsure how to start the final challenge.",
          "Demonstrate one complete turn",
          "Model the start, intended target and finish."
        ],
        [
          "The loudest pupil gives all the feedback.",
          "Rotate the observer role",
          "Everyone gets practice interpreting a shot."
        ],
        [
          "One student struggles to reach any target.",
          "Shorten that student’s start",
          "A reachable version retains the learning goal."
        ],
        [
          "Your notes contain two first putts well short.",
          "Set a distance-control goal",
          "Repeated short leaves supply a concrete priority."
        ],
        [
          "You want to check improvement next week.",
          "Repeat the original setup first",
          "Start from the original marker so you can compare the two scores. Then move to a different hole."
        ]
      ]
    },
    {
      "goal": "Play a short hole, keep your own score and pick one shot to practise.",
      "activity": "Play a short hole with your coach. Pick a target, play the ball where it finishes and count your strokes until you hole out. Tell a partner your score and choose one shot you’d like another go at. Show them how you’ll practise it.",
      "cases": [
        [
          "You arrive at the start without a plan.",
          "Pick a visible first target",
          "A clear target gives the first shot a purpose."
        ],
        [
          "Your first putt stops short.",
          "Continue from its resting place",
          "The next putt begins where the ball finished in this activity."
        ],
        [
          "You tap in after two earlier strokes.",
          "Report three strokes",
          "The tap-in was your third stroke."
        ],
        [
          "Your partner asks what you learned.",
          "Describe one specific ball result",
          "“My first putt stopped short” is something you can work on."
        ],
        [
          "You want to practise that short first putt.",
          "Roll three balls towards a finish zone",
          "A short repeatable game lets you experiment with pace."
        ]
      ]
    },
    {
      "goal": "Use three holes to decide what deserves your next ten minutes of practice.",
      "activity": "Play three short holes and note which shot made the next one difficult. If the same miss shows up twice, build a six-ball game around it. Play a second set from the same spot and see whether you leave the next shot any easier.",
      "cases": [
        [
          "The worst-feeling miss appears once but another appears twice.",
          "Investigate the repeated miss",
          "Several observations make a stronger starting point."
        ],
        [
          "Your goal reads “get better at golf.”",
          "Specify a start, target and attempt count",
          "The goal needs to be repeatable and measurable."
        ],
        [
          "Set two is played from half the distance.",
          "Record it as a different setup",
          "A changed start limits direct comparison."
        ],
        [
          "Your practice result improves twice in a row.",
          "Try one ball on a new hole",
          "With one ball and a new lie, you’ll have to choose the shot for yourself."
        ],
        [
          "The same miss returns in the round.",
          "Write down the condition that changed",
          "A slope, lie or pressure difference can guide the next practice."
        ]
      ]
    },
    {
      "goal": "Work out whether your target or your strike cost you a stroke under pressure.",
      "activity": "Play three holes as if you were in a competition. Tell your partner your target and safest miss before each shot. Afterwards, find one choice you’d keep despite a poor strike and one you’d change despite good contact. Try the new plan with one ball next practice.",
      "cases": [
        [
          "A poor strike follows an appropriate target.",
          "Note the poor strike",
          "The original choice can remain sound despite the outcome."
        ],
        [
          "A perfect strike to a risky target leaves a blocked next shot.",
          "Review the strategic choice",
          "You hit it where you meant to. Next time, aim where you can see the green for your approach."
        ],
        [
          "You’ve hit half a dozen balls from the same lie to the same flag.",
          "Play one ball from a new lie",
          "A new situation tests independent planning."
        ],
        [
          "Your partner judges the plan only after seeing the shot.",
          "Declare the acceptable miss before playing",
          "A pre-shot record reduces hindsight bias."
        ],
        [
          "You need to choose next week’s priority.",
          "Use repeated evidence and scoring cost",
          "A frequent miss with a costly next shot deserves attention."
        ]
      ]
    },
    {
      "goal": "Help your child choose something they’d enjoy working on next.",
      "activity": "Ask, “Which shot would you like to play again?” If your child wants another practice, let them pick the game. Agree on a time that works and ask what they’d like to be able to do by the end.",
      "cases": [
        [
          "Your junior is quiet straight after the round.",
          "Offer a later conversation",
          "Timing can help the child reflect willingly."
        ],
        [
          "They say they played badly.",
          "Ask for one shot they remember",
          "Specific experiences make room for useful reflection."
        ],
        [
          "They enjoyed a rolling game.",
          "Invite them to choose a next target",
          "Ownership keeps practice connected to their interest."
        ],
        [
          "You need to arrange the next session.",
          "Agree a practical time together",
          "A manageable plan makes follow-through more likely."
        ],
        [
          "The next set shows more balls inside the zone.",
          "Recognise the specific improvement",
          "Describing what changed gives more information than generic praise."
        ]
      ]
    }
  ]
];
