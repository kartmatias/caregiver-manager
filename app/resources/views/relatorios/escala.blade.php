<!DOCTYPE html>
<html lang="pt-BR">
<head>
    <meta charset="UTF-8">
    <title>Escala {{ $escala->mes }}/{{ $escala->ano }}</title>
    <style>
        body { font-family: Arial, sans-serif; font-size: 12px; }
        h1 { text-align: center; }
        table { width: 100%; border-collapse: collapse; margin-top: 20px; }
        th, td { border: 1px solid #ddd; padding: 8px; text-align: left; }
        th { background-color: #f2f2f2; }
    </style>
</head>
<body>
    <h1>Escala de Cuidadores - {{ $escala->mes }}/{{ $escala->ano }}</h1>
    <p>Status: {{ ucfirst($escala->status) }}</p>

    <table>
        <thead>
            <tr>
                <th>Data</th>
                <th>Cuidador</th>
                <th>Início</th>
                <th>Fim</th>
                <th>Bloco (h)</th>
            </tr>
        </thead>
        <tbody>
            @foreach($escala->plantoes->sortBy('inicio') as $plantao)
            <tr>
                <td>{{ \Carbon\Carbon::parse($plantao->inicio)->format('d/m/Y') }}</td>
                <td>{{ $plantao->cuidador->user->name }}</td>
                <td>{{ \Carbon\Carbon::parse($plantao->inicio)->format('H:i') }}</td>
                <td>{{ \Carbon\Carbon::parse($plantao->fim)->format('H:i') }}</td>
                <td>{{ $plantao->bloco_horas }}</td>
            </tr>
            @endforeach
        </tbody>
    </table>
</body>
</html>