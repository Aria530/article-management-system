var articleList;
var currentUser;

$(document).ready(function () {
    userIsLogin();
    $("#btn_savearticle").click(function () {
        window.location.href = "form1.html";
    });
});

function userIsLogin() {
    $.ajax({
        type: "Post",
        // 方法所在页面和方法名
        url: "../Server/ArticleManage.aspx/userIsLogin",
        contentType: "application/json; charset=utf-8",
        dataType: "json",
        success: function (data) {
            currentUser = data.d;
            if (currentUser == null) {
                return;
            }
            else {
                $("#info").html(currentUser.name);
                getArticleList(currentUser.name);
            }
        },
        error: function (er) {
        }
    });
}
function getArticleList(Author) {
    var dataJson = '{"Author":"' + Author + '"}';
    $.ajax({
        type: "Post", //http通信传参方式
        url: "../server/ArticleManage.aspx/getOneArticleListData", //服务器端资源
        contentType: "application/json; charset=utf-8", //客户端传值
        dataType: "json", //服务器传值格式
        data: dataJson,
        //回调函数：
        success: function (data) {
            articleList = data.d;
            var aStr = "<ul>";
            for (var i = 0; i < articleList.length; i++) {
                aStr += "<li class='text'><a href='detail1.html?id=" + articleList[i].ArticleID + "'>" + articleList[i].ArticleTitle + " ——" + articleList[i].Author + '</a><span>' + articleList[i].time + "</span></li>&nbsp&nbsp&nbsp<button onclick='del(" + articleList[i].ArticleID + "); '>删除</button>&nbsp;&nbsp;&nbsp;&nbsp;<button><a href='form2.html?id=" + articleList[i].ArticleID + "'>修改</a></button>";
            }
            aStr += "</ul>";
            $("#articleList").html(aStr);
        },
        error: function (err) {
            alert(err);
        }
    });
}
