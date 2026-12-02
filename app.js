// shifumi
// Le joueur choisi le mot entre Pierre, Feuille, Ciseaux
let joueur = prompt("Choissisiez entre Pierre Feuille et Ciseaux")

// on cree une variable qui sera un tableau de 3 mots Pierre , Feuille , Ciseaux
let shifumi = ["Pierre","Feuille","Ciseaux"]

// je cree une variable qui permet de choisir un mot de manière aléatoire parmi le tableau shifumi
let ordinateur = Math.floor(Math.random() * shifumi.length)
// Et je cree une variable qui récupère le resultat du mot choisi
let choixOrdinateur =shifumi[ordinateur]
// je cree une variable score pour le joueur 
let scoreJ = 0
// je cree une variable score pour l'ordinateur
let scoreIA = 0
//je cree une variable pour les manches
let manche = 1

// je cree plusieurs conditions quand le joueur choisi pierre
if (joueur == "Pierre" && choixOrdinateur=="Ciseaux"){
    scoreJ++
    alert("Manche gagné pour le Joueur")
    manche++
}else if (joueur == "Pierre" && choixOrdinateur=="Feuille"){
    scoreIA++
    alert("Manche gagné pour l'ordinateur")
    manche++
}else if(joueur == "Pierre" && choixOrdinateur=="Pierre"){
    alert("Egalité Recommencez la manche")
    manche++
}

// je cree plusieurs conditions quand le joueur choisi Feuille
if (joueur == "Feuille" && choixOrdinateur=="Pierre"){
    scoreJ++
    alert("Manche gagné pour le Joueur")
    manche++
}else if (joueur == "Feuille" && choixOrdinateur=="Ciseaux"){
    scoreIA++
    alert("Manche gagné pour l'ordinateur")
    manche++
}else if(joueur == "Feuille" && choixOrdinateur=="Feuille"){
    alert("Egalité Recommencez la manche")
    manche++
}

// je cree plusieurs conditions quand le joueur choisi Ciseaux
if (joueur == "Ciseaux" && choixOrdinateur=="Feuille"){
    scoreJ++
    alert("Manche gagné pour le Joueur")
    manche++
}else if (joueur == "Ciseaux" && choixOrdinateur=="Pierre"){
    scoreIA++
    alert("Manche gagné pour l'ordinateur")
    manche++
}else if(joueur == "Ciseaux" && choixOrdinateur=="Ciseaux"){
    alert("Egalité Recommencez la manche")
    manche++
}


/*

if(scoreJ==3){
    alert("Bravo Vous avez gagné")
}else{
    alert("Perdu, l'ordinateur a gagné")
}*/
