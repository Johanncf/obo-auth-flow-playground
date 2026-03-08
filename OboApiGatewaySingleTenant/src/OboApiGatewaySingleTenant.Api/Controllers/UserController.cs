using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Microsoft.Graph;
using Microsoft.Identity.Web;

namespace OboApiGatewaySingleTenant.Api.Controllers
{
    [Authorize]
    [Route("api/[controller]")]
    [ApiController]
    public class UserController : ControllerBase
    {
        [HttpGet("list-approles-assignments")]
        public async Task<IActionResult> ListAppRolesAssignments(GraphServiceClient graphServiceClient)
        {
            var userObjId = User.GetObjectId();
            var userMeResponse = await graphServiceClient.Me.GetAsync();
            var response = await graphServiceClient.Users[userObjId].AppRoleAssignments.GetAsync();
            var roles = response?.Value?.Select(role => role.AppRoleId);
            return Ok(roles);
        }
    }
}
