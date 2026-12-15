// Section IDs also identify saved quiz attempts. Keep the existing IDs stable.
const testId = 9;
sections[testId] = 'Golf Skills Test';
outlines[testId] = 'Take the 10-station test at the range and practice green. Print the instructions and scorecard before you go.';
sectionOrder.splice(sectionOrder.indexOf(7), 0, testId);

const testRoles = [
  ['Run a fair test for six juniors', 'Give each bay a group of three. One golfer hits five balls, one watches the first bounce and one records points. Both helpers stay behind the safety line. Rotate all three jobs after five shots. Show a sample shot and agree on the boundaries before starting. If you disagree about a visible miss, use the designated scorer’s call. If nobody could see the landing, mark it unseen and replay it. Save swing advice for the end.', 'Two players score 6 on irons. One missed short and the other missed right. Give the first a carry drill and the second an aiming drill. Ask each to describe what a better set of five would look like.'],
  ['Play your first skills test', 'Start with targets you can reach with a comfortable swing. Point to your target and say which club you chose. Carry means how far the ball flies before its first bounce. On the practice green, watch where the ball stops. A miss counts, and you still get to try the next shot.', 'Imagine your chip lands beside the hole and rolls four yards past. Record the finish. Try landing the next one sooner. After five shots, tell your partner which shot you would like to try again.'],
  ['Find a pattern in your misses', 'Use the same targets for all five shots unless the station lists a sequence. Mark each miss short, long, left or right. A low score tells you where to look. The marks tell you what to practise.', 'Four iron shots land short but roll into the target. Check carry with the next longer club during practice. Repeat the original test with the same targets and compare the first bounces.'],
  ['Test your choices under pressure', 'Choose the test layout before warming up. Name your club, intended landing area and safest side to miss. At the fifth attempt, ask the scorer how many points you need to beat your previous station score. Keep your normal routine and count the first try.', 'A 150-yard flag sits just beyond your usual carry. Choose a club that can reach the landing area on a normal strike. Afterwards, grade the plan and the strike separately. Identify a sound decision that produced a poor result or a risky decision that worked.'],
  ['Help your child make sense of the score', 'Ask the coach where you may watch. Let the player and scorer handle the test. The range score describes where the ball first lands. Around the green, a ball that stops close earns points. An up-and-down means getting the ball into the hole in two strokes or fewer from off the green.', 'If your child scores 3 on bunker shots and 8 on putting, try “Which shot would you like to show me?” Let them choose what to practise. Compare scores from the same setup and leave the coaching to the coach.']
];

// Each station has five attempts. The higher result takes priority.
const testStations = [
  ['Driver', 'Tee up. Choose a wide fairway between two range markers and agree on a narrower gap inside it. Estimate the farthest visible carry in yards separately.', 'Lands in the inner gap', 'Lands in the wider fairway'],
  ['Long approach', 'Use a hybrid, fairway wood or long iron off the mat. Pick a distant target with an inner and outer landing area.', 'First bounce inside the inner area', 'First bounce inside the outer area'],
  ['Iron accuracy', 'Play a mid-iron towards a nearer flag. Write down the yardage and use visible landing areas.', 'First bounce inside the inner area', 'First bounce inside the outer area'],
  ['Pitch shots', 'Use a wedge. Alternate two flags in this order: near, far, near, far, near. Try 30 and 50 yards, or choose two marked distances you can reach.', 'Lands in the inner area of the called target', 'Lands in its outer area'],
  ['Recovery shot', 'Imagine a branch ahead. With an iron, play a controlled, low shot towards a wide gap. Agree on a visible height reference for the initial flight before starting. Use an open range with no actual obstacle.', 'Starts low and lands in the gap', 'Meets just one of the two goals'],
  ['Short putting', 'Putt from one yard at five different spots around the cup. Mark each spot with a flat marker. Play one ball from each.', 'Holed', 'Misses but stops within half a yard'],
  ['Long putting', 'Putt from 5, 8, 10, 8 and 5 yards. Include an uphill and a downhill putt where possible. Mark the starts for next time.', 'Finishes within one yard', 'Finishes within two yards'],
  ['Chip and run', 'Chip from just off the green to a hole about 7 yards away. Choose a landing spot and allow for roll. Use the same lie each time.', 'Finishes within one yard', 'Finishes within three yards'],
  ['Greenside bunker', 'Use a designated practice bunker with a low lip. Play five similar lies to a flag about 10 yards away. Rake when the coach gives the all-clear.', 'Out and on the green within three yards', 'Out and on the green farther away'],
  ['Up and down', 'Choose five different starts off the green. Include a short chip, a longer pitch over a strip of grass and a shot from light rough where allowed. Play one ball per start. Count every stroke and stop after three.', 'Holed in one or two strokes', 'Holed in three strokes']
];

function stationTable(start) {
  const rows = testStations.slice(start,start+5).map(([title,setup,two,one],i)=>
    '<tr><th scope="row">'+(start+i+1)+'. '+title+'</th><td>'+setup+'</td><td>'+two+'</td><td>'+one+'</td></tr>'
  ).join('');
  return '<table class="stations"><thead><tr><th>Station</th><th>How to play</th><th>2 points</th><th>1 point</th></tr></thead><tbody>'+rows+'</tbody></table>';
}

function paperScorecard(){
  const rows=testStations.map(([title],i)=>
    '<tr><th scope="row">'+(i+1)+'. '+title+'</th><td></td>'+ '<td></td>'.repeat(5)+'<td> / 10</td><td></td></tr>'
  ).join('');
  return '<section class="test-sheet"><h2>TIS Golf · Player scorecard</h2>'+
    '<p>Player _____________________ Date __________ Scorer _____________________</p>'+
    '<p>Venue _____________________ Wind, surface and ball type ____________________</p>'+
    '<p>Write 0, 1 or 2 for each attempt. Add S for short, L for left, R for right or + for long. Mark an unavailable station N/A.</p>'+
    '<table class="paper-grid"><thead><tr><th>Station</th><th>Club / yards</th><th>1</th><th>2</th><th>3</th><th>4</th><th>5</th><th>Score</th><th>Usual miss</th></tr></thead><tbody>'+rows+'</tbody></table>'+
    '<p>Range ____ / 50 &nbsp; Green ____ / 50 &nbsp; Total ____ / 100 &nbsp; Partial ____ / ____</p>'+
    '<p>Best driver carry ______ yards &nbsp; Target markers and boundaries ____________________</p>'+
    '<p>______________________________________________________________________</p>'+
    '<h3>Mental game · fifth shot at each range station</h3>'+
    '<p>At stations 1–5, watch the fifth shot. Tick the routine if the player pauses, looks at the target and settles before swinging. Keep these checks separate from the shot score.</p>'+
    '<p>Named club and target &nbsp; □ □ □ □ □ &nbsp; &nbsp; Used usual routine &nbsp; □ □ □ □ □</p>'+
    '<p>Warm-up completed □ &nbsp; Waited safely □ &nbsp; Checked scores □ &nbsp; Left practice area tidy □</p>'+
    '<p>One decision I would repeat ______________________________________________</p>'+
    '<p>Next drill ______________________ Target ____________ Retest date _____________</p></section>';
}

function skillsTest(role){
  const [goal,lesson,example]=testRoles[role];
  return '<p class="lead">'+goal+'</p><p>'+lesson+'</p><p>'+example+'</p>'+
    '<p><a class="link" href="TIS-Golf-Skills-Test.pdf" download>Download printable test and scorecard</a></p>'+
    '<div class="test-pack"><section class="test-sheet"><h2>TIS Golf · Range and green test</h2>'+
    '<p><strong>10 stations · 5 attempts each · 100 points</strong></p>'+
    '<p>Bring clubs, range balls, five short-game balls, flat markers, a cord marked in yards, pencils and one card per golfer. Allow two practices of 45–60 minutes, one for each area. Start each with a five-minute warm-up and a few unscored shots.</p>'+
    '<h3>Set up before anyone swings</h3>'+
    '<p>Use posted yardages and existing range targets. Ask staff to confirm the distances. Pick a small target green inside a larger marked area, or use four visible landmarks for the outer edges and a smaller patch inside. Agree where the ball must first land. Draw the boundaries on the card. Stay behind the range line at all times.</p>'+
    '<p>Choose reachable targets before scoring. Keep the same clubs available, targets, starts and ball type for a fair retest. Record changes in wind or surface. Only one golfer swings in each bay. Keep observers behind the waiting line. Stop if someone enters the hitting area.</p>'+
    '<h3>Driving range · 50 points</h3>'+stationTable(0)+
    '<p>Judge the first landing. A ball that rolls into the target after landing short scores for where it landed. Use the same observer for each set. Replay only if the landing could not be seen. If targets cannot be judged fairly, move to a clearer target before starting.</p></section>'+
    '<section class="test-sheet"><h2>TIS Golf · Short game and scoring</h2>'+
    '<p>Check where the facility permits chipping, pitching and bunker play. Use separate areas for putting and airborne shots. Keep everyone clear until play stops. Measure from the cup to the resting ball with the marked cord after the shot.</p>'+
    '<h3>Practice green and short-game area · 50 points</h3>'+stationTable(5)+
    '<h3>How to score</h3><p>A holed chip, long putt or bunker shot earns two. Give the highest score earned on each attempt. A ball on a boundary earns the higher score. Give zero if neither target is met. Count every miss. At station 10, score each hole once. A ball still out after three strokes scores zero.</p>'+
    '<p>For example, five chips that finish 2, 4, 1, 3 and 0.5 yards from the cup earn 1 + 0 + 2 + 1 + 2 = 6 out of 10. Add all ten station scores for a total out of 100.</p>'+
    '<p>No bunker or permission to pitch? Mark unavailable stations N/A and report points out of 10 times the number of stations played. Nine completed stations give a possible 90. Compare only matching stations.</p>'+
    '<h3>What to practise next</h3><p>Compare the fifth shot with earlier ones. On the card, record target choice and routine separately from results. Ask which miss happened most. Choose one drill and one measurable goal, such as getting three of five chips within one yard. Repeat the same test after two or three practices.</p></section>'+
    paperScorecard()+'</div>'+
    '<details><summary>How we designed the TIS test</summary><p>These are school practice targets. The station distances, scoring and cutoffs were designed for TIS. Use each player’s first card as their starting point.</p>'+
    '<ul><li><a href="https://peap.tamu.edu/golf/">Texas A&amp;M</a> assesses putting, chipping and short irons.</li>'+
    '<li><a href="https://web-app.usc.edu/soc/syllabus/20231/49848.pdf">University of Southern California</a> includes an in-class demonstration of golf skills.</li>'+
    '<li><a href="https://researchportal.bath.ac.uk/files/158145344/Vine_Moore_Wilson_2011_.pdf">University of Exeter researchers</a> studied putting under pressure.</li>'+
    '<li><a href="https://www.research.ed.ac.uk/files/319739454/Bro_kaEtalIJGF2023WhichSpecificGolfSkills.pdf">Junior golf study hosted by the University of Edinburgh</a> assessed putting, short shots, approaches and driving.</li></ul></details>';
}

quizBank[testId] = [
  [
    ['Six players share two bays. Who should be in each hitting area?', ['A hitter and scorer','One hitter','A hitter and observer','All three juniors'],1,'Both helpers watch from behind the safety line.'],
    ['Nobody saw an iron shot land. What should the scorer do?', ['Give one point','Use its final position','Mark it unseen and replay it','Count it as a miss'],2,'A hidden landing cannot be judged. A visible miss still counts.'],
    ['An iron lands on the line around the inner target. How many points does it earn?', ['Two','One','Zero','Replay it'],0,'A boundary earns the higher score.'],
    ['The bunker is closed. What is the highest possible score for the other nine stations?', ['100','95','80','90'],3,'Each completed station offers ten points. Mark the bunker N/A.'],
    ['Two juniors score six with irons. One misses short and one right. What should you do next?', ['Give both a putting game','Work on carry with the first and aim with the second','Change both grips','Give both longer clubs'],1,'Their scores match but the misses point to different skills.']
  ],
  [
    ['What should you tell your partner before a range shot?', ['Your best score','Your last miss','Your club and target','Your total number of clubs'],2,'Naming both gives you a plan for the shot.'],
    ['Your iron lands outside both targets and rolls into the middle. How many points does it earn?', ['Zero','One','Two','Three'],0,'Iron shots are scored where they first land.'],
    ['Your chip stops two yards from the cup. How many points do you get?', ['Zero','Two','Three','One'],3,'A chip beyond one yard but within three earns one point.'],
    ['You hole a short putt. How many points do you earn?', ['One','Two','None','Five'],1,'A holed short putt earns the full two points.'],
    ['You hit a shot and see it miss the whole target. What do you do?', ['Keep trying until you hit it','Count the next shot twice','Write zero and get ready for the next ball','Leave the box empty'],2,'A visible miss uses one attempt.']
  ],
  [
    ['Your iron shots land short and roll onto the target. What should you test after the station?', ['Carry with the next longer club','A smaller putting target','The same club’s longest rollout','A higher tee for driver'],0,'Check the first landing to see whether the extra club helps.'],
    ['Your five chip scores are 2, 1, 0, 1 and 2. What goes in the station total?', ['4','5','6','7'],2,'Add all five attempts, including the zero.'],
    ['What should you keep the same to compare two wedge tests?', ['Only the last target','The targets and the order you play them','Only the scorer’s name','Only the number of clubs'],1,'Repeat the near and far sequence under similar conditions.'],
    ['A bunker shot gets out and stops on the green four yards away. What does it earn?', ['Zero','Two','A replay','One point'],3,'It stayed on the green but finished outside three yards.'],
    ['You missed four shots to the right. What should you record beside the points?', ['S','L','R','+'],2,'R marks a right miss. Look for repeated marks before choosing a drill.']
  ],
  [
    ['You need two points on the final drive. Which landing earns them?', ['The longest shot outside the gap','A first bounce inside the inner gap','Any ball in the wide fairway','A ball rolling back into the gap'],1,'The first landing decides accuracy. Distance is recorded separately.'],
    ['A recovery shot starts low but misses the gap. What does it earn?', ['Zero','Two','One','A replay'],2,'It met one of the two conditions.'],
    ['You hole a chip on your first stroke at station ten. How do you score that attempt?', ['Two points','One point','Zero','Play another chip'],0,'One or two strokes earn full points.'],
    ['Your usual carry falls short of the target. Which plan gives you the best chance of a normal strike reaching it?', ['Count on extra roll','Aim at the front edge with the same short club','Rely on your longest ever shot','Choose a club with enough usual carry'],3,'The first bounce matters, so plan around normal carry.'],
    ['You called the target, used your routine and missed both iron targets. How should you record it?', ['Give one shot point for planning','Zero shot points and both routine checks','Ignore the routine checks','Replay the shot'],1,'Preparation and execution are recorded separately.']
  ],
  [
    ['Where should you stand while a junior plays the test?', ['Inside the next bay','Behind the cup','In the viewing area the coach identifies','Beside the player'],2,'The coach can show you a place clear of swings and balls.'],
    ['Your child says they got up and down with a chip and a putt. How many strokes did they take?', ['Two','One','Three','Four'],0,'The chip was their first stroke and the putt was their second.'],
    ['The bunker was unavailable. What does N/A on the scorecard mean?', ['Five missed shots','An extra ten points','A failed station','That station was left out of the total'],3,'The possible score reflects only the stations played.'],
    ['Your child is disappointed with their bunker score. What could you ask?', ['“Who scored the most?”','“Which shot would you like to show me?”','“Why didn’t you change your swing?”','“Did you beat your teammate?”'],1,'Let your child choose which shot to talk about.'],
    ['Which earlier result is most useful for checking progress?', ['A friend’s best round','A test with bigger targets','Their own result on the same setup','Their longest drive alone'],2,'Comparable targets and starts make progress easier to see.']
  ]
];
