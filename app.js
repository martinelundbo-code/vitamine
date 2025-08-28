const vitaminer = [
  {navn:"Vitamin A", funksjon:"Bra for syn, hud og immunforsvar", kilde:"Gulrøtter, søtpotet, spinat"},
  {navn:"Vitamin B12", funksjon:"Bra for nerver og røde blodceller", kilde:"Fisk, egg, melk"},
  {navn:"Vitamin C", funksjon:"Styrker immunforsvar og hud", kilde:"Appelsiner, paprika, kiwi"},
  {navn:"Vitamin D", funksjon:"Styrker bein og immunforsvar", kilde:"Sollys, fet fisk, egg"},
  {navn:"Vitamin E", funksjon:"Antioksidant, beskytter celler", kilde:"Nøtter, frø, avokado"},
  {navn:"Vitamin K", funksjon:"Viktig for blodkoagulasjon og beinhelse", kilde:"Grønne bladgrønnsaker"}
];

const container = document.getElementById("vitamin-container");

vitaminer.forEach(vit => {
  const card = document.createElement("div");
  card.className = "vitamin-card";
  card.innerHTML = `
    <div class="vitamin-card-inner">
      <div class="vitamin-card-front">${vit.navn}</div>
      <div class="vitamin-card-back">
        <p>${vit.funksjon}</p>
        <p><strong>Kilder:</strong> ${vit.kilde}</p>
      </div>
    </div>
  `;
  container.appendChild(card);
});
