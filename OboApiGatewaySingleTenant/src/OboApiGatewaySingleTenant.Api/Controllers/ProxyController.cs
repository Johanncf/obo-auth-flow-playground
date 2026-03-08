using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Microsoft.Identity.Abstractions;

namespace OboApiGatewaySingleTenant.Api.Controllers
{
    [Authorize]
    [Route("api/[controller]")]
    [ApiController]
    public class ProxyController : ControllerBase
    {
        [HttpGet("{serviceName}/{downstreamPath}")]
        public async Task<IActionResult> CallDownstreamEndpoint(
            string serviceName, string downstreamPath, IDownstreamApi downstreamApi)
        {
            var response = await downstreamApi.CallApiAsync(serviceName, options =>
            {
                options.RelativePath = downstreamPath;
            });

            var content = await response.Content.ReadAsStreamAsync();
            return Ok(content);
        }
    }
}
