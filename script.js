let isChanged = false;

function sayhello() {

    if (isChanged === false) {
        document.querySelector("#title").innerText = "我不是太晚開始 我是現在開始💪";
        document.querySelector("#myImage").src = "https://picsum.photos/300";
        isChanged = true;
    } else {
        document.querySelector("#title").innerText = "讓我進化 🚀";
        document.querySelector("#myImage").src = "https://picsum.photos/400";
        isChanged = false;
    }

}