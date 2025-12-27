using Microsoft.AspNetCore.Mvc;
using System.Text.Json;
using System.Text;

namespace PaymentAgent.Api.Controllers;

[ApiController]
[Route("api/[controller]")]
public class AgentController : ControllerBase
{
    private readonly HttpClient _httpClient;
    private const string NodeAgentUrl = "http://localhost:4000/agent/chat";

    public AgentController(IHttpClientFactory httpClientFactory)
    {
        _httpClient = httpClientFactory.CreateClient();
    }

    [HttpPost("chat")]
    public async Task<IActionResult> Chat([FromBody] ChatRequest request)
    {
        if (string.IsNullOrWhiteSpace(request?.Message))
        {
            return BadRequest(new { error = "Message is required" });
        }

        try
        {
            var json = JsonSerializer.Serialize(new { message = request.Message });
            var content = new StringContent(json, Encoding.UTF8, "application/json");

            var response = await _httpClient.PostAsync(NodeAgentUrl, content);

            if (!response.IsSuccessStatusCode)
            {
                return StatusCode((int)response.StatusCode, await response.Content.ReadAsStringAsync());
            }

            var result = await response.Content.ReadAsStringAsync();
            return Ok(result);
        }
        catch (HttpRequestException ex)
        {
            return StatusCode(503, new { error = "Agent service is unavailable", details = ex.Message });
        }
    }
}

public class ChatRequest
{
    public string? Message { get; set; }
}
