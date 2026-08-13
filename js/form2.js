//评论发布
$(document).ready(function () {

    $("#btn_comment").click(function () {
        var title = $("#title").val();
        var author = $("#author").val();
        var comment = $("#comment").val();
        var name = $("#name").val();
        saveInfo(title, author, comment, name);
    });
})

function saveInfo(title, author, comment, name) {
    var dataJson = '{"title":"' + title + '","author":"' + author + '","name":"' + name + '","comment":"' + comment + '"}';
    $.ajax({
        type: "Post", //http通信传参方式
        url: "../server/ArticleManage.aspx/newcomment", //服务器端资源
        contentType: "application/json; charset=utf-8", //客户端传值
        dataType: "json", //服务器传值格式
        data: dataJson,
        //回调函数：
        success: function (data) {
            var i = data.d;
            if (i > 0) {
                alert("发布成功！");
                window.location = "detail1.html";
            } else {
                alert("发布失败！");
            }
        },
        error: function (err) {
            alert(err);
        }
    });
}