import { StudentsList } from './parts/students/StudentsList'
import { NewStudentForm } from './parts/students/NewStudentForm'

function App() {
  return (
    <div style={{ padding: '20px' }}>
      <h1>React MobX App</h1>
      <NewStudentForm />
      <StudentsList />
    </div>
  )
}

export default App