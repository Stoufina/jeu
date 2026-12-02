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

// je cree plusieurs conditions quand le joueur choisi pierre
if (joueur == "Pierre" && choixOrdinateur=="Ciseaux"){
    scoreJ++
    console.log("Manche gagné pour le Joueur")
}else if (joueur == "Pierre" && choixOrdinateur=="Feuille"){
    scoreIA++
    console.log("Manche gagné pour l'ordinateur")
}else if(joueur == "Pierre" && choixOrdinateur=="Pierre"){
    console.log("Egalité Recommencez la manche")
}

// je cree plusieurs conditions quand le joueur choisi Feuille
if (joueur == "Feuille" && choixOrdinateur=="Pierre"){
    scoreJ++
    console.log("Manche gagné pour le Joueur")
}else if (joueur == "Feuille" && choixOrdinateur=="Ciseaux"){
    scoreIA++
    console.log("Manche gagné pour l'ordinateur")
}else if(joueur == "Feuille" && choixOrdinateur=="Feuille"){
    console.log("Egalité Recommencez la manche")
}

// je cree plusieurs conditions quand le joueur choisi Ciseaux
if (joueur == "Ciseaux" && choixOrdinateur=="Feuille"){
    scoreJ++
    console.log("Manche gagné pour le Joueur")
}else if (joueur == "Ciseaux" && choixOrdinateur=="Pierre"){
    scoreIA++
    console.log("Manche gagné pour l'ordinateur")
}else if(joueur == "Ciseaux" && choixOrdinateur=="Ciseaux"){
    console.log("Egalité Recommencez la manche")
}

