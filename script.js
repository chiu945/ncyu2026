let i = 0,
	imgArr = new Array();
imgArr[0] =
	"https://www.ncyu.edu.tw/ncyu/ServerFile/GetByKindEditor/35f41b64-0db1-43fc-92d6-f12b1d31350c?subjectId=74";
imgArr[1] =
	"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRJJXtBuRsWKWhEdan7pumAI32O4iHGNOdDvw&s";
imgArr[2] =
	"https://www.ncyu.edu.tw/Uploads/Icon/8682d59e-1fb4-4588-b0a7-73cbfe4c3783.png";

function showImg() {
	document.getElementById("ico").src = imgArr[i];
	i = (i + 1) % 3;
}

function show() {
	setInterval(showImg, 2000);
}

let title = document.getElementById("title");
let content = document.getElementById("content");
let btn = document.getElementById("btn");
let list = document.getElementById("list");
btn.addEventListener("click", news);
function news() {
	list.innerHTML =
		list.innerHTML +
		`
  <div class="news">
    <h2>${title.value}</h2>
    <p>${content.value}</p><hr>
  </div>
  `;
}