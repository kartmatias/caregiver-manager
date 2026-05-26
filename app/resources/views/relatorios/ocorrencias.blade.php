<!DOCTYPE html>
<html lang="pt-BR">
<head>
    <meta charset="UTF-8">
    <title>Relatório de Ocorrências {{ $escala->mes }}/{{ $escala->ano }}</title>
    <style>
        body { font-family: Arial, sans-serif; font-size: 12px; }
        h1 { text-align: center; }
        table { width: 100%; border-collapse: collapse; margin-top: 20px; }
        th, td { border: 1px solid #ddd; padding: 8px; text-align: left; }
        th { background-color: #f2f2f2; }
    </style>
</head>
<body>
    <h1>Relatório de Ocorrências - {{ $escala->mes }}/{{ $escala->ano }}</h1>

    <table>
        <thead>
            <tr>
                <th>Data/Hora</th>
                <th>Tipo</th>
                <th>Descrição</th>
                <th>Responsável</th>
            </tr>
        </thead>
        <tbody>
            @foreach($ocorrencias->sortBy('horario') as $ocorrencia)
            <tr>
                <td>{{ \Carbon\Carbon::parse($ocorrencia->horario)->format('d/m/Y H:i') }}</td>
                <td>{{ $ocorrencia->tipo }}</td>
                <td>{{ $ocorrencia->descricao }}</td>
                <td>{{ $ocorrencia->responsavel->name }}</td>
            </tr>
            @endforeach
        </tbody>
    </table>
</body>
</html>