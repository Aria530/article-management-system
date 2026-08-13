var id;
function getQueryStringByName(name) {
    var result = location.search.match(new RegExp("[\?\&]" + name + "=([^\&]+)", "i"));
    if (result == null || result.length < 1) {
        return "";
    }
    return result[1];
}

$(document).ready(function () {
    var id = getQueryStringByName("id");
    up(id);
})

function up(ArticleID) {
    id = ArticleID;
    var objson = "{'ArticleID':'" + ArticleID + "'}";
    $.ajax({
        type: "Post",
        url: "../server/ArticleManage.aspx/GetArtNo",
        contentType: "application/json; charset=utf-8",
        dataType: "json",
        data: objson,
        success: function (data) {
            var sss = data.d[0];
            $("#title").val(sss.ArticleTitle);
            $("#content").val(sss.ArticleContent);
            $("#author").val(sss.Author)
            $("#type").val(sss.type)

        },
        error: function (err) {
            alert(err);
        }

    });
}
$(document).ready(function () {
    $("#update").click(function () {
        var title = $("#title").val();
        var content = $("#content").val();
        var author = $("#author").val();
        var type = $("#type").val();
        var objson = "{'title':'" + title + "','content':'" + content + "','author':'" + author + "','type':'" + type + "','id':'" + id + "'}";
        $.ajax({
            type: "Post",
            url: "../server/ArticleManage.aspx/saveArticle", //服务器端资源
            contentType: "application/json; charset=utf-8",
            dataType: "json",
            data: objson,
            success: function (data) {
                var i = data.d;
                if (i > 0) {
                    alert("编辑成功");
                    window.location = "list-pic1.html";

                }
                else {
                    alert("编辑失败");
                    window.location = "list1.html";
                }
            },
            error: function (err) {
                alert(err);
            }
        });
    });
})