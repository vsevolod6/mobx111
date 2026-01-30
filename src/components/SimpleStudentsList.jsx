import { observer } from 'mobx-react-lite'
import studentsStore from '../stores/studentsStore'

const SimpleStudentsList = observer(() => {
  return (
    <div>
      <h2>Students</h2>
      {studentsStore.students.map((student) => (
        <div key={student.id}>
          <h3>{student.firstName} {student.lastName}</h3>
          <p>Age: {student.age}</p>
          <p>Specialty: {student.specialty}</p>
        </div>
      ))}
    </div>
  )
})

export default SimpleStudentsList
