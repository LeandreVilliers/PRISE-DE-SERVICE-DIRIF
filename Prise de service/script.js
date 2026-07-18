let historique = JSON.parse(localStorage.getItem("services")) || [];

let serviceActuel = null;


function prendreService(){

let nom=document.getElementById("nom").value;
let matricule=document.getElementById("matricule").value;


if(nom=="" || matricule==""){
alert("Veuillez remplir tous les champs");
return;
}


serviceActuel={
nom:nom,
matricule:matricule,
debut:new Date().toLocaleString(),
fin:"En service"
};


historique.push(serviceActuel);

localStorage.setItem("services",JSON.stringify(historique));


afficher();

document.getElementById("message").innerHTML=
"✅ Service commencé pour "+nom;

}



function finService(){

if(historique.length==0){
return;
}


historique[historique.length-1].fin=
new Date().toLocaleString();


localStorage.setItem("services",JSON.stringify(historique));


afficher();

document.getElementById("message").innerHTML=
"🛑 Fin de service enregistrée";

}



function afficher(){

let tableau=document.getElementById("historique");

tableau.innerHTML="";


historique.forEach(service=>{


tableau.innerHTML+=`

<tr>

<td>${service.nom}</td>

<td>${service.matricule}</td>

<td>${service.debut}</td>

<td>${service.fin}</td>

</tr>

`;

});

}


afficher();