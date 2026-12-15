const CLASSES = {
  warrior: { title: 'Воин', hp: 120, strength: 14, agility: 6 },
  mage: { title: 'Маг', hp: 80, strength: 8, agility: 8 },
  rogue: { title: 'Разбойник', hp: 90, strength: 10, agility: 14 }
};

let player = null;

function escapeHtml(text) {
  return text.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}

function createCharacter(name, classKey) {
  const cls = CLASSES[classKey];
  return {
    name: name,
    classTitle: cls.title,
    hp: cls.hp,
    maxHp: cls.hp,
    strength: cls.strength,
    agility: cls.agility,
    level: 1,
    exp: 0,
    inventory: []
  };
}

function renderHud() {
  const hud = document.getElementById('hud');
  if (!player) {
    hud.innerHTML = '';
    return;
  }
  hud.innerHTML = '<b>' + escapeHtml(player.name) + '</b> (' + player.classTitle + ') · Уровень ' +
    player.level + ' · HP ' + player.hp + '/' + player.maxHp +
    ' · Сила ' + player.strength + ' · Ловкость ' + player.agility;
}

function renderCreation() {
  const screen = document.getElementById('screen');
  screen.innerHTML = `
    <h2>Создание персонажа</h2>
    <input type="text" id="nameInput" placeholder="Введите имя героя..." maxlength="20">
    <select id="classSelect">
      <option value="warrior">Воин</option>
      <option value="mage">Маг</option>
      <option value="rogue">Разбойник</option>
    </select>
    <button id="createBtn">Создать</button>
    <p id="error" class="error"></p>`;
  document.getElementById('createBtn').addEventListener('click', onCreateClick);
}

function onCreateClick() {
  const name = document.getElementById('nameInput').value.trim();
  const classKey = document.getElementById('classSelect').value;
  if (name === '') {
    document.getElementById('error').textContent = 'Введите имя персонажа!';
    return;
  }
  player = createCharacter(name, classKey);
  renderHud();
  document.getElementById('screen').innerHTML = '<p>Персонаж создан!</p>';
  document.dispatchEvent(new Event('character-created'));
}

document.addEventListener('DOMContentLoaded', renderCreation);

const scenes = {
  start: {
    text: 'Вы стоите у входа в старое подземелье. Из темноты тянет холодом.',
    actions: [
      { text: 'Войти в подземелье', next: 'hall' }
    ]
  },
  hall: {
    text: 'Просторный зал. Слева тёмный коридор, справа лестница вниз.',
    actions: [
      { text: 'Пойти по коридору', next: 'corridor' },
      { text: 'Спуститься по лестнице', next: 'cellar' },
      { text: 'Выйти наружу', next: 'start' }
    ]
  },
  corridor: {
    text: 'Коридор заканчивается тупиком. В стене видна глубокая трещина.',
    actions: [
      { text: 'Вернуться в зал', next: 'hall' }
    ]
  },
  cellar: {
    text: 'В подвале пахнет сыростью. Впереди слабый свет.',
    actions: [
      { text: 'Вернуться в зал', next: 'hall' }
    ]
  }
};

function renderScene(sceneId) {
  const scene = scenes[sceneId];
  const screen = document.getElementById('screen');
  screen.innerHTML = '<p>' + scene.text + '</p><div class="actions"></div>';
  const box = screen.querySelector('.actions');
  scene.actions.forEach(function (action, index) {
    const btn = document.createElement('button');
    btn.textContent = (index + 1) + '. ' + action.text;
    btn.addEventListener('click', function () {
      onAction(action);
    });
    box.appendChild(btn);
  });
}

function onAction(action) {
  if (action.battle) {
    startBattle(action);
  } else {
    renderScene(action.next);
  }
}

document.addEventListener('character-created', function () {
  renderScene('start');
});

const ENEMIES = {
  goblin: { name: 'Гоблин', hp: 40, damage: 8, exp: 50 }
};

let battle = null;

scenes.cellar.actions.push({ text: 'Сразиться с гоблином', battle: 'goblin', next: 'treasure' });
scenes.treasure = {
  text: 'Гоблин повержен! За его спиной стоит старый сундук. Победа!',
  actions: [
    { text: 'Вернуться в зал', next: 'hall' }
  ]
};

function startBattle(action) {
  const enemy = ENEMIES[action.battle];
  battle = {
    enemy: Object.assign({}, enemy),
    next: action.next,
    defending: false,
    log: ['Появился враг: ' + enemy.name + '!']
  };
  renderBattle();
}

function renderBattle() {
  const screen = document.getElementById('screen');
  screen.innerHTML = `
    <h2>Бой: ${battle.enemy.name} (HP ${Math.max(battle.enemy.hp, 0)})</h2>
    <div class="log">${battle.log.slice(-4).join('<br>')}</div>
    <div class="actions">
      <button id="attackBtn">1. Атаковать</button>
      <button id="defendBtn">2. Защищаться</button>
    </div>`;
  document.getElementById('attackBtn').addEventListener('click', function () {
    playerTurn('attack');
  });
  document.getElementById('defendBtn').addEventListener('click', function () {
    playerTurn('defend');
  });
}

function playerTurn(kind) {
  battle.defending = (kind === 'defend');
  if (kind === 'attack') {
    const dmg = player.strength + Math.floor(Math.random() * 5);
    battle.enemy.hp -= dmg;
    battle.log.push('Вы наносите ' + dmg + ' урона.');
    if (battle.enemy.hp <= 0) {
      winBattle();
      return;
    }
  } else {
    battle.log.push('Вы поднимаете щит.');
  }
  enemyTurn();
}

function enemyTurn() {
  let dmg = battle.enemy.damage;
  if (battle.defending) {
    dmg = Math.floor(dmg / 2);
  }
  player.hp = Math.max(player.hp - dmg, 0);
  battle.log.push(battle.enemy.name + ' наносит вам ' + dmg + ' урона.');
  renderHud();
  if (player.hp === 0) {
    loseBattle();
    return;
  }
  renderBattle();
}

function winBattle() {
  player.exp += battle.enemy.exp;
  if (player.exp >= player.level * 50) {
    player.level += 1;
    player.exp = 0;
    player.maxHp += 10;
    player.strength += 2;
    player.hp = player.maxHp;
  }
  const next = battle.next;
  battle = null;
  renderHud();
  renderScene(next);
}

function loseBattle() {
  battle = null;
  const screen = document.getElementById('screen');
  screen.innerHTML = '<h2>Игра окончена</h2><p>Вы пали в бою.</p><button id="restartBtn">Начать заново</button>';
  document.getElementById('restartBtn').addEventListener('click', function () {
    location.reload();
  });
}
