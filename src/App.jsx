import { useState } from 'react';
import Student from './Student';

function App() {
  const [students, setStudents] = useState([]);
  const [form, setForm] = useState({ name: '', age: '', course: '' });

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleAdd = () => {
    if (!form.name || !form.age || !form.course) return alert('Please fill all fields');

    setStudents([...students, form]);
    setForm({ name: '', age: '', course: '' });
  };

  return (
    <div style={{ padding: '20px' }}>
      <h1>Student Registration</h1>

      <div style={{ marginBottom: '20px' }}>
        <input
          type="text"
          name="name"
          placeholder="Name"
          value={form.name}
          onChange={handleChange}
          style={{ margin: '5px', padding: '5px' }}
        />
        <input
          type="number"
          name="age"
          placeholder="Age"
          value={form.age}
          onChange={handleChange}
          style={{ margin: '5px', padding: '5px' }}
        />
        <input
          type="text"
          name="course"
          placeholder="Course"
          value={form.course}
          onChange={handleChange}
          style={{ margin: '5px', padding: '5px' }}
        />
        <button onClick={handleAdd} style={{ padding: '5px 10px', marginLeft: '10px' }}>
          Add
        </button>
      </div>

      <div>
        {students.map((student, index) => (
          <Student key={index} name={student.name} age={student.age} course={student.course} />
        ))}
      </div>
    </div>
  );
}

export default App;