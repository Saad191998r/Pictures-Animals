const animals = [
  {
    name_ar: "أسد",
    name_en: "Lion",
    image: "https://upload.wikimedia.org/wikipedia/commons/7/73/Lion_waiting_in_Namibia.jpg",
    choices_ar: ["أسد", "نمر", "ذئب"],
    answer_index: 0
  },
  {
    name_ar: "فيل",
    name_en: "Elephant",
    image: "https://upload.wikimedia.org/wikipedia/commons/3/37/African_Bush_Elephant.jpg",
    choices_ar: ["فيل", "زرافة", "حصان"],
    answer_index: 0
  },
  {
    name_ar: "سلحفاة",
    name_en: "Turtle",
    image: "https://upload.wikimedia.org/wikipedia/commons/6/6d/Sea_turtle.jpg",
    choices_ar: ["ضفدع", "سلحفاة", "سمكة"],
    answer_index: 1
  },
  {
    name_ar: "قطة",
    name_en: "Cat",
    image: "https://upload.wikimedia.org/wikipedia/commons/3/3a/Cat03.jpg",
    choices_ar: ["قطة", "كلب", "أرنب"],
    answer_index: 0
  },
  {
    name_ar: "كلب",
    name_en: "Dog",
    image: "https://upload.wikimedia.org/wikipedia/commons/d/d9/Collage_of_Nine_Dogs.jpg",
    choices_ar: ["ثور", "كلب", "نمر"],
    answer_index: 1
  }
];

let currentIndex = 0;

function shuffleArray(array) {
  for (let i = array.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [array[i], array[j]] = [array[j], array[i]];
  }
}

function loadNextQuestion() {
  document.getElementById("feedback").innerText = "";
  document.getElementById("nextBtn").classList.add("hidden");

  currentIndex++;
  if (currentIndex >= animals.length) currentIndex = 0;

  showAnimal();
}

function showAnimal() {
  const animal = animals[currentIndex];
  const img = document.getElementById("animalImage");
  img.src = animal.image;
  const optionsBox = document.getElementById("options");
  optionsBox.innerHTML = "";

  animal.choices_ar.forEach((choice, index) => {
    const btn = document.createElement("button");
    btn.innerText = choice;
    btn.onclick = () => handleAnswer(index);
    optionsBox.appendChild(btn);
  });
}

function handleAnswer(selected) {
  const animal = animals[currentIndex];
  const feedback = document.getElementById("feedback");
  if (selected === animal.answer_index) {
    feedback.innerText = "✅ إجابة صحيحة!";
    feedback.style.color = "green";
  } else {
    feedback.innerText = `❌ خطأ. الإجابة الصحيحة هي: ${animal.name_ar}`;
    feedback.style.color = "red";
  }
  document.getElementById("nextBtn").classList.remove("hidden");
}

window.onload = () => {
  shuffleArray(animals);
  showAnimal();
};
