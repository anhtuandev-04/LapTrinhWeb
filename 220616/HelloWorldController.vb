Imports System.Web.Mvc

Namespace _220616.Controllers
    Public Class HelloWorldController
        Inherits Controller
        Function Index() As ActionResult
            Return View()
        End Function

        ' GET: /HelloWorld/Welcome/Scott/3
        Function Welcome(ByVal name As String, Optional ByVal id As Integer = 1) As ActionResult
            Dim message As String = HttpUtility.HtmlEncode("Hello " & name & ", ID: " & id)
            Return Content(message)
        End Function

    End Class
End Namespace
