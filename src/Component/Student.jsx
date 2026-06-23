import  "../Student.css";
function Student() {
    const students=[
        { id: 1, name: 'Alice',age: 20 ,lastName:'Smith',mobile:'123-456-7890'},
        { id: 2, name: 'Bob',age: 22 ,lastName:'Johnson',mobile:'234-567-8901'},
        { id: 3, name: 'Charlie',age: 21 ,lastName:'Williams',mobile:'345-678-9012'},
        { id: 4, name: 'David',age: 23 ,lastName:'Brown',mobile:'456-789-0123'},
    ]
    return(
        <div className="student_container">
            {students.map((student,index) => (
            <div className="student_card" key={index}>
                <h3>{index+1}</h3>
                <p><strong>Name:</strong> {student.name}</p>
                <p><strong>Last Name:</strong> {student.lastName}</p>   
                <p><strong>Age:</strong> {student.age}</p>
                <p><strong>Mobile:</strong> {student.mobile}</p>
            </div>
            ))}
        </div>
    );
}
export default Student;