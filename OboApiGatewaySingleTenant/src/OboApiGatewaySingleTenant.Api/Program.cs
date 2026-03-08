using Microsoft.AspNetCore.Authentication.JwtBearer;
using Microsoft.Identity.Web;

var builder = WebApplication.CreateBuilder(args);

var azureAppSecret = builder.Configuration["Api:AzureAppSecret"];

// Add services to the container.
var azureAdConfigSection = builder.Configuration.GetSection("AzureAd");
var graphApi = builder.Configuration.GetSection("Graph");
azureAdConfigSection["ClientCredentials:0:ClientSecret"] = azureAppSecret;
builder.Services.AddAuthentication(JwtBearerDefaults.AuthenticationScheme)
    .AddMicrosoftIdentityWebApi(azureAdConfigSection, subscribeToJwtBearerMiddlewareDiagnosticsEvents: true)
    .EnableTokenAcquisitionToCallDownstreamApi()
    .AddMicrosoftGraph(graphApi)
    .AddDownstreamApi("SelfApi", builder.Configuration.GetSection("SelfApi"))
    .AddDownstreamApi("DownstreamApi", builder.Configuration.GetSection("DownstreamApi"))
    .AddInMemoryTokenCaches();

builder.Services.AddCors(options =>
{
    options.AddPolicy("CORS", setup =>
    {
        setup.AllowAnyOrigin()
            .AllowAnyMethod()
            .AllowAnyHeader();
    });
});

builder.Services.AddControllers();
// Learn more about configuring OpenAPI at https://aka.ms/aspnet/openapi
builder.Services.AddOpenApi();

var app = builder.Build();

// Configure the HTTP request pipeline.
if (app.Environment.IsDevelopment())
{
    app.MapOpenApi();
}

app.UseCors("CORS");

app.UseHttpsRedirection();

app.UseAuthentication();

app.UseAuthorization();

app.MapControllers();

app.Run();
