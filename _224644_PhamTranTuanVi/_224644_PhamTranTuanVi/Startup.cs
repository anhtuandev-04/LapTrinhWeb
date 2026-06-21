using Microsoft.Owin;
using Owin;

[assembly: OwinStartupAttribute(typeof(_224644_PhamTranTuanVi.Startup))]
namespace _224644_PhamTranTuanVi
{
    public partial class Startup
    {
        public void Configuration(IAppBuilder app)
        {
            ConfigureAuth(app);
        }
    }
}
