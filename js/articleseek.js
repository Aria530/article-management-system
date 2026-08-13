$(document).ready(function () {
    $("#btn_seek").click(function () {
        var no = $('#seek').val();
        var objson = "{'seek':'" + no + "'}";
        $.ajax({
            type: "Post",
            url: "../server/ArticleManage.aspx/getArticleListData",
            contentType: "application/json; charset=utf-8",
            dataType: "json",
            data: objson,
            success: function (data) {
                articleList = data.d;
                var aStr = "";
                for (var i = 0; i < articleList.length; i++) {
                    aStr += "<li class='text'><a href='list1.html?id = " + articleList[i].ArticleID + "'>" + articleList[i].ArticleTitle + "——" + articleList[i].Author + "</a></li>";
                }
                $("#articleList_container").html(aStr);
            },
            error: function (err) {
                alert(err);
            }
        });
    });
});
