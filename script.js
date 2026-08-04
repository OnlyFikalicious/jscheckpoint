function bitwiseAND(a, b) {
    return a & b;
}

console.log(bitwiseAND(7,12));

function bitwiseOR(a,b) {
    return a|b;
}

console.log(bitwiseOR(7,12));


function bitwiseXOR(a,b) {
    return a ^ b
}

console.log(bitwiseXOR(7,12));


function redundant(str){

    return function(){

        return str;

    }

}

const f1 = redundant("apple");

console.log(f1());

const f2 = redundant("pear");

console.log(f2());


const students = [

{
name:"Steve",
notes:[5,5,3,-1,6]
},

{
name:"John",
notes:[3,2,5,0,-3]
}

];

function getNotesDistribution(students){

    let result = {};

    students.forEach(student=>{

        student.notes.forEach(note=>{

            if(note>=1 && note<=5){

                result[note]=(result[note] || 0)+1;

            }

        });

    });

    return result;

}

console.log(getNotesDistribution(students));
