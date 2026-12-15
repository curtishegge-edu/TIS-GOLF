// Tutorials, goals and practice activities for each profile.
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
['Use a scorecard and a practice log','A scorecard records the result of each hole. A practice log can be more detailed. Record the date, start distance, target size, number of attempts and number successful. “Four of six inside one yard from seven yards” gives the next session a setup to repeat. Add one observation in plain language.'],
['Build a small reference kit','Bookmark the current Rules of Golf, the organiser’s event notice and one instruction source connected to your practice goal. Before relying on an old screenshot, check the event name and date. Bring conflicting event information to the organiser. Keep a brief note of the answer so teammates receive consistent information.']
],[
['Take your practice onto the course','Choose a short practice hole. Before playing, predict the first target and the most likely difficult next shot. Play it out, count every stroke and describe one decision while you can still remember it. A useful reflection names the situation, the action and its effect.'],
['Choose the next practice','Look at two or three recent examples. Decide whether the problem began with the target choice, the strike or the next shot. Pick a shot you can set up again. For example, putt six balls from seven yards and count how many stop within a yard of the cup. Keep the first set as your baseline.'],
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
 contact:['Chris Ryan · Two drills for iron contact','https://www.youtube.com/watch?v=20jnKYDPSDU'],
 values:['First Tee · School programme outcomes','https://firsttee.org/wp-content/uploads/2016/07/HealthyHabits-CoreValues-GolfSkillsOutcomes.pdf'],
 parents:['First Tee · Parent guide','https://firsttee.org/wp-content/uploads/2025/01/2024-Parents-Guide-Final.pdf'],
 drills:['Chris Ryan · Putting touch and distance control','https://www.youtube.com/watch?v=J94fCZ3k39g'],
 practice:['The Golf Doctor · Coin and towel chipping drills','https://www.youtube.com/watch?v=Q0wD32CZUfM']
});

const workshops = [
  null,
  [
    {
      "goal": "Help six beginners feel welcome and understand how players are picked for matches.",
      "activity": "Pair up six golfers. Show them where to wait while someone putts. Then let each pair play a hole, count the strokes and swap jobs. Before they move on, ask, “What did your partner do that made it easier for you to play?”"
    },
    {
      "goal": "Join a pair, take your turn and help a teammate feel welcome.",
      "activity": "Introduce yourself to your partner and play a short hole together. While your partner putts, give them room and keep count quietly. Swap roles. See if you can both remember three things: give each other space, count every stroke and invite the next player in."
    },
    {
      "goal": "Be the playing partner you’d like to have on the course.",
      "activity": "Over three practice holes, watch for something your partner does that helps you play. Maybe they stand still just as you settle over a putt. Tell them what you noticed. Pick one habit to try yourself and ask whether they saw it on all three holes."
    },
    {
      "goal": "Handle a team selection fairly, even when a friend is involved.",
      "activity": "Imagine two teammates have posted similar scores and there’s one place left for a match. Read the selection criteria the coach shared before practice. What would you want the coach to consider? Explain how you’d apply the same criteria if one player were your closest friend."
    },
    {
      "goal": "Help your child understand team selection and feel part of practice.",
      "activity": "Before team practice, read the coach’s note with your child. If places for a match are limited, check how players will be selected. Afterwards try, “Who did you play with today?” Let that conversation lead into what they enjoyed or want to work on."
    }
  ],
  [
    {
      "goal": "Show a junior how to settle down and choose the next shot after a miss.",
      "activity": "Miss a putt on purpose. Step away, take a breath and say, “That one went long. For this next one, I’m looking at the front of the cup.” In pairs, have one golfer putt while the other watches from a safe spot. Can each golfer start fresh twice without a reminder?"
    },
    {
      "goal": "Choose where you want the ball to go and start fresh after a miss.",
      "activity": "Choose a spot you can see from the ball. Before each of five shots, tell your partner where you want the ball to go. Give yourself a point each time you remember. See if you can get four points, even if a couple of shots miss."
    },
    {
      "goal": "Spot the part of your pre-shot routine you skip when you feel rushed.",
      "activity": "After your next five misses, ask a partner to mark whether you stepped back, chose a target and settled over the ball again. Record the shot result separately. If you did it four times, look at the fifth: what made you hurry?"
    },
    {
      "goal": "Pick a target you can commit to when the match is on the line.",
      "activity": "Play six shots as if each were the last hole of a match. Before each one, tell your partner where you’re aiming and which side gives you room to miss. Afterwards ask two questions: “Did I pick the right shot?” and “Did I hit the shot I picked?” Explain four of your choices."
    },
    {
      "goal": "Recognise your child’s routine and give them room to use it.",
      "activity": "After practice, try asking, “What do you do when a shot gets under your skin?” If your child wants to show you, let them talk you through it. Next time you see them step back and take a breath, give them time to play."
    }
  ],
  [
    {
      "goal": "Show a group how to check a scorecard together before returning it.",
      "activity": "Talk your group through three holes on a sample scorecard. On one hole, deliberately leave out a putt. Give each pair a turn as player and marker. Can they find the missing stroke, agree on the score and explain who checks the card before it goes in?"
    },
    {
      "goal": "Count your strokes and tell a partner how your score compares with par.",
      "activity": "Imagine three holes with a partner. Describe each shot and draw a small mark for every stroke. At the end of each hole, count the marks and write the score. Add the three scores, then swap cards and check each other’s maths."
    },
    {
      "goal": "Check a hole score and recognise when the score points to something worth practising.",
      "activity": "Ask a partner to describe three holes while you follow along on a practice card. Include a missing putt, a difficult hole that really did take six strokes and a point earned in a practice game. Which entry needs correcting? Which hole tells you what to practise?"
    },
    {
      "goal": "Choose a line on the final hole that suits the competition you’re playing.",
      "activity": "Imagine you can make a three, a four or a six on the last hole. First play it as stroke play. Then imagine your match-play opponent has already made four. Tell a teammate which line you’d take in each case and what an aggressive miss would cost."
    },
    {
      "goal": "Follow your child’s score and understand who checks the card after a round.",
      "activity": "Ask your child to talk you through a par four they played in five. Can you picture all five strokes? When they’re done, ask what they call that score. If it’s a competition, let them explain how they and their marker check the card."
    }
  ],
  [
    {
      "goal": "Set up five practice stations and give each player one useful piece of feedback.",
      "activity": "Walk your group through the five practice stations before anyone hits. Point out where partners stand at each one. At the bunker, work with one hitter at a time. Watch one shot, describe what the ball did and give the player one thing to try with the next ball."
    },
    {
      "goal": "Choose a putt, chip, bunker shot, iron or drive for the shot in front of you.",
      "activity": "Start a putter-length from the hole. Putt out, then move just off the green, chip on and putt out again. At the range, pick a landing spot for an iron and a wide fairway for your driver. Before each shot, tell your coach what you want the ball to do."
    },
    {
      "goal": "Use your usual miss to choose the station that will help your scoring.",
      "activity": "Pick the station that cost you the most strokes in your last practice round. Play two equal sets from the same spot. Count how many meet your target and write down your usual miss. Can you get one more ball on target or leave yourself a shorter next shot?"
    },
    {
      "goal": "Weigh the reward of a difficult shot against what you might have to play next.",
      "activity": "Play three short practice holes with one ball. Before each shot, pick a target and name the side where a miss would still leave you a shot. Hole out before you judge the choice. Would another route have left you an easier next putt or approach?"
    },
    {
      "goal": "Follow what your child is working on at each practice station.",
      "activity": "Let your child pick two stations. Before each turn, ask where they’re aiming. Afterwards, ask where the ball actually landed or stopped. If they can show you the difference, you’ve got something to talk about without needing to coach their swing."
    }
  ],
  [
    {
      "goal": "Run a partner game where golfers of different abilities both get a useful challenge.",
      "activity": "Set out two starting spots and one putting zone. Each partner gets three putts, taking turns, and both contribute to one team score. If nobody scores, bring the start closer. Before the next set, ask one of the players to explain how the pair earns a point."
    },
    {
      "goal": "Play a putting game with a teammate and choose a distance that works for both of you.",
      "activity": "Take three putts each. If the ball stops in the zone, your pair earns a point. Switch after every ball so you both get a go. Play again from the same spot and see if you can match or beat your first score."
    },
    {
      "goal": "Set a personal best you can fairly compare with your next set of putts.",
      "activity": "Putt six balls, mark how many finish in the zone and jot down where the others stop. Try six more from the same spot. Aim for one more in the zone. If you move the starting mark or change the target, start a new score."
    },
    {
      "goal": "Find out how your target or pace changes when the last ball counts.",
      "activity": "Putt six balls with one ball counting at a time. On the second set, imagine the last putt needs to finish inside the zone to tie your best. Pay attention to your target and pace on that last ball. What changed when the score mattered?"
    },
    {
      "goal": "Play a five-minute game your child can help shape.",
      "activity": "In a clear space at home, roll balls towards a towel. Take three turns each and count how many stop on it between you. Let your child decide whether to move the towel, play another round or call it a day."
    }
  ],
  [
    {
      "goal": "Make a practice card another coach can pick up and use.",
      "activity": "Make a station card another coach could use tomorrow. Sketch where players wait, write the words you’ll use to demonstrate the shot and say how a partner can tell whether it worked. Hand the card to a colleague and see if they can set it up."
    },
    {
      "goal": "Know where to look when you have a question before practice.",
      "activity": "Save three things you can find again: the team’s practice message, the Rules of Golf and your practice notes. Can you find where to meet, where a hole begins and how many putts you got inside your target last time?"
    },
    {
      "goal": "Keep practice notes clear enough for a teammate to set up the same drill.",
      "activity": "Write down your six-ball putting drill as if a teammate were borrowing it. Include where to stand, how big the target is and what counts as a good putt. Give them the note and see if they can set it up without your help."
    },
    {
      "goal": "Match a tournament question to the rule, event notice or shot data that answers it.",
      "activity": "For your next event, open the official rules, the organiser’s event notice and your own carry distances. Find the tie procedure, identify which club usually carries the front bunker and decide whom to ask about a disputed score."
    },
    {
      "goal": "Find the information your family needs before a practice or match.",
      "activity": "Save the current team notice, a junior golf parent guide and the official rules. Try finding three things: where families may watch, a question to ask after practice and what it means when a player says they won a hole."
    }
  ],
  [
    {
      "goal": "Finish practice with a next step each junior understands.",
      "activity": "Set up three short holes. Play the first one yourself so students can see the start, target and finish. Swap who plays and who watches. Before each golfer leaves, agree on one thing to try next week and how you’ll tell whether it helped."
    },
    {
      "goal": "Play a short hole, keep your own score and pick one shot to practise.",
      "activity": "Play a short hole with your coach. Pick a target, play the ball where it finishes and count your strokes until you hole out. Tell a partner your score and choose one shot you’d like another go at. Show them how you’ll practise it."
    },
    {
      "goal": "Use three holes to decide what deserves your next ten minutes of practice.",
      "activity": "Play three short holes and note which shot made the next one difficult. If the same miss shows up twice, build a six-ball game around it. Play a second set from the same spot and see whether you leave the next shot any easier."
    },
    {
      "goal": "Work out whether your target or your strike cost you a stroke under pressure.",
      "activity": "Play three holes as if you were in a competition. Tell your partner your target and safest miss before each shot. Afterwards, find one choice you’d keep despite a poor strike and one you’d change despite good contact. Try the new plan with one ball next practice."
    },
    {
      "goal": "Help your child choose something they’d enjoy working on next.",
      "activity": "Ask, “Which shot would you like to play again?” If your child wants another practice, let them pick the game. Agree on a time that works and ask what they’d like to be able to do by the end."
    }
  ]
];
