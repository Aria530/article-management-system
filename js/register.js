$(document).ready(function () {
    $("#btn_register").click(function () {
        var name = $("#name").val();
        var psw = $("#psw").val();
        var pswd = $("#pswd").val();

        if (name == "" || psw == "" || pswd == "") {
            alert("用户名或密码不能为空，请重新输入！");
            return;
        }
        if (psw != pswd) {
            alert("两次密码不符，请重新输入！");
            return;
        }
        var jsonData = "{'userName':'" + name + "','passWord':'" + psw + "'}";

        $.ajax({
            type: "Post",
            // 方法所在页面和方法名
            url: "../server/ArticleManage.aspx/regIsValid", //服务器端资源
            //        url: path + action,
            contentType: "application/json; charset=utf-8",
            dataType: "json",
            data: jsonData,
            success: function (data) {
                var i = data.d;
                if (i > 0) {
                    alert("注册成功");
                    window.location = "login.html";
                }

                else {
                    alert('注册失败，请检查账户！');
                }
            },
            error: function (err) {
                alert(err);
            }
        });

    });
});