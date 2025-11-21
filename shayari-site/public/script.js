const shayariData = {
  love: Array.from({length:100}, (_,i)=>`❤️ Shayari ${i+1} - Tum meri zindagi ho, dil mein basi ho. ✨`),
  sad: Array.from({length:100}, (_,i)=>`💔 Shayari ${i+1} - Yaadon ka dard ab bhi zinda hai. 🥀`),
  attitude: Array.from({length:100}, (_,i)=>`🔥 Shayari ${i+1} - Hum wo lehar nahi jo palat jaaye.`),
  dard: Array.from({length:100}, (_,i)=>`🥀 Shayari ${i+1} - Dard bhi kitna gehra hai.`),
  friendship: Array.from({length:100}, (_,i)=>`🤝 Shayari ${i+1} - Dost wo hai jo kabhi saath chhodta nahi.`)
};

let currentSection = "love";
let index = 0;

const shayariBox = document.getElementById("shayariBox");
const sectionSelect = document.getElementById("sectionSelect");
const userNameInput = document.getElementById("userName");

function showShayari() {
  const name = userNameInput.value.trim() || "Dost";
  const arr = shayariData[currentSection];
  shayariBox.textContent = `👤 ${name}\n\n${arr[index]}`;
}
showShayari();

document.getElementById("nextBtn").addEventListener("click", () => {
  const arr = shayariData[currentSection];
  index = (index + 1) % arr.length;
  showShayari();
});

document.getElementById("prevBtn").addEventListener("click", () => {
  const arr = shayariData[currentSection];
  index = (index - 1 + arr.length) % arr.length;
  showShayari();
});

sectionSelect.addEventListener("change", (e) => {
  currentSection = e.target.value;
  index = 0;
  showShayari();
});

document.getElementById("copyBtn").addEventListener("click", () => {
  navigator.clipboard.writeText(shayariBox.innerText);
  alert("Copied! 📋");
});
