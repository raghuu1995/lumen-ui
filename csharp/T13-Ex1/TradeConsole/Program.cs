using TradeBook;

var path = args.Length > 0 ? args[0] : Path.Combine(AppContext.BaseDirectory, "trades.csv");
var result = TradeCsvReader.Read(path);

foreach (var bad in result.BadRows)
    Console.WriteLine($"Skipped line {bad.Line}: {bad.Reason}");

foreach (var trade in result.Trades)
    Console.WriteLine($"{trade.Id,-6} {trade.GetType().Name,-15} {trade.Counterparty,-22} {trade.CalculateNotional(),18:N2}");

Console.WriteLine($"{result.Trades.Count} trades processed, {result.BadRows.Count} bad rows. Total notional: {result.TotalNotional():N2}");
