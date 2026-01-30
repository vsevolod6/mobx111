import { makeAutoObservable } from 'mobx'

class StudentsStore {
  students = [
    {
      id: '1',
      firstName: 'Ivan',
      lastName: 'Petrov',
      age: 20,
      specialty: 'Computer Science',
    },
    {
      id: '2',
      firstName: 'Anna',
      lastName: 'Smirnova',
      age: 22,
      specialty: 'Mathematics',
    },
  ]

  constructor() {
    makeAutoObservable(this)
  }

  addStudent(student) {
    this.students.push(student)
  }
}

export default new StudentsStore()
