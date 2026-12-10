function UpdateTime()
{
    const now = new Date;
    const hours = String(now.getHours()).padStart(2,'0');
    const minutes = String(now.getMinutes()).padStart(2,'0');
    const seconds = String(now.getSeconds()).padStart(2,'0');

    document.getElementById('clock').textContent = `${hours}:${minutes}:${seconds}`;
}
UpdateTime();
setInterval(UpdateTime,1000);

function WeekDay()
{
    const now = new Date();
    const day = now.getDay();
    let dayname;

    switch(day)
    {
        case 0:
            {
                dayname = "Воскресенье";
                break;
            }
        case 1:
            {
                dayname = "Понедельник";
                break;
            }
        case 2:
            {
                dayname = "Вторник";
                break;
            }
        case 3:
            {
                dayname = "Среда";
                break;
            }
        case 4:
            {
                dayname = "Четверг";
                break;
            }
        case 5:
            {
                dayname = "Пятница";
                break;
            }
        case 6:
            {
                dayname = "Суббота";
                break;
            }
    }

    document.getElementById('week-day').textContent = dayname;
}
WeekDay();

function DataToday()
{
    const now = new Date();
    const year = now.getFullYear();
    const month = now.getMonth()+1;
    const day = now.getDate();
    let monthname;

    switch(month)
    {
        case 1:
            {
                monthname = "января";
                break;
            }
        case 2:
            {
                monthname = "февраля";
                break;
            }
        case 3:
            {
                monthname = "марта";
                break;
            }
        case 4:
            {
                monthname = "апреля";
                break;
            }
        case 5:
            {
                monthname = "мая";
                break;
            }
        case 6:
            {
                monthname = "июня";
                break;
            }
        case 7:
            {
                monthname = "июля";
                break;
            }
        case 8:
            {
                monthname = "августа";
                break;
            }
        case 9:
            {
                monthname = "сентября";
                break;
            }
        case 10:
            {
                monthname = "октября";
                break;
            }
        case 11:
            {
                monthname = "ноября";
                break;
            }
        case 12:
            {
                monthname = "декабря";
                break;
            }
    }

    document.getElementById('day').textContent = day;
    document.getElementById('month').textContent = monthname;
    document.getElementById('year').textContent = year;
}
DataToday();

function Coment()
{
    const but = document.querySelector('button');
    const inputElement = document.querySelector('input'); 
    const com = document.getElementById('com');

    but.onclick = function()
    {
    const now = new Date;
    const hours = String(now.getHours()).padStart(2,'0');
    const minutes = String(now.getMinutes()).padStart(2,'0');
    const seconds = String(now.getSeconds()).padStart(2,'0');
    const year = now.getFullYear();
    const month = now.getMonth()+1;
    const day = now.getDate();
    const inputValue = inputElement.value;
    let html = '';
  
    html = `
    <div class="com">
    ${inputValue}
    <div class="data-d">
    ${hours}:${minutes}:${seconds}
    ${day}.${month}.${year}
    </div>
    </div>
    `;

    com.innerHTML += html;

    inputElement.value = '';
    // alert('Комментарий опубликован');
    }

}
Coment();
