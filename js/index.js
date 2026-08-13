
var currentUser;

$(document).ready(function () {
    userIsLogin();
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
            } else {
                $("#info").html("欢迎" + currentUser.name);
            }
        },
        error: function (er) {
        }
    });
}