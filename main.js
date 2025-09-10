let questions = document.querySelectorAll(".question");
let answers = document.querySelectorAll(".answer");

questions.forEach((question) => {
  question.addEventListener("click", (e) => {
    answers.forEach((ans) => {
      ans.classList.remove("show");
    });
    e.currentTarget.nextElementSibling.classList.add("show");
  });
});
