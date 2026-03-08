using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Microsoft.Identity.Abstractions;

namespace OboApiGatewaySingleTenant.Api.Controllers;

[Authorize]
[ApiController]
[Route("[controller]")]
public class WeatherForecastController : ControllerBase
{
    private static readonly string[] Summaries =
    [
        "Freezing", "Bracing", "Chilly", "Cool", "Mild", "Warm", "Balmy", "Hot", "Sweltering", "Scorching"
    ];

    [HttpGet(Name = "GetWeatherForecast")]
    public async Task<IActionResult> Get(IDownstreamApi downstreamApi)
    {
        var response = await downstreamApi.CallApiForUserAsync(
            "DownstreamApi",
            options =>
            {
                options.RelativePath = "WeatherForecast";
            });

        var content = await response.Content.ReadAsStringAsync();

        return Ok(content);
    }
}
