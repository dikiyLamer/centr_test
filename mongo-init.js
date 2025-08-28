// Скрипт инициализации MongoDB
// Выполняется только при первом создании базы данных

print('🚀 Начинаем инициализацию базы данных...');

// Переключаемся на базу данных приложения
db = db.getSiblingDB('myapp');

try {
  // Создаем пользователя для приложения
  db.createUser({
    user: 'appuser',
    pwd: 'apppassword',
    roles: [
      {
        role: 'readWrite',
        db: 'myapp'
      }
    ]
  });
  print('✅ Пользователь appuser создан');

  const BOOKS_MOCK = [
    { author: { country: 'Россия', name: 'Федор Достоевский' }, title: 'Преступление и наказание' },
    { author: { country: 'Россия', name: 'Николай Гоголь' }, title: 'Мертвые души' },
    { author: { country: 'Россия', name: 'Николай Гоголь' }, title: 'Нос' },
    { author: { country: 'Россия', name: 'Лев Толстой' }, title: 'Война и мир' },
    { author: { country: 'Россия', name: 'Михаил Булгаков' }, title: 'Мастер и Маргарита' },
    { author: { country: 'Америка', name: 'Эрнест Хемингуей' }, title: 'Старик и море' },
    { author: { country: 'Америка', name: 'Стивен Кинг' }, title: 'Кладбище домашних животных' },
    { author: { country: 'Бразилия', name: 'Пауло Коэльо' }, title: 'Алхимик' },
    { author: { country: 'Польша', name: 'Анджей Сапковский' }, title: 'Ведьмак' },
]
  // Создаем коллекцию пользователей с тестовыми данными
  const result = db.books.insertMany(BOOKS_MOCK);
  
  print('✅ Вставлено ' + result.insertedIds.length + ' тестовых пользователей');

  // Создаем индексы для оптимизации
  db.users.createIndex({ email: 1 }, { unique: true });
  print('✅ Создан уникальный индекс по email');
  
  db.users.createIndex({ createdAt: -1 });
  print('✅ Создан индекс по дате создания');

  print('🎉 База данных myapp инициализирована успешно!');
  
} catch (error) {
  print('❌ Ошибка инициализации: ' + error.message);
}