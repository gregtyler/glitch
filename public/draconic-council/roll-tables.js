const tables = {
  "NPC Description": [
    "Adorable",
    "Filthy",
    "Slender",
    "Attractive",
    "Furry",
    "Slimy",
    "Bald",
    "Glamorous",
    "Spiky",
    "Bearded",
    "Huge",
    "Stinky",
    "Beefy",
    "Lanky",
    "Stylish",
    "Bony",
    "Muscular",
    "Sunburned",
    "Bulky",
    "Obese",
    "Tall",
    "Chiseled",
    "Pasty",
    "Tattooed",
    "Chubby",
    "Petite",
    "Tentacled",
    "Clean",
    "Scary",
    "Tiny",
    "Creepy",
    "Shifty",
    "Ugly",
    "Elderly",
    "Short",
    "Mysterious",
  ],
  "NPC Personality": [
    "Annoying",
    "Fearless",
    "Noisy",
    "Arrogant",
    "Fidgety",
    "Optimistic",
    "Awkward",
    "Friendly",
    "Quiet",
    "Bossy",
    "Grumpy",
    "Rowdy",
    "Clumsy",
    "Judgemental",
    "Rude",
    "Confident",
    "Kind",
    "Sad",
    "Courageous",
    "Lazy",
    "Sarcastic",
    "Demanding",
    "Maniacal",
    "Selfish",
    "Embarrassed",
    "Mean",
    "Shy",
    "Enthusiastic",
    "Messy",
    "Silly",
    "Evil",
    "Murderous",
    "Simple-Minded",
    "Excited",
    "Nervous",
    "Stubborn",
  ],
};

const $selector = document.getElementById("selector");
if (!($selector instanceof HTMLSelectElement))
  throw new Error("Selector element not found");
const $btnRoll = document.getElementById("btn-roll");
if (!($btnRoll instanceof HTMLButtonElement))
  throw new Error("Roll button element not found");
const $rollResult = document.getElementById("roll-result");
if (!($rollResult instanceof HTMLDivElement))
  throw new Error("Roll result element not found");

Object.entries(tables).forEach(([key, values]) => {
  const option = document.createElement("option");
  option.value = key;
  option.textContent = `${key} (${values.length} options)`;
  $selector.appendChild(option);
});

$btnRoll.addEventListener("click", () => {
  const selectedTable = $selector.value;
  const values = tables[selectedTable];
  const result = values[Math.floor(Math.random() * values.length)];
  $rollResult.textContent = result;
});
