-- НОРМАЛИЗОВАННАЯ СХЕМА ДО 3NF ДЛЯ SQLITE
-- Проект: текстовая RPG «Хроники подземелья»
PRAGMA foreign_keys = ON;

CREATE TABLE Users (
  user_id INTEGER PRIMARY KEY AUTOINCREMENT,
  username TEXT NOT NULL UNIQUE,
  email TEXT NOT NULL UNIQUE,
  created_at TEXT DEFAULT (datetime('now'))
);

CREATE TABLE Character_Classes (
  class_id INTEGER PRIMARY KEY AUTOINCREMENT,
  name TEXT NOT NULL UNIQUE,
  base_hp INTEGER NOT NULL CHECK(base_hp > 0),
  base_strength INTEGER NOT NULL,
  base_agility INTEGER NOT NULL
);

CREATE TABLE Scenes (
  scene_id INTEGER PRIMARY KEY AUTOINCREMENT,
  code TEXT NOT NULL UNIQUE,
  description TEXT NOT NULL
);

CREATE TABLE Items (
  item_id INTEGER PRIMARY KEY AUTOINCREMENT,
  name TEXT NOT NULL UNIQUE,
  description TEXT,
  item_type TEXT NOT NULL DEFAULT 'misc' CHECK(item_type IN ('potion', 'weapon', 'armor', 'misc')),
  effect_value INTEGER DEFAULT 0
);

CREATE TABLE Enemies (
  enemy_id INTEGER PRIMARY KEY AUTOINCREMENT,
  name TEXT NOT NULL UNIQUE,
  hp INTEGER NOT NULL CHECK(hp > 0),
  damage INTEGER NOT NULL,
  exp_reward INTEGER NOT NULL DEFAULT 0
);

CREATE TABLE Characters (
  character_id INTEGER PRIMARY KEY AUTOINCREMENT,
  name TEXT NOT NULL,
  level INTEGER NOT NULL DEFAULT 1 CHECK(level >= 1),
  exp INTEGER NOT NULL DEFAULT 0,
  hp INTEGER NOT NULL CHECK(hp >= 0),
  max_hp INTEGER NOT NULL CHECK(max_hp > 0),
  strength INTEGER NOT NULL,
  agility INTEGER NOT NULL,
  created_at TEXT DEFAULT (datetime('now')),
  user_id INTEGER NOT NULL,
  class_id INTEGER NOT NULL,
  current_scene_id INTEGER,
  FOREIGN KEY (user_id) REFERENCES Users(user_id) ON DELETE CASCADE,
  FOREIGN KEY (class_id) REFERENCES Character_Classes(class_id),
  FOREIGN KEY (current_scene_id) REFERENCES Scenes(scene_id) ON DELETE SET NULL
);

CREATE TABLE Character_Items (
  character_id INTEGER,
  item_id INTEGER,
  quantity INTEGER NOT NULL DEFAULT 1 CHECK(quantity > 0),
  PRIMARY KEY (character_id, item_id),
  FOREIGN KEY (character_id) REFERENCES Characters(character_id) ON DELETE CASCADE,
  FOREIGN KEY (item_id) REFERENCES Items(item_id) ON DELETE CASCADE
);

CREATE TABLE Scene_Items (
  scene_id INTEGER,
  item_id INTEGER,
  PRIMARY KEY (scene_id, item_id),
  FOREIGN KEY (scene_id) REFERENCES Scenes(scene_id) ON DELETE CASCADE,
  FOREIGN KEY (item_id) REFERENCES Items(item_id) ON DELETE CASCADE
);

CREATE TABLE Scene_Actions (
  action_id INTEGER PRIMARY KEY AUTOINCREMENT,
  scene_id INTEGER NOT NULL,
  text TEXT NOT NULL,
  next_scene_id INTEGER NOT NULL,
  enemy_id INTEGER,
  FOREIGN KEY (scene_id) REFERENCES Scenes(scene_id) ON DELETE CASCADE,
  FOREIGN KEY (next_scene_id) REFERENCES Scenes(scene_id),
  FOREIGN KEY (enemy_id) REFERENCES Enemies(enemy_id) ON DELETE SET NULL
);

CREATE TABLE Battles (
  battle_id INTEGER PRIMARY KEY AUTOINCREMENT,
  character_id INTEGER NOT NULL,
  enemy_id INTEGER NOT NULL,
  result TEXT NOT NULL CHECK(result IN ('win', 'lose', 'fled')),
  exp_gained INTEGER NOT NULL DEFAULT 0,
  started_at TEXT DEFAULT (datetime('now')),
  FOREIGN KEY (character_id) REFERENCES Characters(character_id) ON DELETE CASCADE,
  FOREIGN KEY (enemy_id) REFERENCES Enemies(enemy_id)
);

-- Индексы для оптимизации запросов
CREATE INDEX idx_characters_user_id ON Characters(user_id);
CREATE INDEX idx_characters_class_id ON Characters(class_id);
CREATE INDEX idx_character_items_item_id ON Character_Items(item_id);
CREATE INDEX idx_scene_items_item_id ON Scene_Items(item_id);
CREATE INDEX idx_scene_actions_scene_id ON Scene_Actions(scene_id);
CREATE INDEX idx_battles_character_id ON Battles(character_id);
CREATE INDEX idx_battles_enemy_id ON Battles(enemy_id);
