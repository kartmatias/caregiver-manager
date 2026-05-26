<!DOCTYPE html>
<html lang="pt-BR">
<head>
    <meta charset="UTF-8">
    <title>Relatório Financeiro {{ $mes }}/{{ $ano }}</title>
    <style>
        body { font-family: Arial, sans-serif; font-size: 12px; }
        h1 { text-align: center; }
        table { width: 100%; border-collapse: collapse; margin-top: 20px; }
        th, td { border: 1px solid #ddd; padding: 8px; text-align: left; }
        th { background-color: #f2f2f2; }
        .total { font-weight: bold; }
    </style>
</head>
<body>
    <h1>Relatório Financeiro - {{ $mes }}/{{ $ano }}</h1>

    <table>
        <thead>
            <tr>
                <th>Cuidador</th>
                <th>Horas Diurnas</th>
                <th>Horas Noturnas</th>
                <th>Horas Fim de Semana</th>
                <th>Valor Total</th>
            </tr>
        </thead>
        <tbody>
            @php $somaTotal = 0; @endphp
            @foreach($financeiros as $financeiro)
            <tr>
                <td>{{ $financeiro->cuidador->user->name }}</td>
                <td>{{ number_format($financeiro->horas_diurnas, 2) }}</td>
                <td>{{ number_format($financeiro->horas_noturnas, 2) }}</td>
                <td>{{ number_format($financeiro->horas_fim_semana, 2) }}</td>
                <td>R$ {{ number_format($financeiro->valor_total, 2, ',', '.') }}</td>
            </tr>
            @php $somaTotal += $financeiro->valor_total; @endphp
            @endforeach
            <tr class="total">
                <td colspan="4">Total</td>
                <td>R$ {{ number_format($somaTotal, 2, ',', '.') }}</td>
            </tr>
        </tbody>
    </table>
</body>
</html>