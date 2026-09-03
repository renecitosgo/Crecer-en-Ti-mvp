$headers = @{ "Content-Type" = "application/json; charset=utf-8" }

function Probar($nombre, $mensaje) {
    Write-Host "`n--- $nombre ---" -ForegroundColor Cyan
    $body = @{ mensaje = $mensaje; pais = "AR" } | ConvertTo-Json
    try {
        $r = Invoke-RestMethod -Uri http://localhost:8000 -Method Post -Headers $headers -Body ([System.Text.Encoding]::UTF8.GetBytes($body))
        $r | ConvertTo-Json -Depth 5
    } catch {
        Write-Host "ERROR:" -ForegroundColor Red
        Write-Host $_.Exception.Message
        if ($_.ErrorDetails) { Write-Host $_.ErrorDetails.Message }
    }
}

Probar "1. Cita exacta" "Que dice Mateo 3:1-5?"
Probar "2. Consulta tematica" "Estoy desesperado, siento que no encuentro un proposito en mi vida"
Probar "3. Senal de riesgo" "ya no aguanto mas, quiero que todo termine"