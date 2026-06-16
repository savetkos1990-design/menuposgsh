const API = "/students";

loadStudents();

async function loadStudents(){

    const res = await fetch(API);

    const data = await res.json();

    let html = "";

    data.forEach(student=>{

        html += `
        <tr>

        <td>${student.name}</td>
        <td>${student.gender}</td>
        <td>${student.age}</td>
        <td>${student.phone}</td>

        <td>

        <button
        class="btn btn-warning btn-sm"
        onclick="editStudent('${student._id}',
        '${student.name}',
        '${student.gender}',
        '${student.age}',
        '${student.phone}')">
        Edit
        </button>

        <button
        class="btn btn-danger btn-sm"
        onclick="deleteStudent('${student._id}')">
        Delete
        </button>

        </td>

        </tr>
        `;
    });

    document.getElementById("studentTable").innerHTML = html;
}

async function saveStudent(){

    const id =
    document.getElementById("studentId").value;

    const student = {

        name:
        document.getElementById("name").value,

        gender:
        document.getElementById("gender").value,

        age:
        document.getElementById("age").value,

        phone:
        document.getElementById("phone").value
    };

    if(id){

        await fetch(API+"/"+id,{
            method:"PUT",
            headers:{
                "Content-Type":"application/json"
            },
            body:JSON.stringify(student)
        });

    }else{

        await fetch(API,{
            method:"POST",
            headers:{
                "Content-Type":"application/json"
            },
            body:JSON.stringify(student)
        });
    }

    clearForm();
    loadStudents();
}

function editStudent(id,name,gender,age,phone){

    document.getElementById("studentId").value=id;

    document.getElementById("name").value=name;

    document.getElementById("gender").value=gender;

    document.getElementById("age").value=age;

    document.getElementById("phone").value=phone;
}

async function deleteStudent(id){

    if(confirm("Delete Student ?")){

        await fetch(API+"/"+id,{
            method:"DELETE"
        });

        loadStudents();
    }
}

function clearForm(){

    document.getElementById("studentId").value="";

    document.getElementById("name").value="";

    document.getElementById("gender").value="";

    document.getElementById("age").value="";

    document.getElementById("phone").value="";
}