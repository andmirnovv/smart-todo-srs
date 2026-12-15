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
