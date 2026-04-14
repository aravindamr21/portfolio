var mycnt = document.getElementById("mycnt");
var contactbtn = document.getElementById("contactbutton");
function deleteitem() {
    mycnt.style.display = "none";
    document.getElementById("hcc").style.opacity = "1";
}
contactbtn.addEventListener("click", function () {
    mycnt.style.display = "block";
    document.getElementById("hcc").style.opacity = "0";
});

// <=======================project==========================>

var propopup6 = document.getElementById("propopup6");
var vm = document.getElementById("vm");
function vm6() {
    propopup6.style.display = "none";
    oppro.style.opacity = "1";
}
function vm5() {
    propopup5.style.display = "none";
    oppro.style.opacity = "1";
}
function vm4() {
    propopup4.style.display = "none";
    oppro.style.opacity = "1";
}
function vm3() {
    propopup3.style.display = "none";
    oppro.style.opacity = "1";
}
function vm2() {
    propopup2.style.display = "none";
    oppro.style.opacity = "1";
}
function vm1() {
    propopup1.style.display = "none";
    oppro.style.opacity = "1";
}


var viewmore1 = document.getElementById("viewmore1");
var oppro = document.getElementById("proj");
viewmore1.addEventListener("click", function () {
    propopup1.style.display = "block";
    oppro.style.opacity = "0.1";
});
var viewmore2 = document.getElementById("viewmore2");
viewmore2.addEventListener("click", function () {
    propopup2.style.display = "block";
    oppro.style.opacity = "0.1";
});
var viewmore3 = document.getElementById("viewmore3");
viewmore3.addEventListener("click", function () {
    propopup3.style.display = "block";
    oppro.style.opacity = "0.1";
});
var viewmore4 = document.getElementById("viewmore4");
viewmore4.addEventListener("click", function () {
    propopup4.style.display = "block";
    oppro.style.opacity = "0.1";
});
var viewmore5 = document.getElementById("viewmore5");
viewmore5.addEventListener("click", function () {
    propopup5.style.display = "block";
    oppro.style.opacity = "0.1";
});
var viewmore6 = document.getElementById("viewmore6");
viewmore6.addEventListener("click", function () {
    propopup6.style.display = "block";
    oppro.style.opacity = "0.1";
});

// <=======skill dtls========>
var s1 = document.getElementById("s1");
s1.addEventListener("click", function () {
    document.getElementById("det-java").style.display = "block";
    s1.style.opacity = "0";
})

function djavadel() {
    document.getElementById("det-java").style.display = "none";
    s1.style.opacity = "1";
}

var s2 = document.getElementById("s2");
s2.addEventListener("click", function () {
    document.getElementById("det-sql").style.display = "block";

})

function dsqldel() {
    document.getElementById("det-sql").style.display = "none";

}
var s3 = document.getElementById("s3");
s3.addEventListener("click", function () {
    document.getElementById("det-aws").style.display = "block";

})

function dawsdel() {
    document.getElementById("det-aws").style.display = "none";

}
var s4 = document.getElementById("s4");
s4.addEventListener("click", function () {
    document.getElementById("det-html").style.display = "block";

})

function dhtmldel() {
    document.getElementById("det-html").style.display = "none";

}
var s5 = document.getElementById("s5");
s5.addEventListener("click", function () {
    document.getElementById("det-css").style.display = "block";

})

function dcssdel() {
    document.getElementById("det-css").style.display = "none";

}
var s6 = document.getElementById("s6");
s6.addEventListener("click", function () {
    document.getElementById("det-js").style.display = "block";

})

function djsdel() {
    document.getElementById("det-js").style.display = "none";

}

var s7 = document.getElementById("s7");
s7.addEventListener("click", function () {
    document.getElementById("det-ga").style.display = "block";

})

function dgadel() {
    document.getElementById("det-ga").style.display = "none";

}

var s8 = document.getElementById("s8");
s8.addEventListener("click", function () {
    document.getElementById("det-dc").style.display = "block";

})

function ddcdel() {
    document.getElementById("det-dc").style.display = "none";

}
var s9 = document.getElementById("s9");
s9.addEventListener("click", function () {
    document.getElementById("det-plc").style.display = "block";

})

function dplcdel() {
    document.getElementById("det-plc").style.display = "none";

}
var s10 = document.getElementById("s10");
s10.addEventListener("click", function () {
    document.getElementById("det-tf").style.display = "block";

})

function dtfdel() {
    document.getElementById("det-tf").style.display = "none";

}


var res = document.getElementById("resbtn");
var contact = document.getElementById("contactbutton");

res.addEventListener("mouseover", () => {
    contact.style.background = "linear-gradient(135deg, #0077b5, #00a0dc)";
});

res.addEventListener("mouseout", () => {
    contact.style.background = "";
});