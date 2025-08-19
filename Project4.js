let allQuestions = [];
let storedData = localStorage.getItem("questions");
if (storedData) {
  allQuestions = JSON.parse(storedData);
}

let allQuestionElements = [];

document.body.appendChild(makeHeader());

let mainContainer = document.createElement("div");
mainContainer.style.display = "flex";
mainContainer.style.minHeight = "90vh";
mainContainer.style.fontFamily = "Arial, sans-serif";
mainContainer.style.backgroundColor = "#f0f0f0";
document.body.appendChild(mainContainer);

let panel = makeLeftPanel();
let panel2 = makeRightPanel();
mainContainer.appendChild(panel);
mainContainer.appendChild(panel2);

function makeHeader() {
  let header = document.createElement("div");
  header.innerText = "Discussion Portal";
  header.style.backgroundColor = "#fa0606ff";
  header.style.border = "2px solid black";
  header.style.color = "white";
  header.style.padding = "15px";
  header.style.fontSize = "24px";
  header.style.fontWeight = "bold";
  header.style.textAlign = "center";
  return header;
}

function makeLeftPanel() {
  let left = document.createElement("div");
  left.style.width = "35%";
  left.style.backgroundColor = "grey";
  left.style.padding = "20px";
  left.style.borderRight = "1px solid #ccc";
  left.style.height = "90vh";
  left.style.overflowY = "auto";
  left.style.boxSizing = "border-box";

  let btn = document.createElement("button");
  btn.innerText = "New Question Form";
  applyButtonStyle(btn);
  btn.onclick = showQuestionForm;

  let searchbox = document.createElement("input");
  searchbox.placeholder = "Search questions...";
  searchbox.style.width = "51%";
  searchbox.style.padding = "10px";
  searchbox.style.fontSize = "16px";
  searchbox.style.marginTop = "10px";
  searchbox.style.margin = "2px";
  searchbox.style.border = "1px solid #ccc";
  searchbox.style.borderRadius = "5px";
  searchbox.oninput = function () {
    filterQuestions(searchbox.value);
  };

  let box = document.createElement("div");
  box.style.flexDirection = "column";
  box.style.gap = "10px";
  box.style.marginBottom = "20px";
  box.appendChild(btn);
  box.appendChild(searchbox);

  let nested = document.createElement("div");
  nested.id = "questionList";

  left.appendChild(box);
  left.appendChild(nested);

  return left;
}

function makeRightPanel() {
  let right = document.createElement("div");
  right.style.width = "65%";
  right.style.padding = "30px";
  right.style.overflowY = "auto";
  right.style.boxSizing = "border-box";
  right.style.height = "90vh";
  right.style.backgroundColor = "white";
  right.style.borderLeft = "1px solid #ccc";

  let heading = document.createElement("h2");
  heading.innerText = "Welcome to Discussion Portal!";
  heading.style.color = "#333";

  let sub = document.createElement("p");
  sub.innerText = "Enter a subject and question to get started.";
  sub.style.color = "#555";

  right.appendChild(heading);
  right.appendChild(sub);

  return right;
}

function showQuestionForm() {
  panel2.innerHTML = "";

  let heading = document.createElement("h2");
  heading.innerText = "Ask a New Question";
  panel2.appendChild(heading);

  let input1 = document.createElement("input");
  input1.placeholder = "Subject";
  applyInputStyle(input1);

  let input2 = document.createElement("textarea");
  input2.placeholder = "Question";
  applyTextareaStyle(input2);

  let submitBtn = document.createElement("button");
  submitBtn.innerText = "Submit";
  applyButtonStyle(submitBtn);
  submitBtn.onclick = function () {
    let subject = input1.value.trim();
    let question = input2.value.trim();
    if (subject && question) {
      let timestamp = new Date().toLocaleString();
      allQuestions.push({ subject, question, answers: [], time: timestamp });
      saveData();
      renderQuestionList();
      showQuestionForm();
    } else {
      alert("Please fill both fields");
    }
  };

  panel2.appendChild(input1);
  panel2.appendChild(input2);
  panel2.appendChild(submitBtn);
}

function renderQuestionList() {
  let list = document.getElementById("questionList");
  list.innerHTML = "";
  allQuestionElements = [];

  allQuestions.forEach((q, i) => {
    let box = document.createElement("div");
    box.innerHTML = `<small>${q.time}</small><h3>${q.subject}</h3><p>${q.question}</p>`;
    box.style.backgroundColor = "#f8f9fa";
    box.style.border = "1px solid #ddd";
    box.style.padding = "15px";
    box.style.marginBottom = "10px";
    box.style.borderRadius = "5px";
    box.style.cursor = "pointer";
    box.style.transition = "background 0.3s ease";
    box.onmouseover = () => (box.style.backgroundColor = "#f7c9c4ff");
    box.onmouseout = () => (box.style.backgroundColor = "#f8f9fa");
    box.onclick = function () {
      showFullQuestion(i);
    };
    list.appendChild(box);
    allQuestionElements.push({ element: box, subject: q.subject, question: q.question });
  });
}

function showFullQuestion(index) {
  let q = allQuestions[index];
  panel2.innerHTML = "";

  let heading = document.createElement("h2");
  heading.innerText = "Question";
  panel2.appendChild(heading);

  let details = document.createElement("div");
  details.innerHTML = `<h3>${q.subject}</h3><p>${q.question}</p>`;
  details.style.backgroundColor = "#f1f1f1";
  details.style.padding = "20px";
  details.style.borderRadius = "5px";
  details.style.marginBottom = "20px";

  let resolveBtn = document.createElement("button");
  resolveBtn.innerText = "Resolve";
  applyButtonStyle(resolveBtn);
  resolveBtn.style.float = "right";
  resolveBtn.onclick = function () {
    allQuestions.splice(index, 1);
    saveData();
    renderQuestionList();
    showQuestionForm();
  };

  details.appendChild(resolveBtn);
  panel2.appendChild(details);

  let responseHeading = document.createElement("h2");
  responseHeading.innerText = "Responses";
  panel2.appendChild(responseHeading);

  let responseBox = document.createElement("div");
  responseBox.style.backgroundColor = "#fff";
  responseBox.style.border = "1px solid #ccc";
  responseBox.style.borderRadius = "5px";
  responseBox.style.padding = "15px";
  responseBox.style.marginBottom = "20px";

  q.answers.forEach((r, ri) => {
    r.likes ??= 0;
    r.dislikes ??= 0;
    r.replies ??= [];

    let res = document.createElement("div");
    res.style.backgroundColor = "#f8f9fa";
    res.style.padding = "10px";
    res.style.borderRadius = "5px";
    res.style.marginBottom = "10px";
    res.style.border = "1px solid #ccc";

    let info = document.createElement("div");
    info.innerHTML = `<small>${r.date}</small><h4>${r.name}</h4><p>${r.comment}</p>`;
    res.appendChild(info);

    let controlBox = document.createElement("div");
    controlBox.style.marginBottom = "10px";

    let likeBtn = document.createElement("button");
    likeBtn.innerText = `👍 ${r.likes}`;
    applyButtonStyle(likeBtn);
    likeBtn.onclick = () => {
      r.likes++;
      saveData();
      showFullQuestion(index);
    };

    let dislikeBtn = document.createElement("button");
    dislikeBtn.innerText = `👎 ${r.dislikes}`;
    applyButtonStyle(dislikeBtn);
    dislikeBtn.onclick = () => {
      r.dislikes++;
      saveData();
      showFullQuestion(index);
    };

    let toggleReply = document.createElement("button");
    toggleReply.innerText = "💬 Reply";
    applyButtonStyle(toggleReply);

    let deleteBtn = document.createElement("button");
    deleteBtn.innerText = "❌ Delete";
    applyButtonStyle(deleteBtn);
    deleteBtn.onclick = () => {
      if (confirm("Delete this response?")) {
        allQuestions[index].answers.splice(ri, 1);
        saveData();
        showFullQuestion(index);
      }
    };

    controlBox.appendChild(likeBtn);
    controlBox.appendChild(dislikeBtn);
    controlBox.appendChild(toggleReply);
    controlBox.appendChild(deleteBtn);
    res.appendChild(controlBox);

  r.replies.forEach((rep, replyIndex) => {
  let replyDiv = document.createElement("div");
  replyDiv.style.marginLeft = "20px";
  replyDiv.style.backgroundColor = "#eeeeee";
  replyDiv.style.padding = "8px";
  replyDiv.style.borderRadius = "5px";
  replyDiv.style.marginTop = "5px";

  let content = document.createElement("span");
  content.innerHTML = `<small>${rep.date}</small><strong> ${rep.name}</strong>: ${rep.comment}`;
  
  let delReplyBtn = document.createElement("button");
  delReplyBtn.innerText = "❌";
  delReplyBtn.style.marginLeft = "10px";
  delReplyBtn.style.backgroundColor = "#cc0000";
  delReplyBtn.style.color = "white";
  delReplyBtn.style.border = "none";
  delReplyBtn.style.borderRadius = "3px";
  delReplyBtn.style.cursor = "pointer";
  delReplyBtn.onclick = () => {
    if (confirm("Delete this comment?")) {
      r.replies.splice(replyIndex, 1);
      saveData();
      showFullQuestion(index);
    }
  };

  replyDiv.appendChild(content);
  replyDiv.appendChild(delReplyBtn);
  res.appendChild(replyDiv);
});


    let replySection = document.createElement("div");
    replySection.style.marginTop = "10px";
    replySection.style.display = "none";

    let replyName = document.createElement("input");
    replyName.placeholder = "Name";
    applyInputStyle(replyName);

    let replyText = document.createElement("input");
    replyText.placeholder = "Comment";
    applyInputStyle(replyText);

    let replySubmit = document.createElement("button");
    replySubmit.innerText = "Submit Reply";
    applyButtonStyle(replySubmit);
    replySubmit.onclick = () => {
      let name = replyName.value.trim();
      let comment = replyText.value.trim();
      if (name && comment) {
        r.replies.push({ name, comment, date: new Date().toLocaleString() });
        saveData();
        showFullQuestion(index);
      } else {
        alert("Name and comment required for reply");
      }
    };

    replySection.appendChild(replyName);
    replySection.appendChild(replyText);
    replySection.appendChild(replySubmit);

    toggleReply.onclick = () => {
      replySection.style.display = replySection.style.display === "none" ? "block" : "none";
    };

    res.appendChild(replySection);
    responseBox.appendChild(res);
  });

  panel2.appendChild(responseBox);

  let addHeading = document.createElement("h2");
  addHeading.innerText = "Add Response";
  panel2.appendChild(addHeading);

  let nameInput = document.createElement("input");
  nameInput.placeholder = "Enter Name";
  applyInputStyle(nameInput);

  let commentInput = document.createElement("textarea");
  commentInput.placeholder = "Enter Comment";
  applyTextareaStyle(commentInput);

  let submitBtn = document.createElement("button");
  submitBtn.innerText = "Submit";
  applyButtonStyle(submitBtn);
  submitBtn.onclick = function () {
    let name = nameInput.value.trim();
    let comment = commentInput.value.trim();
    if (name && comment) {
      let date = new Date().toLocaleString();
      allQuestions[index].answers.push({ name, comment, date, likes: 0, dislikes: 0, replies: [] });
      saveData();
      showFullQuestion(index);
    } else {
      alert("Both Name and Comment required");
    }
  };

  panel2.appendChild(nameInput);
  panel2.appendChild(commentInput);
  panel2.appendChild(submitBtn);
}

function filterQuestions(term) {
  let lower = term.toLowerCase();
  allQuestionElements.forEach(({ element, subject, question }) => {
    const match = subject.toLowerCase().includes(lower) || question.toLowerCase().includes(lower);
    element.style.display = match ? "block" : "none";
  });
}

function applyButtonStyle(btn) {
  btn.style.padding = "6px 10px";
  btn.style.marginRight = "5px";
  btn.style.marginTop = "5px";
  btn.style.backgroundColor = "#e8201dff";
  btn.style.color = "white";
  btn.style.border = "none";
  btn.style.borderRadius = "5px";
  btn.style.cursor = "pointer";
  btn.style.fontSize = "14px";
}

function applyInputStyle(input) {
  input.style.width = "45%";
  input.style.padding = "10px";
  input.style.fontSize = "16px";
  input.style.marginBottom = "10px";
}

function applyTextareaStyle(textarea) {
  textarea.style.width = "100%";
  textarea.style.height = "100px";
  textarea.style.padding = "10px";
  textarea.style.fontSize = "16px";
  textarea.style.marginBottom = "10px";
}

function saveData() {
  localStorage.setItem("questions", JSON.stringify(allQuestions));
}

renderQuestionList();

