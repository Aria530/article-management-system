var articleList;

$(document).ready(function () {
    getArticleList('小说');
})
    function getArticleList(Class) {
        var jsondata = "{type:'" + Class + "'}";
        $.ajax({
            type: "Post", //http通信传参方式
            url: "../server/ArticleManage.aspx/getArticleList", //服务器端资源
            contentType: "application/json; charset=utf-8", //客户端传值
            dataType: "json", //服务器传值格式
            data: jsondata,
            //回调函数：
            success: function (data) {
                articleList = data.d;
                var aStr = "<ul>";
                for (var i = 0; i < articleList.length; i++) {
                    aStr += "<li class='text'><a href='detail1.html?id=" + articleList[i].ArticleID + "'>" + articleList[i].ArticleTitle + " ——" + articleList[i].Author + '</a><span>' + articleList[i].time + "</span></li>&nbsp&nbsp&nbsp<button onclick='del(" + articleList[i].ArticleID + "); '>删除</button>&nbsp;&nbsp;&nbsp;&nbsp;<button><a href='form3.html?id=" + articleList[i].ArticleID + "'>修改</a></button>";
                }
                aStr += "</ul>";
                $("#articleList_container").html(aStr);
            },
            error: function (err) {
                alert(err);
            }
        });
    }