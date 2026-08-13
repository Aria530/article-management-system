var article;
var id;
var currentUser;
//获取地址栏参数
function getQueryStringByName(name) {
    var result = location.search.match(new RegExp("[\?\&]" + name + "=([^\&]+)", "i"));
    if (result == null || result.length < 1) {
        return "";
    }
    return result[1];
}

$(document).ready(function () {
    var id = getQueryStringByName("id");
    getArticleInfoByID(id);
    getcommentList(id);
})

function getArticleInfoByID(id) {
    var dataJson = '{"id":"' + id + '"}';
    $.ajax({
        type: "Post", //http通信传参方式
        url: "../server/ArticleManage.aspx/getArticleInfoByID", //服务器端资源
        contentType: "application/json; charset=utf-8", //客户端传值
        dataType: "json", //服务器传值格式
        data: dataJson,
        //回调函数：
        success: function (data) {
            article = data.d;
            $("#title").html(article.ArticleTitle);
            $("#author").html(article.Author);
            $("#content").html(article.ArticleContent);
            $("#time").html(article.time);
        },
        error: function (err) {
            alert(err);
        }
    });
}

//发布评论
$(document).ready(function () {
    userIsLogin();
    $("#btn_comment").click(function () {
        var comment = $("#comment").val();
        var id = getQueryStringByName("id");
        // 判断是否已登录
        if (currentUser === null) {
            alert("请先登录！");
        }
        else if (comment.length == "") {
            alert("内容不能为空");
            return;
        } else {
            saveinfo(comment, id);
        }
    });
});
function saveinfo(comment, id) {
    var name = $("#info").text();
    var dataJson = '{"comment":"' + comment + '","id":"' + id + '","name":"' + name + '"}';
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
                alert("发布成功！")
                $("#commentList_container").load(location.href + "#commentList_container")
                $("#comment").load(location.href + "#comment");  
            } else {
                alert("发布失败！");
            }
        },
        error: function (err) {
            alert(err);
        }
    });
}

//获取评论列表
function getcommentList(id) {
    var dataJson = "{'id':'" + id + "'}";
    $.ajax({
        type: "Post", //http通信传参方式
        url: "../server/ArticleManage.aspx/getcommentList", //服务器端资源
        contentType: "application/json; charset=utf-8", //客户端传值
        dataType: "json", //服务器传值格式
        data: dataJson,
        //回调函数：
        success: function (data) {
            commentList = data.d;
            var aStr = "";
            for (var i = 0; i < commentList.length; i++) {
                aStr += "<div><div>" + commentList[i].name + " &nbsp;&nbsp;&nbsp;&nbsp;" + commentList[i].comment + "&nbsp;&nbsp;&nbsp;&nbsp;" + commentList[i].time + "&nbsp;&nbsp;&nbsp;<div><li style='margin-left:600px;margin-top:-20px;'><button onclick='del2(" + commentList[i].commentID + "); '>删除</button></li></div>";
            }
            aStr += "";
            $("#commentList_container").html(aStr);
        },
        error: function (err) {
            alert(err);
        }
    });
}

//删除评论
function del2(commentID) {
    if (currentUser === null) {
        alert("用户未登录");
    } else if (currentUser.role === "用户") {
        alert("无权限删除");
    }
    else {
        var objson = "{'commentID':'" + commentID + "'}";
        $.ajax({
            type: "Post",
            url: "../server/ArticleManage.aspx/del2",
            contentType: "application/json; charset=utf-8",
            dataType: "json",
            data: objson,
            success: function (data) {
                var i = data.d;
                if (i > 0) {
                    alert("删除成功")
                    $("#commentList_container").load(location.href + "#commentList_container");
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
}




