let taskInput = document.querySelector(".task-input");
let addButton = document.querySelector(".add-button");

let taskList = [];

addButton.addEventListener("click", addTask);

function addTask() {
  let taskContent = taskInput.value;
  taskList.push(taskContent);
  console.log(taskList);
  render();
}

function render() {
  let resultHTML = "";
  let taskBoard = document.querySelector(".task-board");

  for (let i = 0; i < taskList.length; i++) {
    resultHTML += `<div class="task-item">
            <div>${taskList[i]}</div>
            <div>
              <button>확인</button>
              <button>삭제</button>
            </div>
          </div>`;
  }
  taskBoard.innerHTML = resultHTML;
}
