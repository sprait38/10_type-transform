import Student from './student.js';

// Массив студентов
const students = [
  new Student('Игорь', 'Фролов', 'Сергеевич', 2015, new Date(1992, 2, 21), 'Математический'),
  new Student('Алена', 'Белых', 'Юрьевна', 2018, new Date(1998, 4, 11), 'Физический'),
  new Student('Иван', 'Козлов', 'Михайлович', 2020, new Date(1984, 2, 24), 'Информатический'),
];

const $studentsList = document.getElementById('students-list');
const $studentsListTHAll = document.querySelectorAll('.studentsTable th');

const $filterForm = document.getElementById('filter-form');
const $fioFilterInp = document.getElementById('filter-form__fio-inp');
const $facultyFilterInp = document.getElementById('filter-form__faculty-inp');
const $studentStartFilterInp = document.getElementById('filter-form__studentStart-inp');
const $studentEndFilterInp = document.getElementById('filter-form__studentStart-2-inp');

let column = 'fio';
let columnDir = true;

// Склонение возраста: 1 год, 2 года, 5 лет
function pluralizeAge(age) {
  const lastDigit = age % 10;
  const lastTwoDigits = age % 100;

  if (lastTwoDigits >= 11 && lastTwoDigits <= 14) return 'лет';
  if (lastDigit === 1) return 'год';
  if (lastDigit >= 2 && lastDigit <= 4) return 'года';
  return 'лет';
}

// Определяем, закончил ли учиться студент или на каком курсе учится
function getStudyTime(startTraining) {
  const now = new Date();
  // Учебный год идет с сентября по август
  const academicYear = now.getMonth() >= 8 ? now.getFullYear() : now.getFullYear() - 1;
  const course = academicYear - startTraining + 1;
  const period = `${startTraining} - ${startTraining + 4}`;

  if (course > 4) return `${period} (закончил)`;
  if (course < 1) return `${period} (еще не поступал)`;
  return `${period} (${course}-й курс)`;
}

// Получение TR студента
function newStudentTR(student) {
  const $studentTR = document.createElement('tr');
  const $fioTD = document.createElement('td');
  const $facultyTD = document.createElement('td');
  const $birthDateTD = document.createElement('td');
  const $studentStartTD = document.createElement('td');

  const age = student.getAge();

  $fioTD.textContent = student.fio;
  $facultyTD.textContent = student.faculty;
  $birthDateTD.textContent = `${student.getBirthDateString()} (${age} ${pluralizeAge(age)})`;
  $studentStartTD.textContent = getStudyTime(student.studentStart);

  $studentTR.append($fioTD, $facultyTD, $birthDateTD, $studentStartTD);

  return $studentTR;
}

// Фильтрация
function filter(arr, prop, value) {
  return arr.filter((student) => String(student[prop]).includes(value.trim()));
}

// Получение отсортированного массива по параметру
function getSortStudents(prop, dir) {
  const studentsCopy = [...students];

  return studentsCopy.sort((studentA, studentB) => {
    if (studentA[prop] === studentB[prop]) return 0;
    const cmp = studentA[prop] < studentB[prop] ? -1 : 1;
    return dir ? cmp : -cmp;
  });
}

// Рендер (отрисовка)
function render() {
  let studentsCopy = getSortStudents(column, columnDir);

  // Фильтрация
  if ($fioFilterInp.value.trim() !== '') {
    studentsCopy = filter(studentsCopy, 'fio', $fioFilterInp.value);
  }

  if ($facultyFilterInp.value.trim() !== '') {
    studentsCopy = filter(studentsCopy, 'faculty', $facultyFilterInp.value);
  }

  if ($studentStartFilterInp.value.trim() !== '') {
    studentsCopy = filter(studentsCopy, 'studentStart', $studentStartFilterInp.value);
  }

  // Фильтр по году окончания обучения (год начала + 4)
  if ($studentEndFilterInp.value.trim() !== '') {
    studentsCopy = studentsCopy.filter(
      (student) => String(student.studentStart + 4).includes($studentEndFilterInp.value.trim()),
    );
  }

  $studentsList.innerHTML = '';

  for (const student of studentsCopy) {
    $studentsList.append(newStudentTR(student));
  }
}

// Событие сортировки по клику на заголовок колонки
$studentsListTHAll.forEach((element) => {
  element.addEventListener('click', () => {
    column = element.dataset.column;
    columnDir = !columnDir;
    render();
  });
});

// Добавление студента
document.getElementById('add-student').addEventListener('submit', (event) => {
  event.preventDefault();

  students.push(new Student(
    document.getElementById('input-name').value,
    document.getElementById('input-surname').value,
    document.getElementById('input-lastname').value,
    Number(document.getElementById('input-studentStart').value),
    new Date(document.getElementById('input-birthDate').value),
    document.getElementById('input-faculty').value,
  ));

  render();
});

// Форма фильтрации: без перезагрузки страницы
$filterForm.addEventListener('submit', (event) => {
  event.preventDefault();
});

// Фильтрация при вводе текста
[$fioFilterInp, $facultyFilterInp, $studentStartFilterInp, $studentEndFilterInp].forEach(
  (input) => {
    input.addEventListener('input', render);
  },
);

render();
