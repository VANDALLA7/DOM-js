//1
const p1 = document.querySelector('.test-text');
p1.innerHTML = "Привет, <b>мир!</b> Меня зовут <i>ПепеШнейне</i>"
p1.style.background = '#a1e3ff'
p1.style.color = '#352b7d'
p1.style.border = '2px solid #352b7d'

//2
const checkbox = document.getElementById('remember');
const btn = document.getElementById('btn');
const email1 = document.getElementById('email')
//const email = document.querySelector('input[type=email]').value;
email1.value = 'mail@mail.ru'
checkbox.checked = true;
btn.innerHTML = 'Войти'


//3
const newElement = document.createElement('a');
newElement.innerHTML = 'Ссылка на сайт'
newElement.href = 'https://midis.ru/'
newElement.target = '_blank'
document.body.append(newElement);
newElement.onmouseover = function(){
    newElement.style.color = 'pink';
    newElement.style.textDecoration = 'none';

};

newElement.onmouseout = function(){
    newElement.style.color = 'red';
    newElement.style.textDecoration = 'underline';

};
