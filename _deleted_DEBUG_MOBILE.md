# Инструкции по отладке мобильной версии

## 🔍 Пошаговая отладка

### Шаг 1: Откройте index.html в мобильном браузере

### Шаг 2: Откройте консоль разработчика (на мобильном)
- На Android Chrome: Меню → Дополнительные инструменты → Инструменты разработчика
- На iPhone Safari: Настройки → Safari → Дополнительно → Web Inspector

### Шаг 3: Проверьте логи в консоли
Должны появиться сообщения:
```
Инициализация приложения...
📱 Мобильное устройство обнаружено
Проверка мобильного устройства: { ... }
🚀 Инициализация оптимизированного мобильного UI...
Создание панели инструментов...
Панель инструментов создана и добавлена на страницу
Настройка обработчиков событий...
✅ Мобильный UI инициализирован
```

### Шаг 4: Проверьте наличие элементов
В консоли выполните:
```javascript
document.querySelector('.mobile-toolbar') !== null
```
Должно вернуть `true`

### Шаг 5: Протестируйте кнопки
В консоли выполните:
```javascript
document.querySelector('.mobile-tool-btn[data-tool="shelf"]').click()
```

### Если кнопки не работают:

1. **Принудительная инициализация:**
```javascript
// В консоли браузера
window.mobileUI = new MobileUIManager();
```

2. **Проверка обработчиков:**
```javascript
// Добавить тестовый обработчик
document.body.addEventListener('click', (e) => {
  if (e.target.closest('.mobile-tool-btn')) {
    console.log('КЛИК НА КНОПКУ:', e.target.closest('.mobile-tool-btn').dataset.tool);
  }
});
```

3. **Проверка app.js:**
```javascript
// Проверить наличие функций
console.log('setMode:', typeof window.setMode);
console.log('app:', typeof window.app);
console.log('applyDimensions:', typeof window.applyDimensions);
```

## 🛠️ Быстрое исправление

Если ничего не помогает, добавьте этот код в конец файла index.html перед закрывающим тегом `</body>`:

```html
<script>
// Принудительная инициализация для отладки
setTimeout(() => {
  if (!window.mobileUI && (window.innerWidth <= 768 || 'ontouchstart' in window)) {
    console.log('🔧 Принудительная инициализация мобильного UI');
    window.mobileUI = new MobileUIManager();
  }
}, 1000);
</script>
```
