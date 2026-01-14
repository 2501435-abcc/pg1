//ローカルストレージから読み込み
let records;
let data = localStorage.getItem("records");

if(data == null){
    records = [];
}else{
    records = JSON.parse(data);
}

let inputDate = document.getElementById("date");
let inputWeight = document.getElementById("weight");
let recordButton = document.getElementById("record");
let list = document.getElementById("list");

//記録一覧表示関数
function addWeight(){
    list.innerHTML = "";

    records.forEach(function(record, index){
        let item = document.createElement("div");
        let text = document.createElement("p");
        let button = document.createElement("button");
    
        //前回比
        let diff = "-";
        if(index > 0){
            let value = record.weight - records[index-1].weight;
            diff = value.toFixed(1) + "kg";
        }
        text.textContent = `
            日付：${record.date}/
            体重：${record.weight}/
            前回比：${diff}
        `;

        //削除ボタン
        button.textContent = "削除";
        button.addEventListener("click", function(){
            records.splice(index,1);
            localStorage.setItem("records", JSON.stringify(records));
            addWeight();
        });
        
        item.appendChild(text);
        item.appendChild(button);
        list.appendChild(item);
    });      
}

//記録ボタンの処理
recordButton.addEventListener("click", function(){
    let date = inputDate.value;
    let weight = Number(inputWeight.value);

    if(!date || !weight){
        alert("日付と体重を入力してください");
        return;
    }
    
    let record = {date : date, weight : weight};

    records.push(record);
    localStorage.setItem("records", JSON.stringify(records));
    
    inputWeight.value = "";
    
    addWeight();
});

//初期表示
addWeight();

