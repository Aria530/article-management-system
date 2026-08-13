$(document).ready(function () {
    $("#btn_login").click(function () {
        var name = $("#name").val();
        var psw = $("#psw").val();
        if (name == "" || psw == "") {
            alert("用户名或密码不能为空，请重新输入！");
            return;
        }
        var data = "{'userName':'" + name + "','passWord':'" + psw + "'}";

        $.ajax({
            type: "Post",
            // 方法所在页面和方法名
            url: "../server/ArticleManage.aspx/userIsValid", //服务器端资源
            //        url: path + action,
            contentType: "application/json; charset=utf-8",
            dataType: "json",
            data: data,
            success: function (data) {
                data = data.d;
                if (data != "false") {
                    window.location = "index.html";
                }
                else {
                    alert('登录失败，请检查账户！');
                }
            },
            error: function (er) {
                alert(er);
            }
        });
    });
});