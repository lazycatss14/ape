// What you see after clicking a mode, monster, survivor or map. Change the texts here.
// Each one: name, picture, text, then rows of [label, text].
const details = {
  modes: [
    ['Be the Monster', 'monster', 'One player is the monster. Everybody else gets 15 seconds to run, then the hunt goes on for 4 minutes.', [
      ['Monster', 'Grab a monkey, then throw it or rip it apart. Every kill gives you XP, and killing everybody gives you more.'],
      ['Survivors', 'Hide, run and fight back. You get XP for staying alive, and more if you make it to the end.'],
      ['Levels and hearts', 'XP makes your level go up. The better monsters need a level, and you pay for them with hearts from the mines.']]],
    ['Hide and Seek', 'hide', 'Everybody has 30 seconds to hide. Then the screen turns red, the music starts and the seeker has 3 minutes.', [
      ['Found?', 'You help to search for the others.'],
      ['Watch out', 'The static on your screen gets worse when the seeker is close.'],
      ['Alone?', 'You play against computer monkeys.']]],
    ['The Backrooms', 'backrooms', 'Endless yellow rooms. Find the exit, or find a way deeper in.', [
      ['Levels', 'The garage, the pipes, the hotel, the poolrooms and many more. Each has its own way out.'],
      ['Level room', 'A level you have found once stays open, so you can go straight back to it.'],
      ['Help', 'Medkits, bear traps, boards, adrenaline and flares lie around. Use them.']]],
    ['Sandbox', 'sandbox', 'You start in the middle. Build on the left, fight on the right, alone or with friends.', [
      ['Y button', 'A menu on your hand: make things, become a monster, fly, or undo.'],
      ['Build', 'Crates, planks, ramps and balls. Pull the trigger to freeze something in the air.'],
      ['Break', 'Bombs, dummies, living monkeys, and up to 3 monsters at once.'],
      ['Arena', 'Press a plaque to play as any monster or survivor, then go in and fight.']]],
    ['PvP', 'pvp', 'Everybody votes for who fights and where. Then you have 3 minutes.', [
      ['Who fights', 'Survivors, monsters, or monsters against survivors in teams.'],
      ['Where', 'Five own maps: the meat plant, the rooftops, the temple, the bath house and the hedge maze.'],
      ['Fists', 'Wherever you punch, it opens. Reach in and pull something out. A punched monster cannot grab for a second.'],
      ['Alone?', 'You fight the computer.']]],
    ['The Mines', 'mines', 'This is where the hearts come from. Eight floors under one long lift shaft. Dig, and bring it back alive.', [
      ['Dig', 'Hold grip for your pick and swing it. First you find coal, iron, silver and gold. Further down the rock is alive.'],
      ['The lift', 'A real cage. Step in, press a floor and ride down together. On every floor a button calls it back.'],
      ['Gear', 'Sell your bag, then buy a better pick, bag, lamp, armor and lift, and go deeper.'],
      ['Watch out', 'From the second floor on, something lives down there. Signs show the way back to the lift. If it gets you, your bag is gone.']]],
  ],
  monsters: [
    ['Stalker', 'm-stalker', 'It holds on with both hands and pulls until something comes off.', [['Power', 'Cover your eyes, and you melt away. Nobody sees you for 5 seconds, unless you grab somebody.'], ['Price', 'Free']]],
    ['Spikes', 'm-spikes', 'Long spikes for fingers. Stab them, then fling them off.', [['Power', 'Lift both fists and smash the floor. Spikes shoot up all around you.'], ['Price', '200 hearts, from level 3']]],
    ['Shapeshifter', 'm-shapeshifter', 'The monkey next to you may not be a monkey.', [['Power', 'Wipe your hand over your face to look like one of the players.'], ['Price', '400 hearts, from level 5']]],
    ['Chainsaw', 'm-chainsaw', 'You hear it long before you see it. It overheats after 6 seconds, so that is your chance to run.', [['Power', 'Pull the cord with your left hand for 5 seconds of full throttle.'], ['Price', '300 hearts, from level 4']]],
    ['Hound', 'm-hound', 'Being far away does not mean you are safe.', [['Power', 'Pull both fists back, and it pounces.'], ['Price', '450 hearts, from level 6']]],
    ['Howler', 'm-howler', 'There is no good hiding place once it screams.', [['Power', 'Put your hands to your mouth and howl. For 5 seconds you see where everybody is.'], ['Price', '600 hearts, from level 8']]],
    ['Widow', 'm-widow', 'Too many arms, and all of them want you.', [['Power', 'Hold the right trigger and throw. The web holds a monkey for 2.5 seconds.'], ['Price', '800 hearts, from level 10']]],
  ],
  survivors: [
    ['Gunslinger', 'c-gunslinger', 'You have one shot. It stuns the monster for 4 seconds and makes it let go.', [['Next shot', 'The gun loads again when a friend dies.'], ['Price', '250 hearts']]],
    ['Determined', 'c-determined', 'You can lose an arm and keep going. It grows back.', [['Power', 'You refuse to die for a few seconds, and you carry bottles that heal you.'], ['Price', '300 hearts']]],
    ['Brute', 'c-brute', 'The only one who punches back.', [['Power', 'Hit the monster hard enough and it is stunned.'], ['Price', '250 hearts']]],
    ['Runner', 'c-runner', 'Faster than everybody else.', [['Power', 'Press B to dash.'], ['Price', '200 hearts']]],
    ['Trapper', 'c-trapper', 'Leave something nasty behind you.', [['Power', 'Press B to lay a bear trap. It holds the monster for 3.5 seconds.'], ['Price', '300 hearts']]],
    ['Ghost', 'c-ghost', 'Now they see you, now they do not.', [['Power', 'Press B and nobody sees you for 6 seconds. Turn off your flashlight, because its light still shows.'], ['Price', '350 hearts']]],
    ['Bomber', 'c-bomber', 'Close your eyes and throw.', [['Power', 'Press B for a flashbang. A monster within 7 meters is blind for 3.5 seconds.'], ['Price', '300 hearts']]],
  ],
  maps: [
    ['The lab', 'map-lab', 'The main map, and where every monkey wakes up.', [['Look for', 'Elevators, a pool, a slide and huge pipes to hide in.']]],
    ['Backrooms', 'map-backrooms', 'Yellow walls, wet carpet and lamps that never stop humming.', [['In the Backrooms', 'Where you start. Find the exit.']]],
    ['Garage', 'map-garage', 'Parking spaces without cars, and crates to duck behind.', [['In the Backrooms', 'Level 1. Hounds live here, and they smell you.']]],
    ['Pipes', 'map-pipes', 'Narrow tunnels with hot pipes right above your head.', [['In the Backrooms', 'Level 2. Do not make a sound.']]],
    ['Office', 'map-office', 'Rows of little walls around rows of empty desks.', [['In the Backrooms', 'Level 4. You are late.']]],
    ['Hotel', 'map-hotel', 'Long halls, crooked paintings, and doors that do not open.', [['In the Backrooms', 'Level 5. She has all the keys.']]],
    ['Hospital', 'map-hospital', 'Beds along the walls. Some still have somebody under the sheet.', [['In the Backrooms', 'Level 7. Nobody gets better.']]],
    ['Slaughterhouse', 'map-slaughter', 'Meat hangs from the rails, and not all of it is from animals.', [['In the Backrooms', 'Level 9. Punch the meat.']]],
    ['Nursery', 'map-nursery', 'Cribs, and teddy bears without a head.', [['In the Backrooms', 'Level 11. Do not wake them.']]],
    ['Cornfield', 'map-corn', 'Corn higher than you are. Most of the scarecrows are just scarecrows.', [['In the Backrooms', 'Level 12. Follow the red moon.']]],
    ['School', 'map-school', 'Lockers, blackboards, and halls that carry every sound.', [['In the Backrooms', 'Level 13. Be quiet in the halls.']]],
    ['Carnival', 'map-carnival', 'Strings of lights, balloons that nobody holds, and a big clown head.', [['In the Backrooms', 'Level 14. He wants you to laugh.']]],
  ],
};

const box = document.querySelector('.detail'), part = s => box.querySelector(s);
let group, at;
function show(to) {
  const list = details[group]; at = (to + list.length) % list.length;
  const [name, picture, text, rows] = list[at], img = part('img');
  img.src = `img/${picture}.jpg`; img.alt = name;
  part('h2').textContent = name; part('.about').textContent = text;
  part('dl').replaceChildren(...rows.map(([label, words]) => {
    const row = document.createElement('div'), dt = document.createElement('dt'), dd = document.createElement('dd');
    dt.textContent = label; dd.textContent = words; row.append(dt, dd); return row;
  }));
  part('.count').textContent = `${at + 1} of ${list.length}`; part('.words').scrollTop = box.scrollTop = 0;
}
document.addEventListener('click', e => {
  const b = e.target.closest('[data-open]'); if (!b) return;
  group = b.dataset.open; show([...document.querySelectorAll(`[data-open=${group}]`)].indexOf(b)); box.showModal();
});
part('.back').onclick = () => show(at - 1);
part('.next').onclick = () => show(at + 1);
part('.close').onclick = () => box.close();
box.onclick = e => { if (e.target === box) box.close(); };
box.onkeydown = e => { if (e.key === 'ArrowLeft') show(at - 1); if (e.key === 'ArrowRight') show(at + 1); };
