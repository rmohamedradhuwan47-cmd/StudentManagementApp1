
// getting references to the form and input fields in the HTML document
const form = document.getElementById("stud");
const username = document.getElementById("name");
const rollnumber = document.getElementById("rollno");
const usermarks = document.getElementById("marks");
const errorMsg = document.getElementById("errorMsg");

// logging the references to the console for debugging purposes
console.log(form);
console.log(username);
console.log(rollnumber);
console.log(usermarks);

//========================================================//
form.addEventListener("submit",function(e){
//------------------------------------------------------//
    e.preventDefault();
    errorMsg.textContent="";
    const name = username.value.trim();
    console.log(name);
    const rollNo = Number(rollnumber.value.trim());
    const marks = usermarks.value.trim().split(",");
    console.log(marks);

    const finalMarks = marks.map(function(event){
        return Number(event);
    })
    console.log(finalMarks);
//------------------------------------------------------------------------//


    if(name === ""){
    errorMsg.textContent="Please Enter The Student Name";
    return;
    }

    if(Number.isNaN(rollNo)||!Number.isInteger(rollNo)){
    errorMsg.textContent="Enter The Valid Number ";
    return;
    }
    for(let i = 0;i<finalMarks.length;i++){
        if(marks[i].trim()===""||Number.isNaN(finalMarks[i])||finalMarks[i]<0||finalMarks[i]>100){
            errorMsg.textContent="Invalid Marks";
            return;
        }
    }
        errorMsg.textContent="";
//------------------------------------------------------------------------//

        let students = JSON.parse(localStorage.getItem("student"))||[];
        console.log(students);

        const match = students.some(function(user){
            return user.rollNo === rollNo;
        })

        if(match){
            errorMsg.textContent="This Roll Number is already in. Use a different one.";
            return;
        }
//------------------------------------------------------------------------//


        const student ={
            name : name,
            rollNo : rollNo,
            marks : finalMarks
        }

        students.push(student);
        console.log(student);

        localStorage.setItem("student",JSON.stringify(students));
        form.reset();
});
