// Partie Ajax
const xhr = new XMLHttpRequest();
xhr.open("get", "http://serveur.fr/service");

xhr.onreadystatechange = function() {
    //instructions à exécuter quand le serveur répond
    if(xhr.readyState === 4 && xhr.status === 200)
    {
        const reponse = JSON.parse(xhr.responseText);
        const lesQuestions = reponse.resutats;
        console.log("Nombre de phrases reçues " + lesQuestions.length);
    }
};

// xhr.send();

const Voiture = {
    "idPlaque": "AZ-105-VX",
    "Couleur": "rouge"
};

let jasonText = '{"id": 1, "nom": "Barry"}';
console.log(JSON.parse(jasonText));

console.log(JSON.stringify(Voiture));