// Route 9 remains the practical test. Existing lesson URLs stay unchanged.
const etiquetteId = 10;
sections[etiquetteId] = 'Golf Etiquette';
outlines[etiquetteId] = 'Keep others safe, give golfers room to play and leave the course ready for the next group.';
sectionOrder.splice(sectionOrder.indexOf(1)+1, 0, etiquetteId);

const etiquetteLessons = [
 [
  'Teach your group where to wait, when to stop and how to look after the practice area.',
  ['Show them where to stand','Before clubs come out, point to the hitting bay and the waiting line. Walk the group through the space a club travels on the backswing and follow-through. Ask one student to show where the observer stands, behind the line and well clear of the club. Check the bays on both sides.'],
  ['Give everyone a job','For six juniors, use three pairs in three supervised bays. One player hits five balls. The observer watches each shot in silence and records it. Both put clubs down before changing roles. Nobody goes onto the range to collect a ball. If a shot is heading towards someone, call “Fore!” immediately.'],
  ['When a player steps forward','An observer walks towards a loose ball while a teammate gets ready to swing. Call “Stop. Clubs down.” Wait until everyone has stopped. Move the observer back and ask them to show you where they’ll watch from. Give one clear cue, such as “Stay behind this line until we swap.”'],
  ['Finish on the green','Show how to walk around the route a putt will take and keep your shadow off the ball. After bunker practice, have the group smooth footprints and club marks with a rake. Follow the club’s instructions for returning it. If someone laughs at a missed putt, step in calmly. Try “We all miss. Give your teammate space to finish.”'],
  ['Rehearse the changeover','With clubs put away, let each pair practise switching roles twice. You’re ready to start when every observer waits behind the line and every pair waits for the stop signal before switching.']
 ],
 [
  'Play your first hole knowing where to stand, when to speak up and what to tidy before you leave.',
  ['Before anyone swings','Wait well to the side, behind the ball and out of reach of the club. On the range, stay behind the waiting line. When it’s your turn, check that the group ahead is beyond the reach of your best shot. If you can’t see where your ball might land, wait until you know it’s clear.'],
  ['When to shout','Your drive curves towards another fairway where people are walking. Shout “Fore!” loudly straight away. It warns people that a ball may be coming their way. You don’t need to wait for the ball to land.'],
  ['When a friend is putting','The green is the closely cut grass around the hole. The path your friend wants the ball to roll along is their line of putt. Walk around that path. Stand still, keep your shadow clear and pause your conversation while they putt. If they miss, give them time to finish. Save swing tips for when they ask.'],
  ['Leave the hole ready','A bunker is a sandy area. Once you’re out, rake the footprints and marks you made. A pitch mark is a dent left when a ball lands on the green. Ask someone to show you how to repair it. When everyone has finished, take your bag and leave the green before writing down scores.'],
  ['Walk a hole with a partner','Without swinging, show your partner a safe place to wait, point out their putting line and walk around it. Then show where you’ll leave the green. Swap roles and try all three without a reminder.']
 ],
 [
  'Keep up with the group ahead by getting ready earlier and taking care of the course as you go.',
  ['Find where time slips away','If you only start choosing a club when it’s your turn, the whole group waits. While someone else plays, quietly check the distance and choose a club from a safe spot. Stay still while they swing. Never move into their shot or hit towards a group within range.'],
  ['Play ready golf','In stroke play you count strokes over the round. If the player farther from the hole is still choosing a club, you can play first when it’s safe and you won’t distract anyone. Say “I’m ready. Shall I go?” If they’ve already started preparing to swing over the ball, let them play.'],
  ['Save a walk across the green','You’ve left your bag in front of the green and the next tee is behind it. Now everyone waits while you walk back. Next time, leave it off the green on the way to the next tee. Walk around putting lines and record scores after your group leaves the green.'],
  ['Repair what you leave behind','For a pitch mark, insert a repair tool just outside the dent and gently push the edges towards the centre. Work around it, then smooth it with the putter. Lifting from underneath can tear the roots. For a divot, the patch of turf cut by an iron, follow the club’s directions on replacing turf or filling the scar.'],
  ['Track three practice holes','Give yourself one tick per hole for having your club ready and one for leaving your bag by the exit. Aim for five out of six. If you miss a tick, name the delay and change one habit next time.']
 ],
 [
  'Choose when to play first and when to wait, even with a group pressing from behind.',
  ['Stroke play · Rule 6.4b','After everyone has teed off, the ball farther from the hole normally goes first. In stroke play, ready golf lets you play out of turn safely. If another player is ready and has indicated they want their turn, generally wait. Never agree to change the order to give someone an advantage, such as showing another player how a putt curves.'],
  ['Singles match play · Rule 6.4a','In a match you compete hole by hole. Your opponent is farther away but needs time to get a club. Ask “Would you like me to go ahead to save time?” Wait for agreement. If your opponent invites you to play first to save time, they give up the right to cancel that stroke once you play.'],
  ['If someone plays out of turn','In match play, without that agreement, the opponent can let the stroke stand or promptly cancel it before either player makes another stroke. There’s no automatic penalty. If cancelled, the player must play again from the previous spot when it’s their turn. Make your decision clear right away.'],
  ['A group is waiting · Rule 5.6b','Your group is behind, but the landing area is hidden. Confirm it’s clear before hitting. Save time by choosing your club and target while you wait. The Rules recommend taking no more than 40 seconds once it’s your turn and you can play without interference, usually less. Check the event’s pace policy for its specific timings.'],
  ['Play both formats','With a partner, set up two putts at different distances. The closer player is ready first. Rehearse stroke play, then singles match play. Switch roles and repeat. Aim for four clear decisions in four turns, with agreement before playing out of turn in the match.']
 ],
 [
  'Follow your child’s group safely and encourage them while they make their own decisions.',
  ['Before the first tee','Ask the organiser where spectators can walk, whether you can speak to players and where to meet afterwards. Each event sets its own spectator policy. A parent watching from the side has a different role from someone officially allowed to carry clubs and advise a player as a caddie.'],
  ['Where to watch','Stay in the spectator area, away from swings and places a ball may land. Silence your phone. Stop walking and talking when anyone gets ready to play. Near the hole, keep your shadow off the ball and the path of the putt. If you see a ball heading towards people, shout “Fore!” immediately.'],
  ['When your child looks over','Your child holds up two clubs. It’s tempting to point. In an individual competition, Rule 10.2a restricts who a player can ask for advice. As a spectator, leave club choice, aim and swing tips to the player and their permitted support. For a rules question, help locate an official if allowed.'],
  ['After a tough hole','A small smile can be enough. If the event allows encouragement, applaud good shots from everyone. Afterwards try “Would you like to talk about the round or get a snack first?” Give your child time to decide.'],
  ['Make a plan together','Before the next event, agree on where you’ll watch, how you’ll show support and where you’ll meet. Check all three against the organiser’s instructions. You’re ready when your child knows what to expect without looking to you for shot advice.']
 ]
];
const etiquetteLinks = [
 ['The R&A · Rule 1.2, conduct','https://www.randa.org/rog/the-rules-of-golf/rule-1'],
 ['The R&A · Rule 5.6, pace','https://www.randa.org/rog/the-rules-of-golf/rule-5'],
 ['The R&A · Rule 6.4, playing order','https://www.randa.org/rog/the-rules-of-golf/rule-6'],
 ['The R&A · Rule 10.2, advice','https://www.randa.org/rog/the-rules-of-golf/rule-10'],
 ['USGA · Pace of play','https://www.usga.org/pace-of-play-resource-center/tips-and-suggestions-for-improving-pace-of-play.html'],
 ['USGA · Repairing ball marks','https://www.usga.org/content/usga/home-page/articles/2018/07/repairing-ball-marks--5-things-every-golfer-should-know-.html'],
 ['AJGA · Example spectator policy','https://www.ajga.org/player-policies/spectator-code-of-conduct']
];
function etiquettePage(r){
 const [goal,...parts]=etiquetteLessons[r];
 const activity=parts.pop();
 const refs=[[0,4],[0,4,5],[0,1,2,4,5],[0,1,2],[0,3,6]][r];
 return '<p class="lead">'+goal+'</p><p>Golf etiquette means looking out for other people and caring for the course. Rule 1.2 describes these responsibilities. The examples below show ways to put them into practice.</p>'+
 parts.map(([title,body])=>'<h2>'+title+'</h2><p>'+body+'</p>').join('')+
 '<article><h3>'+activity[0]+'</h3><p>'+activity[1]+'</p></article><p>'+refs.map(i=>'<a href="'+etiquetteLinks[i][1]+'">'+etiquetteLinks[i][0]+'</a>').join(' · ')+'</p><h2>Check your understanding</h2><div id="quiz"></div>';
}
quizBank[etiquetteId]=[
 [
 ['Before handing out clubs, how can you check that everyone knows where to wait?',['Ask who has played before','Have each observer show their waiting spot','Ask the players to name their first club','Put a bag beside each mat'],1,'A demonstration lets you check the space around each swing.'],
 ['An observer reaches for a loose ball in the hitting area. What do you say first?',['Leave that ball for later','Watch your partner’s shot','Switch with your partner','Stop. Clubs down.'],3,'Stop all swings before moving anyone.'],
 ['Six juniors have three bays. How can all six stay involved?',['Pair each hitter with an observer who records shots','Let three hit while three retrieve balls','Have two players swing together in each bay','Let the observers stand beside the balls'],0,'Each observer has a task behind the waiting line.'],
 ['A pair finishes five shots. What should happen before they switch places?',['The observer walks onto the mat','The next player starts a practice swing','Both set down their clubs and wait for the signal','The hitter takes one more shot'],2,'A clear stop gives both players time to move safely.'],
 ['What should you check after bunker practice?',['Only the landing spots are smooth','Footprints and club marks are raked and the rake is returned as directed','The rake is always left in the sand','Only footprints near the edge are raked'],1,'Smooth the disturbed sand and follow the club’s rake instructions.']
 ],
 [
 ['Your drive is heading towards other golfers. What should you do?',['Wait for the first bounce','Wave your club','Shout “Fore!” straight away','Tell your partner after it lands'],2,'An immediate warning gives people time to react.'],
 ['The group ahead is still within reach of your best drive. When should you hit?',['Once they are safely out of reach','As soon as they start walking','When the next group arrives','Once your partner is ready'],0,'Even an especially good shot needs a clear landing area.'],
 ['Your friend is about to putt. How should you get to your ball?',['Step across their line as they swing','Walk past the hole while they putt','Follow the path of their putt','Wait until they finish or walk around their line before they set up'],3,'Give them a clear view and stay still during the stroke.'],
 ['What is a pitch mark?',['A footprint in the sand','A dent a ball makes when it lands on the green','A marker on the tee','The path of a putt'],1,'Ask an experienced golfer to show you how to repair the dent.'],
 ['Everyone has finished the hole. Where should you write your score?',['Beside the hole','In the middle of the green','Off the green, clear of the next group','At the front of the green in the path of incoming shots'],2,'Leaving promptly gives the next group room to play.']
 ],
 [
 ['Your group keeps waiting while you choose a club. What would help?',['Skip checking the distance','Prepare quietly from a safe spot while others play','Walk forward into the landing area','Rush your swing when it’s your turn'],1,'Use the waiting time to plan the shot.'],
 ['In stroke play, a player farther away is still choosing a club. You’re ready and the way is clear. What can you do?',['Let them know and play if it’s safe','Insist they play immediately','Wait until they finish the hole','Move their bag for them'],0,'Ready golf can save time without disturbing others.'],
 ['Where should you leave your bag if the next tee is behind the green?',['By the front bunker','Beside the hole','On the green near your ball','Off the green on the way to the next tee'],3,'You can leave without walking back across the green.'],
 ['How do you repair a pitch mark without tearing the roots?',['Lift the centre with a tool','Scrape the raised grass away','Gently push the edges inward, then smooth the surface','Fill the dent with bunker sand'],2,'Work from outside the dent towards the centre.'],
 ['You arrive at a course where the staff ask you to fill divot scars. What should you do?',['Always replace the turf instead','Use the course’s filling instructions','Leave every scar for the staff','Treat the divot as a pitch mark'],1,'The best way to care for a fairway depends on the course.']
 ],
 [
 ['In singles match play, your opponent is farther away. You’re ready first. How can you save time?',['Play first without speaking','Ask to play first and wait for agreement','Treat silence as an invitation','Play first and ask afterwards'],1,'Agree before playing out of turn to save time under Rule 6.4a.'],
 ['You invite your opponent to putt first to save time. They hole it. Can you cancel the stroke because they played first?',['Yes, before your next stroke','Yes, if they were closer','Yes, if you were ready too','No, you gave up that right when they played at your invitation'],3,'Rule 6.4a allows this agreement to save time.'],
 ['Your opponent plays out of turn without agreement. When can you cancel that stroke?',['Promptly, before either player plays again','After seeing your next shot','At the next tee','At the end of the match'],0,'If cancelled, the opponent plays again from the previous spot on their turn.'],
 ['In stroke play, someone asks you to putt first solely to show them how the putt breaks. How should you respond?',['Agree if you both use the same line','Agree if it’s a short putt','Decline and keep the normal order','Agree if no group is waiting'],2,'Rule 6.4b does not allow an agreement to play out of turn for an advantage.'],
 ['Your group is behind and the landing area is hidden. What should you do?',['Hit when 40 seconds have passed','Prepare your shot and confirm the area is clear before playing','Assume the group ahead has moved on','Play when the group behind arrives'],1,'The pace recommendation in Rule 5.6b never makes a blind shot safe.']
 ],
 [
 ['Who can tell you where parents may walk at a school golf event?',['The organiser for that event','A spectator who attended last year','A player from another school','A parent who plays at another club'],0,'Check the current event’s spectator policy.'],
 ['Your child holds up two clubs during an individual competition. You’re watching as a spectator. What should you do?',['Point to the longer club','Signal which one to use','Leave the choice to your child','Ask another parent to choose'],2,'Club selection is advice. Leave it to the player and permitted support.'],
 ['Another junior is getting ready to putt. How can you help?',['Keep walking quietly across their view','Stop moving and keep your shadow clear','Whisper a reminder to your child','Move closer to the hole to see'],1,'Every player deserves a quiet moment to putt.'],
 ['Your child is upset after the round. What could you say first?',['Why did you choose that club?','Let’s go through every missed putt.','What did the winner score?','Would you like to talk now or have a snack first?'],3,'Let your child choose when to talk.'],
 ['You see a ball flying towards spectators. What should you do?',['Shout “Fore!” immediately','Stay quiet until the ball lands','Wait for the coach to call','Find the organiser first'],0,'A warning takes priority over staying quiet.']
 ]
];
