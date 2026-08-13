using System;
using System.Collections.Generic;
using System.Linq;
using System.Web;
using System.Web.UI;
using System.Web.UI.WebControls;
using System.Web.Services;
using WebApplication11;
using System.Xml.Linq;
using System.Runtime.Remoting.Contexts;
using System.Data.SqlClient;


namespace WebApplication11.server
{
    public partial class ArticleManage : System.Web.UI.Page
    {
        protected void Page_Load(object sender, EventArgs e)
        {

        }
        //退出登录
        [WebMethod]
        public static string logout()
        {
            HttpContext.Current.Session["userInfo"] = null;
            return "true";
        }
        //判断用户
        [WebMethod]
        public static User userIsLogin()
        {
            User currentUser;
            if (HttpContext.Current.Session["userInfo"] != null)
            {
                currentUser = HttpContext.Current.Session["userInfo"] as User;
                return currentUser;
            }
            else
            {
                return null;
            }
        }

        //登录
        [WebMethod]
        public static string userIsValid(string userName, string passWord)
        {
            //数据库查询
            ArticleManageEntities ef = new ArticleManageEntities();
            string sql = " select * from [User] where name='" + userName + "' and psw='" + passWord + "'";
            List<User> list = ef.Database.SqlQuery<User>(sql).ToList();
            if (list.Count() == 1)
            {
                HttpContext.Current.Session["userInfo"] = list[0];
                return "true";
            }
            else
            {
                return "false";
            }
        }

        //注册
        [WebMethod]
        public static int regIsValid(string userName, string passWord)
        {
            ArticleManageEntities entity = new ArticleManageEntities();//连接数据库
            string sql = @"insert into [User](name,psw) values ('" + userName + "','" + passWord + "')";//查询指令
            int add = entity.Database.ExecuteSqlCommand(sql);
            return add;
        }

        //获取文章分类列表
        [WebMethod]
        public static List<Articles> getArticleList(string type)
        {
            //数据库查询
            ArticleManageEntities ef = new ArticleManageEntities();
            string sql = "select * from dbo.Articles where type='" + type + "'";
            List<Articles> list = ef.Database.SqlQuery<Articles>(sql).ToList();
            return list;
        }

        //首页文章分类
        [WebMethod]
        public static List<Articles> getArticleListA()
        {
            //数据库查询
            ArticleManageEntities ef = new ArticleManageEntities();
            string sql = " select * from dbo.Articles order by time desc";
            List<Articles> list = ef.Database.SqlQuery<Articles>(sql).ToList();
            return list;
        }

        //获取评论列表
        [WebMethod]
        public static List<Comment> getcommentList(string id)
        {
            int ID = int.Parse(id);
            //数据库查询
            ArticleManageEntities ef = new ArticleManageEntities();
            string sql = " select * from dbo.Comment where AID=" + ID;
            List<Comment> list = ef.Database.SqlQuery<Comment>(sql).ToList();
            return list;
        }
        
        //修改文章数据反显
        [WebMethod]
        public static List<Articles> GetArtNo(string ArticleID)
        {
            ArticleManageEntities entity = new ArticleManageEntities();//连接数据库
            string sql = "select * from Articles where ArticleID = '" + ArticleID + "'";
            List<Articles> list = entity.Database.SqlQuery<Articles>(sql).ToList<Articles>();
            return list;
        }

        //保存修改
        [WebMethod]
        public static int saveArticle(string title, string content, string author, string type, string id)
        {

            ArticleManageEntities entity = new ArticleManageEntities();
            string sql = @"update Articles set ArticleTitle = '" + title + "', ArticleContent = '" + content + "', Author = '" + author + "', type = '" + type + "' where ArticleID=" + id;
            int up = entity.Database.ExecuteSqlCommand(sql);
            return up;
        }

        //查询文章
        [WebMethod]
        public static List<Articles> getArticleListData(string seek)
        {
            //数据库查询
            ArticleManageEntities ef = new ArticleManageEntities();
            string sql = "select * from Articles where ArticleID like '" + seek + "%'or ArticleTitle like '" + seek + "%'or ArticleContent like '" + seek + "%'or Author like '" + seek + "%'";
            List<Articles> list = ef.Database.SqlQuery<Articles>(sql).ToList();
            //vs2012+
            //List<Articles> list = ef.Database.SqlQuery<Articles>(sql).ToList();
            return list;
        }

        //删除文章
         [WebMethod]
         public static int del(string ArticleID)
         {
             ArticleManageEntities entity = new ArticleManageEntities();
             string sql = @"delete from Articles where ArticleID = '" + ArticleID + "'";
             int i = entity.Database.ExecuteSqlCommand(sql);
             return i;
         }
 
        //删除评论
        [WebMethod]
        public static int del2(string commentID)
        {
            ArticleManageEntities entity = new ArticleManageEntities();
            string sql = @"delete from Comment where commentID = '" + commentID + "'";
            int i = entity.Database.ExecuteSqlCommand(sql);
            return i;
        }

        //文章详情
        [WebMethod]
        public static Articles getArticleInfoByID(string id)
        {
            int ID = int.Parse(id);
            //数据库查询
            ArticleManageEntities ef = new ArticleManageEntities();

            Articles model = ef.Articles.Where(a => a.ArticleID == ID).First();

            return model;
        }

        //文章发布
        [WebMethod]
        public static int newArticle(string title, string author, string content, string type)
        {
            ArticleManageEntities entity = new ArticleManageEntities();

            if (string.IsNullOrEmpty(author))
            {
                User currentUser = HttpContext.Current.Session["userInfo"] as User;
                if (currentUser != null)
                {
                    author = currentUser.name;
                }
            }

            string sql = "Insert into Articles (ArticleTitle, Author, ArticleContent, type, time) values('" + title + "','" + author + "','" + content + "','" + type + "',CAST(Getdate() as date))";
            int add = entity.Database.ExecuteSqlCommand(sql);
            return add;
        }

        // 三级页面评论发布
        [WebMethod]
        public static int newcomment(string comment, string id, string name)
        {
            int ID = int.Parse(id);
            // 创建数据库上下文
            ArticleManageEntities entity = new ArticleManageEntities();//连接数据库
            
            string sql = " Insert into Comment (AID,comment, name,time) values ('" + id + "','" + comment + "','" + name + "',CAST(Getdate() as date))";// 查询指令
            int add = entity.Database.ExecuteSqlCommand(sql);
            return add;
        }

        //个人发布获取
        [WebMethod]
        public static List<Articles> getOneArticleListData(string Author)
        {
            //数据库查询
            ArticleManageEntities ef = new ArticleManageEntities();
            string sql = " select * from Articles where Author='" + Author + "'";
            //List<Articles> list = ef.Database.SqlQuery<Articles>(sql).ToList();
            List<Articles> list = ef.Database.SqlQuery<Articles>(sql).ToList();
            //vs2012+
            //List<Articles> list = ef.Database.SqlQuery<Articles>(sql).ToList();
            return list;
        }

    }
}