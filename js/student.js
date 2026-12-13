export default class Student {
  constructor(name, surname, lastname, studentStart, birthDate, faculty) {
    this.name = name;
    this.surname = surname;
    this.lastname = lastname;
    this.studentStart = studentStart;
    this.birthDate = birthDate;
    this.faculty = faculty;
  }

  // Соединяем ФИО
  get fio() {
    return `${this.surname} ${this.name} ${this.lastname}`;
  }

  // Количество лет обучения
  getStudyYears() {
    const currentTime = new Date();
    return currentTime.getFullYear() - this.studentStart;
  }

  // Формат даты рождения: дд.мм.гггг
  getBirthDateString() {
    const yyyy = this.birthDate.getFullYear();
    let mm = this.birthDate.getMonth() + 1;
    let dd = this.birthDate.getDate();
    if (dd < 10) dd = `0${dd}`;
    if (mm < 10) mm = `0${mm}`;
    return `${dd}.${mm}.${yyyy}`;
  }

  // Возраст в полных годах
  getAge() {
    const today = new Date();
    let age = today.getFullYear() - this.birthDate.getFullYear();
    const m = today.getMonth() - this.birthDate.getMonth();
    if (m < 0 || (m === 0 && today.getDate() < this.birthDate.getDate())) {
      age -= 1;
    }
    return age;
  }
}
