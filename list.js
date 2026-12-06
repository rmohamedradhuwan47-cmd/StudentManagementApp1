const search = document.getElementById("search");
const tablebody = document.getElementById("tbody");

let list = JSON.parse(localStorage.getItem("student"))||[];

console.log(list);

//====================================================================//


function calculateAverage(marks){
    let total = 0;
    for(let i = 0 ; i<marks.length;i++){
        total = total+marks[i];
    }
    return total/marks.length;
}

function calculateGrade(grade){
    if(grade>=90){
        return "A";
    }
    else if(grade>=80){
        return "B";
    }
    else if(grade>=70){
        return "C";
    }
    else if (grade>=60){
        return "D";
    }
    else{
        return "Fail";
    }
}
//==========================================================================//
function renderSearch(studentToShow){
    tablebody.innerHTML="";

    studentToShow.forEach(student => {
        const row = document.createElement("tr");
        const avg = calculateAverage(student.marks);
        row.innerHTML=`
        <td>${student.rollNo} </td>
        <td>${student.name}</td>
        <td>${student.marks}</td>
        <td>${calculateAverage(student.marks).toFixed(2)}</td>
        <td>${calculateGrade(avg)}</td>
        <td><button class="deletebtn" data-rollNo="${student.rollNo}">Delete</button></td>
        `;
        tablebody.appendChild(row);
    });
}
tablebody.addEventListener("click" , function(e){
    if(e.target.classList.contains("deletebtn")){
        const clicked = Number(e.target.dataset.rollno);
        console.log(clicked);
        list = list.filter(function (studentClick){
            return studentClick.rollNo !== clicked; 
        });
        console.log(list);
        localStorage.setItem("student", JSON.stringify(list));
        renderSearch(list);
    }
})
search.addEventListener("input" ,function(){
    const value = search.value.trim().toLowerCase();

    const result = list.filter(function(type){
        return type.name.toLowerCase().includes(value) || String(type.rollNo).includes(value)
    });
    renderSearch(result);
})
renderSearch(list);