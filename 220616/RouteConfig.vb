Imports System.Web.Mvc
Imports System.Web.Routing

Public Class RouteConfig
    Public Shared Sub RegisterRoutes(ByVal routes As RouteCollection)
        routes.IgnoreRoute("{resource}.axd/{*pathInfo}")

        ' Default Route
        routes.MapRoute(
            name:="Default",
            url:="{controller}/{action}/{id}",
            defaults:=New With {.controller = "Home", .action = "Index", .id = UrlParameter.Optional}
        )

        ' Custom Route with name and id parameters
        routes.MapRoute(
            name:="Hello",
            url:="{controller}/{action}/{name}/{id}",
            defaults:=New With {.controller = "HelloWorld", .action = "Welcome", .name = UrlParameter.Optional, .id = UrlParameter.Optional}
        )
    End Sub
End Class
