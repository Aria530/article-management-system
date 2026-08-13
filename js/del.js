
function del(ArticleID) {
    var objson = "{'ArticleID':'" + ArticleID + "'}";
    $.ajax({
        type: "Post",
        url: "../server/ArticleManage.aspx/del",
        contentType: "application/json; charset=utf-8",
        dataType: "json",
        data: objson,
        success: function (data) {
            var i = data.d;
            if (i > 0) {
                alert("删除成功")
                window.location = "list-pic1.html";
            }
            else {
                alert("删除失败")
            }
        },
        error: function (err) {
            alert(err);
        }
    });
}
