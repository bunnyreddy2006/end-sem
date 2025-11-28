export default function Student() {
  // JSON Object
  const student = {
    name: "Neeraj Kumar",
    roll: "21A91A05B1",
    department: "Computer Science",
    image: "/profile.jpg" // put image inside public folder
  };

  return (
    <div style={{
      width: "300px",
      margin: "50px auto",
      padding: "20px",
      border: "1px solid #ccc",
      borderRadius: "10px",
      textAlign: "center"
    }}>
      <img 
        src={student.image} 
        alt="Profile"
        style={{ width: "120px", borderRadius: "50%" }}
      />

      <h2>{student.name}</h2>
      <p><strong>Roll No:</strong> {student.roll}</p>
      <p><strong>Department:</strong> {student.department}</p>
    </div>
  );
}
