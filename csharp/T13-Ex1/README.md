# T13-Ex1 · C# trade model (self-check code)

```bash
cd csharp/T13-Ex1
dotnet run --project TradeConsole          # prints each trade, the bad rows and the total
```

`data/trades.csv` has 20 rows; 3 are malformed (a bad volume, a bad date, a missing type).
Work in `TradeBook/`. Keep the class, property and method names: the grading tests use them.

| Step | Do this | File |
|---|---|---|
| 1 | `Trade` is abstract; every property has a **private** setter; the constructor throws `ArgumentOutOfRangeException` when volume ≤ 0. | `Trade.cs`, `PhysicalTrade.cs` |
| 2 | Money and quantities are `decimal`, never `double` (`Volume`, `Price`, `FreightPerUnit`, `CalculateNotional()`). | all |
| 3 | `CalculateNotional()` is abstract in `Trade` and overridden: physical = volume × (price + freight per unit); financial = volume × price. | `Trade.cs`, `PhysicalTrade.cs`, `FinancialTrade.cs` |
| 4 | `TradeCsvReader.Read` uses TryParse, skips and reports the 3 bad rows with their line number and reason, and returns the 17 good trades in one `List<Trade>`. | `TradeCsvReader.cs` |
| 5 | `TotalNotional()` returns the total for the 17 valid trades. | `TradeCsvReader.cs` |

Part B (Git workflow) and the Stretch (AI agent log) are reviewed by your trainer.
Branch: `ex/T13-ex1`.
