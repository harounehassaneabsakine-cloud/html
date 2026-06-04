function ajouterTache() {
    let input = document.getElementById("tache");
    let liste = document.getElementById("liste");

    let li = document.createElement("li");
    li.textContent = input.value;

    liste.appendChild(li);
    input.value = "";
}