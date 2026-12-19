function add(a,b){
    s=a+b;
    return s;
}
console.log(add(1,5));


 function estPair(n){
    if(n%2==0){
        return true;
    }else{
        return false;
    }
 }
 console.log(estPair(7));


  const multiplication =function( c,d){
    return c*d;
  }
  console.log(multiplication(5,6));
  
const max=function(a,b){
  if(a>b){
      return a;
  }else if (a<b){
      return b;
  }else{
      return a;
}
}
console.log(max(5,5));
console.log(max(7,5));


const carre=(a)=>a*a;
console.log(carre(5));

const estMajeur=(a)=>{
    if(a>=18){return true;

    }else{
        return false;
    }
}
console.log(estMajeur(10));
 
const calculerPrixTTC =(prixHT)=> prixHT * 1.20;

console.log(calculerPrixTTC(100));


const notes = [12, 8, 15, 6, 18, 10, 14];


const calculerMoyenne = function() {
    let somme = 0;

    for (let i = 0; i < notes.length; i++) {
        somme += notes[i];
    }

    return somme / notes.length;
};

console.log("Moyenne :", calculerMoyenne());



const estAdmis = (note) =>{
    if(note>=10) { return true ;}
    else { return false; }
} 

console.log(estAdmis(12)); // true
console.log(estAdmis(8));  // false



const notesAdmis = () => {
    let resultat = [];

    for (let i = 0; i < notes.length; i++) {
        if (notes[i] >= 10) {
            resultat.push(notes[i]);
        }
    }

    return resultat;
};

console.log("Notes admises :", notesAdmis());
    
const nouvellesNotes = () => {
    let resultat = [];

    for (let i = 0; i < notes.length; i++) {
        if (notes[i] < 20) {
            resultat[i] = notes[i] + 1;
        } else {
            resultat[i] = notes[i];
        }
    }

    return resultat;
};
console.log("les nouvelles notes sont :",nouvellesNotes());



notes.forEach(note => {
    console.log(note);
});
