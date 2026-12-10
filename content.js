const roles = ['New Coach','New Player','Intermediate Player','Advanced Player','Parent'];
const sections = ['Introduction','Developing Team Values','Mental Game of Golf','Scoring','On-Course Progression','Games to Lower Stress','Resources','Conclusion'];
const outlines = ['Welcome, golf history and your first challenge.','Team culture, the first team practice, team selection and working with families.','Choose a target, reset after a mistake and prepare for the next shot.','Counting strokes, recording holes and understanding competition formats.','Scoreboard, putting, shots around the green, the scoring zone, iron swing and driver swing.','Partner challenges, personal bests and adjusting difficulty.','Rules, coaching references and practice resources.','A practical challenge and reflection for your next session.'];
const sources = {
 rules:['The R&A · Rule 1','https://www.randa.org/rog/the-rules-of-golf/rule-1'],
 score:['The R&A · Rule 3','https://www.randa.org/rog/the-rules-of-golf/rule-3'],
 history:['National Library of Scotland · Early golf','https://www.nls.uk/collections/stories/sports-and-recreation/early-moments-in-scottish-golf/'],
 articles:['USGA · The 1744 articles','https://www.usga.org/rules-hub/rules-modernization/text/a-brief-history-1744-to-present.html'],
 junior:['PGA of America · Junior coaching','https://www.pga.com/pga-coaching-center-at-pga-frisco/golf-programs/junior-golfers'],
 strategy:['PGA of America · Course management','https://www.pga.com/story/3-easy-course-management-tips-that-will-change-your-golf-game']
};
const lessons = [
['Lead six beginners through a mini-hole so each can show where to start, when to play and how to count.',
'Set up one short putting lane with a start marker, a cup and a waiting line clear of the stroke and ball path. Use one ball and one putter. Say, “Watch where I start, what I count and where I finish.” Count aloud, including the tap-in. Ask a student to point to the start and explain the finish.',
'Six students arrive, including two first-timers. Assign a player, a counter behind the line and an observer who explains the start and finish. Rotate all six through the jobs. Only the player holds the putter. If anyone enters early, pause play and rehearse the release signal.',
'Play, Count, Explain','Watch one thing per turn. If a student forgets to count the tap-in, say, “Play it again and say the number as the ball drops.” Success means all six wait for the signal, begin at the marker and count their final stroke. Give another turn to anyone who misses a step.'],
['Play a mini-hole from start to finish and report your own score.',
'A putter is the club you use to roll the ball. A putt is the shot. Find the start marker and the cup. Wait for the coach’s signal, then roll the ball towards the cup. Continue from where it stops. Count aloud until the ball drops. Even a tap-in counts as one stroke.',
'Your first putt rolls past the cup. Walk to the ball when the lane is clear. If your next putt drops, call “two.”',
'Call Your Score','Play from three starting spots, beginning one putter-length away. Your partner counts silently while you call your score. Swap after each hole. Earn a point whenever your count matches your partner’s. Aim for three counting points.'],
['Look over three holes and choose one shot that’s worth practising next.',
'Record the score and answer one question after each hole. Which shot left a difficult next shot? “My first putt stopped two metres short” gives you a job to practise. A common mistake is training the most frustrating shot before checking how often it happened.',
'On holes one and three your first putts stop two and three metres short. On hole two you miss the fairway but recover. The drive may stick in your memory. Those two long putts that came up short tell you what to practise first: pace.',
'Find the Repeat','Write one observation per hole. Circle a repeated problem or collect three more observations. To work on those long putts, start six balls six metres from the cup. Count finishes within one metre. Repeat from the same spot. Aim for one more in the zone, or repeat six of six.'],
['Pick a line on the last tee and explain how the score and the format affect your choice.',
'Regular stroke play rewards the lowest total. Match play counts holes won, lost or tied. With an opponent already in for four, three wins the hole, four ties and five or six loses. The cost of a miss depends on the format.',
'On a short par four, ten simulated holes on the wide route produced one three, eight fours and one five (average 4.0). The direct route produced four threes, three fours and three sixes (average 4.2). These are illustrative results.',
'Same Hole, Different Job','Choose a route for the lowest average, then for a situation where only an outright win helps. Finally, let a tie send you to extra holes. Defend each choice with a number and the cost of a miss. Wide leads on average. Direct produced more wins against four. The value of a tie depends on your chances in extra holes.'],
['Prepare a child for team practice and invite them to talk about what they learned.',
'The teeing area is where you start a hole, between the tee markers and up to two club-lengths behind them. The green is the closely cut area around the cup. A putt rolls the ball. Read the team message together. Check the meeting point, equipment and viewing arrangements. At practice follow the coach’s directions about where to stand.',
'Your child says, “Everyone was better than me.” Try, “That sounds like a tough first day. What was it like playing with your partner?” Give them time if they would prefer a quiet ride.',
'Before and after the first practice','Have your child explain where to meet and what to bring. If you’re unsure about equipment, check the coach’s message together. Afterwards ask, “Which game would you play again?” Success means they know the arrival plan and can choose whether to share a moment.']
];
// Each question has four choices, the correct zero-based index and feedback.
const quizzes = [
[
['What should students watch in the demonstration?',['Grip, stance and finish','Start, stroke count and finish','Speed, slope and break','Score, ranking and time'],1,'They’ll need to know where to start, how to keep score and when they’ve finished the hole.'],
['A student enters the lane early. What comes first?',['Ask the counter to watch','Move the marker','Finish the turn','Pause and clear the lane'],3,'The lane must be clear before play resumes.'],
['A player forgets to count a tap-in. What do you say?',['Say the number as the ball drops','Try fewer putts','Watch the fastest player','Move closer'],0,'Saying “three” as the tap-in drops helps the player remember that last stroke.'],
['How can you tell a beginner is ready to play the hole on their own?',['Ask whether it was clear','Repeat the word tee','Point to the start and explain the finish','Name a favourite club'],2,'The student demonstrates understanding independently.'],
['What would you want to see before moving the group on?',['Everyone holes in two','Everyone waits, starts correctly and counts the final stroke','The group agrees on the lowest score','The leader demonstrates twice'],1,'The target covers safe turns, the start and counting.']
],[
['What is the marked start of a hole?',['Putting green','Cup','Teeing area','Putting lane'],2,'The teeing area is the start.'],
['Your putt goes past. Where do you play next?',['Where it stopped','Start marker','Edge of the cup','Beside your partner'],0,'Continue from the ball’s new position.'],
['Your first putt goes past the hole. Your second stops on the lip. You tap in. What did you score?',['One','Two','Four','Three'],3,'Two putts left you on the lip. The tap-in was your third stroke.'],
['Your partner is collecting a ball. What do you do?',['Change angle','Wait for a clear lane and signal','Start closer','Play behind the marker'],1,'A clear lane and the signal start your turn.'],
['Four putts, correctly counted. What do you earn?',['Four game points','A replay','One counting point','A move back'],2,'The game awards a point for accurate counting.']
],[
['Which note suggests a clear practice task?',['First putt two metres short','Putting felt awkward','Difficult green','Need a lower score'],0,'It identifies shot, direction and size of miss.'],
['You leave two long putts well short. What would you practise next?',['Tee height','Recovery shots','Distance control on long putts','Tap-ins'],2,'Both putts came up short, so start by working on pace.'],
['Three different misses appear once each. What next?',['Train the most frustrating','Collect three more observations','Train all as putting errors','Use the highest score alone'],1,'More observations can reveal a repeat.'],
['Three of six finish in the zone. Which meets the next target?',['Two from closer','Three from the same spot','Three from farther','Four from the same spot'],3,'One more ball reached the same zone.'],
['Why repeat the same setup?',['Guarantee improvement','Avoid breaking putts','Compare the same task','Set an official score'],2,'Keeping distance and zone fixed makes sets comparable.']
],[
['In stroke play, which line gave you the better average score?',['Direct for its threes','Wide at 4.0','Direct for zero fives','Wide because four always wins'],1,'4.0 is lower than 4.2.'],
['You must beat four outright. Which comparison counts?',['Eight fours versus three','Zero sixes versus three','Four threes versus one','4.2 versus 4.0'],2,'Only the threes beat four.'],
['Opponent makes four. How do your five and six compare in match play?',['Both lose the hole','Six loses two holes','Five ties','Both add a penalty'],0,'Both outcomes lose this hole.'],
['A tie sends you to extra holes. What else matters when you’re deciding which line to take?',['Which practice round came first','Ball number','Longest drive','Chance of winning extra holes'],3,'That chance gives the tied outcome its value.'],
['You choose wide for its average and score five. What follows?',['Direct was definitely better','The result fits the observed range','The averages are equal','Wide can never meet the goal'],1,'You also made a five taking the wider line in practice.']
],[
['Your child reached the green. Where are they?',['Meeting point','Starting markers','Practice bay','Closely cut area around the cup'],3,'The green surrounds the cup.'],
['You’re unsure whether clubs are provided for practice. Who can confirm?',['Borrow a full set immediately','Confirm with the coach','Assume a putter is required','Use another school’s list'],1,'The organiser knows the session arrangements.'],
['Which question invites reflection?',['Which game would you play again?','Who scored lowest?','Who beat you?','Did you fix your swing?'],0,'Your child can choose the experience to discuss.'],
['Where should you watch at an unfamiliar range?',['Beside the ball','Closest empty bay','Where the venue or coach directs','Where the target is clearest'],2,'The venue and session determine the viewing area.'],
['Your child wants quiet on the way home. What fits?',['Compare scores','Review each miss','Ask for a technical improvement','Leave the invitation open'],3,'Giving them time keeps the invitation low-pressure.']
]];
const skills = [
['Mental game','Demonstrate a missed putt, breathe, step back and name your next target. Partners watch for the reset. Ask “What are you aiming at now?”','Call a target before three shots. Earn one point each time you remember.','After a miss, step back and pick your next target. Ask a partner if you remembered on four of your next five shots.','Draw a match situation. Tell your partner where you’re aiming and which side gives you room to miss. After the shot, decide whether you’d pick that line again.','Ask your child which cue helps them reset. Let them demonstrate it.'],
['Putting','Use three separate lanes for six students in pairs. Observers call short, in or long. After three short finishes, ask for enough pace to reach the front of the zone.','Park two of three putts inside a large zone.','Measure the distance left from three starts. Try to reduce the middle result on set two.','Play six long putts and hole out. Pick a finish zone before each and count three-putts.','Mark a target and let your child choose the distance for a five-minute game.'],
['Chipping','Demonstrate a chip onto a towel. Ask the observer where the first bounce landed.','Land the first bounce on a large towel and watch the rollout.','Keep a landing spot fixed and compare two clubs. Predict which finishes closer on four of six attempts.','Play low and high from the same lie. Compare the remaining putts before a one-ball replay.','Help mark a landing target. Ask where the ball bounced first.'],
['Sand play','Use a practice bunker with one hitter and everyone else clear. Mark a line and demonstrate sand entry. Give feedback on where the club entered.','Count how many of five shots clear a shallow lip into the designated area.','Earn one point for escaping and another for staying on the green. Track which is harder.','Compare a direct line to the flag with a wider landing area. Include the next putt.','Wait where the coach directs. Ask what changed on the attempt that cleared the lip.'],
['Iron swing','Choose two distant range markers. Watch the starting direction. Ask the player to show their aim before the next ball.','Start three balls through a wide window between markers.','Count first landings inside a chosen carry band. Record short and long misses separately.','Use recent carry distances to choose clubs for front, middle and back flags. Score the choice and strike separately.','Invite your child to show you the target window before practice begins.'],
['Driver swing','Define a fairway between existing range targets. After five shots ask where most finished.','Count drives that finish between two wide targets.','Record five drives as left, centre or right. Adjust aim once and compare the next five.','Compare driver and a shorter club on a simulated tight hole. Decide when extra distance justifies the risk.','Ask which target your child chose and what they noticed about where the balls finished.']
];
