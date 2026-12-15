// Section IDs also identify saved quiz attempts. Keep the existing IDs stable.
const testId = 9;
sections[testId] = 'Golf Skills Test';
outlines[testId] = 'Work in pairs at six stations. Print one scorecard per pair and play five shots each at every station.';
sectionOrder.splice(sectionOrder.indexOf(7), 0, testId);

const testRoles = [
  ["Set up three pairs", "Start one pair at each range station. Show everyone the inner and outer targets using flags or other visible markers. Have both partners score a demonstration shot before starting. Rotate together when both players have finished. Repeat on the green, keeping chips clear of putting lines.", "If two observers score the same shot differently, point out the first bounce and the nearest boundary. Agree on the score before the next shot."],
  ['Play your first skills test', 'Start with targets you can reach with a comfortable swing. Point to your target and say which club you chose. Carry means how far the ball flies before its first bounce. On the practice green, watch where the ball stops. A miss counts, and you still get to try the next shot.', 'Imagine your chip lands beside the hole and rolls four yards past. Record the finish. Try landing the next one sooner. After five shots, tell your partner which shot you would like to try again.'],
  ['Find a pattern in your misses', 'Use the same targets for all five shots unless the station lists a sequence. After your turn, describe each miss as short, long, left or right. A low score tells you where to look. The marks tell you what to practise.', 'Four iron shots land short but roll into the target. Check carry with the next longer club during practice. Repeat the original test with the same targets and compare the first bounces.'],
  ['Test your choices under pressure', 'Choose the test layout before warming up. Name your club, intended landing area and safest side to miss. At the fifth attempt, ask the scorer how many points you need to beat your previous station score. Keep your normal routine and count the first try.', 'A 150-yard flag sits just beyond your usual carry. Choose a club that can reach the landing area on a normal strike. Afterwards, grade the plan and the strike separately. Identify a sound decision that produced a poor result or a risky decision that worked.'],
  ['Help your child make sense of the score', 'Ask the coach where you may watch. Let the player and scorer handle the test. The range score describes where the ball first lands. Around the green, a ball that stops close earns points.', 'If your child scores 3 on chipping and 8 on putting, try “Which shot would you like to show me?” Let them choose what to practise. Compare scores from the same setup and leave the coaching to the coach.']
];
const pairStations = [
 ['Driver','Tee up. Aim down the middle of the marked fairway.','Inner fairway','Outer fairway'],
 ['150-yard shot','Choose a club to reach the 150-yard target.','Inner zone','Outer zone'],
 ['50-yard pitch','Pitch to the 50-yard target.','Inner zone','Outer zone'],
 ['Short putt','Putt from five spots around the hole, 1 yard away.','Holed','Within ½ yard'],
 ['Lag putt','Putt from 5, 8, 10, 8 and 5 yards, in order.','Within 1 yard','Within 2 yards'],
 ['Chip','Chip from the same spot just off the green, 7 yards from the hole.','Within 1 yard','Within 3 yards']
];
function partnerGrid(letter){
 return '<h3>Player '+letter+' _______________________ &nbsp; Observer _______________________</h3>'+
 '<table class="paper-grid" aria-label="Player '+letter+' scores"><thead><tr><th>Station</th>'+[1,2,3,4,5].map(n=>'<th>Shot '+n+'</th>').join('')+'<th>Points</th></tr></thead><tbody>'+
 pairStations.map(([name],i)=>'<tr><th scope="row">'+(i+1)+' · '+name+'</th>'+'<td></td>'.repeat(5)+'<td>____ / 10</td></tr>').join('')+
 '</tbody></table><p class="totals">Range (1–3) _____ / 30 &emsp; Green (4–6) _____ / 30 &emsp; Total _____ / 60</p>';
}
function skillsTest(role){
 const [goal,lesson,example]=testRoles[role];
 return '<p><a class="link" href="TIS-Golf-Skills-Test.pdf?v=pairs6" download>Print-ready partner scorecard (PDF)</a></p>'+
 '<p class="lead">'+goal+'</p><p>'+lesson+'</p><p>'+example+'</p>'+
 '<p>Before you start, have the coach identify the centre strip and wider fairway for driver and two nested targets around each flag. Use existing range markers. Stay behind the hitting line and never walk out onto the range. On the green, use a cord marked in yards to check close calls. Chip only in a designated area.</p>'+
 '<div class="test-pack"><section class="test-sheet"><h2>TIS Golf · Partner scorecard</h2>'+
 '<p><b>Date</b> ______________ &emsp; <b>Location</b> _____________________ &emsp; <b>30 shots each</b></p>'+
 '<p><b>Player</b> · Play five shots at one station. <b>Observer</b> · Stay clear of the swing behind the player, watch every shot and write down the points straight away. Read out the subtotal, then swap roles. Move on together once both players have finished.</p>'+
 '<table class="stations"><thead><tr><th>Station</th><th>Five shots each</th><th>2 points</th><th>1 point</th></tr></thead><tbody>'+
 pairStations.map(([name,setup,two,one],i)=>'<tr><th scope="row">'+(i+1)+' · '+name+'</th><td>'+setup+'</td><td>'+two+'</td><td>'+one+'</td></tr>').join('')+
 '</tbody></table><p><b>Range (1–3)</b> · Confirm both target boundaries before hitting. Score the first bounce. <b>Green (4–6)</b> · Score where the ball stops. A holed shot earns 2.</p>'+
 '<p>Award the highest score earned, including on a boundary. Write <b>0</b> for a miss or a ball outside both zones. Replay only if the observer lost sight of the ball and could not score it.</p>'+
 partnerGrid('A')+partnerGrid('B')+'</section></div>'+
 '<p>For example, five chips finishing 2, 4, 1, 3 and ½ yards from the hole earn 1 + 0 + 2 + 1 + 2 = 6 out of 10. Pick one station to practise and repeat it with the same targets next time.</p>'+
    '<details><summary>How we designed the TIS test</summary><p>These are school practice targets. The station distances, scoring and cutoffs were designed for TIS. Use each player’s first card as their starting point.</p>'+
    '<ul><li><a href="https://peap.tamu.edu/golf/">Texas A&amp;M</a> assesses putting, chipping and short irons.</li>'+
    '<li><a href="https://web-app.usc.edu/soc/syllabus/20231/49848.pdf">University of Southern California</a> includes an in-class demonstration of golf skills.</li>'+
    '<li><a href="https://researchportal.bath.ac.uk/files/158145344/Vine_Moore_Wilson_2011_.pdf">University of Exeter researchers</a> studied putting under pressure.</li>'+
    '<li><a href="https://www.research.ed.ac.uk/files/319739454/Bro_kaEtalIJGF2023WhichSpecificGolfSkills.pdf">Junior golf study hosted by the University of Edinburgh</a> assessed putting, short shots, approaches and driving.</li></ul></details>';
}
