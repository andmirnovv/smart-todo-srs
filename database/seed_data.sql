-- ТЕСТОВЫЕ ДАННЫЕ для текстовой RPG «Хроники подземелья»
INSERT INTO Users (username, email) VALUES
  ('alex_ivanov', 'alex@example.com'),
  ('maria_petrova', 'maria@example.com');

INSERT INTO Character_Classes (name, base_hp, base_strength, base_agility) VALUES
  ('Воин', 120, 14, 6),
  ('Маг', 80, 8, 8),
  ('Разбойник', 90, 10, 14);

INSERT INTO Scenes (code, description) VALUES
  ('start', 'Вы стоите у входа в старое подземелье. Из темноты тянет холодом.'),
  ('hall', 'Просторный зал. Слева тёмный коридор, справа лестница вниз.'),
  ('corridor', 'Коридор заканчивается тупиком. В стене видна глубокая трещина.'),
  ('cellar', 'В подвале пахнет сыростью. Впереди слабый свет.'),
  ('treasure', 'Гоблин повержен! За его спиной стоит старый сундук.');

INSERT INTO Items (name, description, item_type, effect_value) VALUES
  ('Зелье лечения', 'Восстанавливает здоровье', 'potion', 30),
  ('Железный меч', 'Увеличивает силу', 'weapon', 3),
  ('Деревянный щит', 'Снижает получаемый урон', 'armor', 2);

INSERT INTO Enemies (name, hp, damage, exp_reward) VALUES
  ('Гоблин', 40, 8, 50),
  ('Скелет', 60, 10, 80);

INSERT INTO Characters (name, level, exp, hp, max_hp, strength, agility, user_id, class_id, current_scene_id) VALUES
  ('Артур', 2, 10, 130, 130, 16, 6, 1, 1, 2),
  ('Мерлин', 1, 0, 80, 80, 8, 8, 2, 2, 1);

INSERT INTO Character_Items (character_id, item_id, quantity) VALUES
  (1, 1, 2),
  (1, 3, 1),
  (2, 1, 1);

INSERT INTO Scene_Items (scene_id, item_id) VALUES
  (4, 1),
  (5, 2);

INSERT INTO Scene_Actions (scene_id, text, next_scene_id, enemy_id) VALUES
  (1, 'Войти в подземелье', 2, NULL),
  (2, 'Пойти по коридору', 3, NULL),
  (2, 'Спуститься по лестнице', 4, NULL),
  (2, 'Выйти наружу', 1, NULL),
  (3, 'Вернуться в зал', 2, NULL),
  (4, 'Вернуться в зал', 2, NULL),
  (4, 'Сразиться с гоблином', 5, 1),
  (5, 'Вернуться в зал', 2, NULL);

INSERT INTO Battles (character_id, enemy_id, result, exp_gained) VALUES
  (1, 1, 'win', 50),
  (2, 1, 'lose', 0);
