var currentUser;
$(document).ready(function () {
    // 页面加载完成后执行 userIsLogin 函数
    userIsLogin();
    $("#btn_save").click(function () {
        var title = $("#title").val();
        var content = $("#content").val();
        var type = $("#type").val(); // 获取用户选择的文章类型

        // 判断是否已登录
        if (currentUser === null) {
            alert("请先登录！");
        } else {
            var author = currentUser.name; // 获取已登录用户的姓名作为作者
            saveInfo(title, author, content, type);
        }
    });
});
function saveInfo(title, author, content, type) {
    var dataJson = '{"title":"' + title + '","author":"' + author + '","content":"' + content + '","type":"' + type + '"}';
    $.ajax({
        type: "Post", //http通信传参方式
        url: "../server/ArticleManage.aspx/newArticle", //服务器端资源
        contentType: "application/json; charset=utf-8", //客户端传值
        dataType: "json", //服务器传值格式
        data: dataJson,
        //回调函数：
        success: function (data) {
            var i = data.d;
            if (i > 0) {
                alert("发布成功！");
                window.location = "list-pic1.html";
            } else {
                alert("发布失败！");
            }
        },
        error: function (err) {
            alert(err);
        }
    });
}