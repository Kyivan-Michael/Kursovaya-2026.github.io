function FormText()
{
    // var FIO = prompt("Ваши фамилия, имя отчество"), Sex = prompt("Ваш пол (Мужчина/Женщина)"),
    // Group = prompt("Ваша учебная группа"), Birth_Date = prompt("Ваша дата рождения (в формате ISO 2026-11-13)"), Stud, Rod;
    var Stud, Rod;
    const data = new Date(Birth_Date);
    const cur_dat = new Date();
    const bd = data.getDay(); let dayname;


    var FIO = prompt("Ваши фамилия, имя отчество");
    while(FIO === "")
    {
        alert('Введите в строку!');
        FIO = prompt("Ваши фамилия, имя отчество");
    }0

    var Sex = prompt("Ваш пол (Мужчина/Женщина)");
    while(Sex === "")
    {
        alert('Введите в строку!');
        Sex = prompt("Ваш пол (Мужчина/Женщина)");
    }

    var Group = prompt("Ваша учебная группа");
    while(Group === "")
    {
                alert('Введите в строку!');
        Group = prompt("Ваша учебная группа");
    }  
    
    var Birth_Date = prompt("Ваша дата рождения (в формате ISO 2026-11-13)");
    while(Birth_Date === "")
    {
        alert('Введите в строку!');
        Birth_Date = prompt("Ваша дата рождения (в формате ISO 2026-11-13)"); 
    }

        //     if(data>cur_dat)
        // {
        //     alert('Введите настоящую дату рождения!');
        // }

    var [Surname, Name, Otchestvo] = FIO.split(/\s+/);
    
    switch(Sex)
        {
        case "Мужчина":
            Stud = " студент ";
            Rod = " родился ";
            break;
        case "Женщина":
            Stud = " студентка ";
            Rod = " родилась ";
            break;
        }  


        
    switch(bd)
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

    document.getElementById('Rod').textContent = Rod;
    document.getElementById('stud').textContent = Stud;
    document.getElementById('group').textContent = Group;
    document.getElementById('FIO').textContent = `${Surname} ${Name} ${Otchestvo}`;
    document.getElementById('BD').textContent = Birth_Date;
    document.getElementById('WasDate').textContent = dayname;

// бакалавр таймер
var gr = parseInt(Group.replace(/\D/g, ''), 10);
var yearST = 2000+gr;
var yearEND = yearST + 4;

const start = new Date();
const end = new Date(`${yearEND}-06-29`);
const Diff = end - start;

let daysI = Diff/86400000;
// деление времени в милисекунлдах на колво милисекунд в часах - далее аналогично для часов и минут
let days = Math.trunc(daysI);
// выделеление целой части 
let hoursI = ((daysI*86400000)-(days*86400000))/3600000;
let hours = Math.trunc(hoursI);
let minutesI = ((hoursI*3600000)-(hours*3600000))/60000;
let minutes = Math.trunc(minutesI);

// if(days<0)
// {
//     document.write('Вы уже получили бакалавра');
// }

document.getElementById('dc').textContent = days;
document.getElementById('hc').textContent = hours;
document.getElementById('mc').textContent = minutes;

}
FormText();


function Friday13()
{
    const TargetDate = new Date();
    
    do
    {
        TargetDate.setDate(TargetDate.getDate()+1);
    }
    while((TargetDate.getDay() !== 5) || (TargetDate.getDate() !== 13));

    const CurDate = new Date();
    var DiffI = (TargetDate - CurDate)/86400000;
    let Diff = Math.trunc(DiffI);

    document.getElementById('fd').textContent = Diff;
}
Friday13();
setInterval(Friday13, 10000);


function Formula()
{
    var xI = prompt("Введите Х"); 
    var x = parseInt(xI);

    if(xI === "")
    {
        alert('Введите значение x!');
    }

    if(typeof(x) != 'number')
    {
        alert("Введите численное значение");
    }

 

    let htmlString = '';
    const tbody = document.getElementById('tab');

    let m=0;
    let Tey = 1;
    let tochnost = 1e-15;
    let Sum = Tey;
    let cos = Math.cos(x);

    do
    {
        m++;
        Tey = (-Tey * (x * xI) )/ ((2 * m) * (2 * m - 1));
        Sum += Tey;
        // table.innerHTML = " <tr>  <td> m </td>  <td> Tey </td>  <td> Sum </td>  </tr>";
        htmlString += `
        <tr>
            <td>${m}</td>
            <td>${Tey}</td>
            <td>${Sum}</td>
        </tr>
    `;
    }
    while (Math.abs(Tey)>=tochnost);

    tbody.innerHTML = htmlString;

    document.getElementById('x').textContent = xI;
    document.getElementById('cos').textContent = cos;
    document.getElementById('ryad').textContent = Sum;

}
Formula();
