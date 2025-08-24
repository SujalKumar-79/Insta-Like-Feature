const container = document.querySelector("#container");
const heart = document.querySelector("i");
const like = document.querySelector("#liked");
let flag = false;

function like_done() {
    heart.style.transform = "translate(-50%, -50%) scale(1.1)";
    heart.style.opacity = "0.8";

    setTimeout(function() {
        heart.style.transform = "translate(-50%, -50%) scale(0)";
        heart.style.opacity = "0";
    }, 750);

    like.style.color = "red";

    flag = true;
}

function remove_like() {
    like.style.color = "white";
    flag = false;
}

container.addEventListener("dblclick", like_done);

like.addEventListener("click", function() {
    if (flag === false) {
        like_done();
    } else {
        remove_like();
    }
});