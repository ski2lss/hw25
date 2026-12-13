console.log('#8. JavaScript homework example file')

// #1 Створення та додавання DOM-елемента до вказаного контейнера
function createDomElement(tagName, textContent, container) {
  const element = document.createElement(tagName)
  element.textContent = textContent
  container.appendChild(element)
  return element
}

// #2 Встановлення cookie з корисною інформацією на 10 секунд
function setUserInfoCookie(key, value) {
  const encodedValue = encodeURIComponent(value)
  document.cookie = `${key}=${encodedValue}; max-age=10; path=/`
  console.log(`Cookie ${key} saved: ${value}`)
}

// #3 Робота з sessionStorage для зберігання та отримання даних користувача
function saveUserInfo(key, value) {
  sessionStorage.setItem(key, value)
  console.log(`Saved ${key}: ${value}`)
}

function getUserInfo(key) {
  const value = sessionStorage.getItem(key)
  console.log(`Retrieved ${key}: ${value}`)
  return value
}

// Перевірка
console.log(
  createDomElement(
    'p',
    'This paragraph has been added to the specified container.',
    document.body
  )
)

setUserInfoCookie('language', 'en')
console.log(document.cookie)

saveUserInfo('username', 'JohnDoe')
console.log(getUserInfo('username')) 

export {
  createDomElement,
  setUserInfoCookie,
  saveUserInfo,
  getUserInfo
}
